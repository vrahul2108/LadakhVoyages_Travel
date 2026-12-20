"""Email notifications over SMTP (Python standard library, no extra package).

- new inquiry  -> full details to TEAM_EMAILS, short acknowledgement to the customer (if they gave an email)
- accepted / rejected in the admin panel -> message to the customer

Runs in the background after the API has answered, so a slow / broken mail server never blocks the website.
Result is written to inquiries.email_status ('sent' / 'failed' / 'skipped') and inquiries.email_error.
"""
import html
import logging
import smtplib
import ssl
from email.message import EmailMessage

from . import config
from .db import pool

log = logging.getLogger("emails")


def smtp_enabled() -> bool:
    return bool(config.SMTP_HOST)


def send_email(to: list[str], subject: str, html_body: str, reply_to: str | None = None) -> None:
    msg = EmailMessage()
    msg["From"] = config.SMTP_FROM or config.SMTP_USER
    msg["To"] = ", ".join(to)
    msg["Subject"] = subject
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.set_content("Please view this email in an HTML capable email app.")
    msg.add_alternative(html_body, subtype="html")

    context = ssl.create_default_context()
    if config.SMTP_PORT == 465:
        with smtplib.SMTP_SSL(config.SMTP_HOST, config.SMTP_PORT, context=context, timeout=20) as s:
            if config.SMTP_USER:
                s.login(config.SMTP_USER, config.SMTP_PASSWORD)
            s.send_message(msg)
    else:
        with smtplib.SMTP(config.SMTP_HOST, config.SMTP_PORT, timeout=20) as s:
            s.ehlo()
            if s.has_extn("starttls"):  # Gmail / most providers on 587
                s.starttls(context=context)
                s.ehlo()
            if config.SMTP_USER:
                s.login(config.SMTP_USER, config.SMTP_PASSWORD)
            s.send_message(msg)


def _inr(n) -> str:
    return "On request" if n is None else "₹{:,}".format(n)


def _e(v) -> str:
    return html.escape("" if v is None else str(v))


def _load(reference: str) -> dict | None:
    with pool.connection() as conn:
        return conn.execute("""
            SELECT i.*, p.name AS package_name, v.name AS vehicle_name,
                   COALESCE((SELECT json_agg(json_build_object('name', r.name, 'trip_type', ir.trip_type))
                             FROM inquiry_routes ir JOIN routes r ON r.id = ir.route_id WHERE ir.inquiry_id = i.id), '[]') AS routes
            FROM inquiries i LEFT JOIN packages p ON p.id = i.package_id LEFT JOIN vehicle_types v ON v.id = i.vehicle_type_id
            WHERE i.reference = %s""", (reference,)).fetchone()


def _set_status(reference: str, status: str, error: str | None = None) -> None:
    with pool.connection() as conn:
        conn.execute("UPDATE inquiries SET email_status = %s, email_error = %s, "
                     "email_sent_at = CASE WHEN %s = 'sent' THEN now() ELSE email_sent_at END WHERE reference = %s",
                     (status, error, status, reference))


def _details_table(i: dict) -> str:
    rows = [
        ("Reference", i["reference"]), ("Name", i["full_name"]), ("Phone", i["phone"]), ("Email", i["email"]),
        ("Travel date", i["travel_date"]), ("Travellers", f'{i["adults"]} adults, {i["children"]} children'),
        ("Package", i["package_name"] or "Custom trip"), ("Vehicle", i["vehicle_name"]),
        ("Vehicles", i["vehicles_count"]), ("Extra routes", ", ".join(f'{r["name"]} ({r["trip_type"]})' for r in i["routes"]) or "-"),
        ("Hotel preference", i["hotel_preference"]), ("Pickup", i["pickup_location"]), ("Message", i["message"]),
        ("Estimated vehicle cost", _inr(i["estimated_total"])),
    ]
    trs = "".join(f"<tr><td style='padding:4px 12px 4px 0;color:#666'>{_e(k)}</td><td style='padding:4px 0'><b>{_e(v)}</b></td></tr>"
                  for k, v in rows if v not in (None, ""))
    return f"<table style='border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px'>{trs}</table>"


def _price_lines(i: dict) -> str:
    lines = (i["quote"] or {}).get("lines") or []
    if not lines:
        return ""
    trs = "".join(f"<tr><td style='padding:2px 12px 2px 0'>{_e(l['route_name'])} ({_e(l['trip_type'])})</td>"
                  f"<td style='text-align:right'>{_e(_inr(l['amount']))}</td></tr>" for l in lines)
    return ("<h3 style='font-family:Arial'>Price breakdown (per vehicle)</h3>"
            f"<table style='font-family:Arial;font-size:13px'>{trs}</table>")


def notify_new_inquiry(reference: str) -> None:
    """Background task after POST /api/inquiries."""
    if not smtp_enabled():
        _set_status(reference, "skipped", "SMTP not configured")
        return
    i = _load(reference)
    try:
        if config.TEAM_EMAILS:
            send_email(config.TEAM_EMAILS, f"New inquiry {i['reference']} - {i['full_name']} ({i['package_name'] or 'Custom trip'})",
                       f"<h2 style='font-family:Arial'>New travel inquiry</h2>{_details_table(i)}{_price_lines(i)}"
                       "<p style='font-family:Arial;color:#666'>Accept or reject it in the admin panel.</p>",
                       reply_to=i["email"])
        if i["email"]:
            send_email([i["email"]], f"We received your inquiry {i['reference']} - Ladakh Voyages",
                       f"<p style='font-family:Arial'>Hi {_e(i['full_name'])},</p>"
                       "<p style='font-family:Arial'>Thank you for your inquiry. Our team will contact you within 24 hours.</p>"
                       f"{_details_table(i)}"
                       "<p style='font-family:Arial;color:#666'>The price shown is the estimated vehicle cost. Hotels, permits and entry fees are quoted separately.</p>")
        _set_status(reference, "sent")
    except Exception as exc:  # noqa: BLE001 - any SMTP problem is recorded, never raised
        log.exception("Email for %s failed", reference)
        _set_status(reference, "failed", str(exc)[:500])


def notify_decision(reference: str) -> None:
    """Background task after the admin accepts / rejects an inquiry."""
    i = _load(reference)
    if not smtp_enabled() or not i or not i["email"]:
        return
    accepted = i["status"] == "accepted"
    subject = f"Your Ladakh trip inquiry {i['reference']} is {'confirmed' if accepted else 'not available'}"
    text = ("Great news! Your inquiry has been accepted. Our team will call you shortly to finalise the details."
            if accepted else "Sorry, we are unable to arrange this trip as requested.")
    note = f"<p style='font-family:Arial'><b>Message from our team:</b> {_e(i['admin_note'])}</p>" if i["admin_note"] else ""
    try:
        send_email([i["email"]], subject,
                   f"<p style='font-family:Arial'>Hi {_e(i['full_name'])},</p><p style='font-family:Arial'>{text}</p>{note}{_details_table(i)}",
                   reply_to=config.TEAM_EMAILS[0] if config.TEAM_EMAILS else None)
    except Exception as exc:  # noqa: BLE001
        log.exception("Decision email for %s failed", reference)
        _set_status(reference, "failed", str(exc)[:500])
