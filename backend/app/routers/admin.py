"""Admin panel API (/api/admin/...). Every call needs the header  X-Admin-Key: <ADMIN_API_KEY>.

Manage: inquiries (accept / reject), packages (+ itinerary + pricing lines), routes (+ prices per vehicle), vehicles.
"""
import re
import uuid

from fastapi import APIRouter, BackgroundTasks, Depends, File, Header, HTTPException, Query, UploadFile

from ..config import ADMIN_API_KEY, UPLOADS_DIR
from ..db import get_db
from ..emails import notify_decision, smtp_enabled
from ..pricing import package_prices
from ..schemas import InquiryStatusUpdate, PackageIn, RouteIn, VehicleIn


def require_admin(x_admin_key: str = Header(default="")):
    if not ADMIN_API_KEY or x_admin_key != ADMIN_API_KEY:
        raise HTTPException(401, "Wrong admin password")


router = APIRouter(prefix="/api/admin", tags=["admin"], dependencies=[Depends(require_admin)])


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s if len(s) <= 80 else s[:81].rsplit("-", 1)[0]


def unique_code(db, table: str, base: str) -> str:
    code, i = base, 2
    while db.execute(f"SELECT 1 FROM {table} WHERE code = %s", (code,)).fetchone():
        code, i = f"{base}-{i}", i + 1
    return code


@router.get("/check")
def check_login():
    """Used by the admin login screen to verify the password."""
    return {"ok": True, "email_enabled": smtp_enabled()}


# ================================================================== dashboard
@router.get("/stats")
def stats(db=Depends(get_db)):
    """Numbers for the admin dashboard."""
    totals = db.execute("""
        SELECT count(*) AS total,
               count(*) FILTER (WHERE status = 'new') AS new,
               count(*) FILTER (WHERE status = 'accepted') AS accepted,
               count(*) FILTER (WHERE status = 'rejected') AS rejected,
               count(*) FILTER (WHERE created_at >= now() - interval '7 days') AS last_7_days,
               COALESCE(sum(estimated_total) FILTER (WHERE status = 'accepted'), 0) AS accepted_value,
               COALESCE(sum(estimated_total) FILTER (WHERE status = 'new'), 0) AS pending_value,
               count(*) FILTER (WHERE email_status = 'failed') AS email_failed
        FROM inquiries""").fetchone()
    daily = db.execute("""
        SELECT to_char(d, 'YYYY-MM-DD') AS day, count(i.id) AS count
        FROM generate_series(current_date - 13, current_date, interval '1 day') d
        LEFT JOIN inquiries i ON i.created_at::date = d::date
        GROUP BY d ORDER BY d""").fetchall()
    top = db.execute("""
        SELECT COALESCE(p.name, 'Custom trip') AS name, count(*) AS count
        FROM inquiries i LEFT JOIN packages p ON p.id = i.package_id
        GROUP BY 1 ORDER BY 2 DESC LIMIT 5""").fetchall()
    catalog = db.execute("""
        SELECT (SELECT count(*) FROM packages WHERE is_active) AS packages,
               (SELECT count(*) FROM routes WHERE is_active) AS routes,
               (SELECT count(*) FROM vehicle_types) AS vehicles""").fetchone()
    recent = db.execute("""
        SELECT i.reference, i.full_name, i.status, i.created_at, i.estimated_total, COALESCE(p.name, 'Custom trip') AS package_name
        FROM inquiries i LEFT JOIN packages p ON p.id = i.package_id ORDER BY i.id DESC LIMIT 6""").fetchall()
    return {**totals, "daily": daily, "top_packages": top, "catalog": catalog, "recent": recent, "email_enabled": smtp_enabled()}


# ================================================================== inquiries
INQUIRY_SELECT = """
SELECT i.reference, i.status, i.created_at, i.full_name, i.phone, i.email, i.travel_date, i.adults, i.children,
       p.code AS package_code, p.name AS package_name, v.code AS vehicle_type, v.name AS vehicle_name,
       i.vehicles_count, i.pickup_location, i.hotel_preference, i.message, i.estimated_total, i.currency,
       i.quote, i.source_page, i.admin_note, i.decided_at, i.email_status, i.email_sent_at, i.email_error,
       COALESCE((SELECT json_agg(json_build_object('route_code', r.code, 'route_name', r.name,
                                                   'trip_type', ir.trip_type, 'quantity', ir.quantity) ORDER BY ir.id)
                 FROM inquiry_routes ir JOIN routes r ON r.id = ir.route_id WHERE ir.inquiry_id = i.id), '[]') AS routes
FROM inquiries i
LEFT JOIN packages p ON p.id = i.package_id
LEFT JOIN vehicle_types v ON v.id = i.vehicle_type_id
"""


@router.get("/inquiries")
def list_inquiries(status: str | None = None, search: str | None = None,
                   limit: int = Query(100, ge=1, le=500), db=Depends(get_db)):
    return db.execute(INQUIRY_SELECT + """
        WHERE (%(s)s::text IS NULL OR i.status = %(s)s)
          AND (%(q)s::text IS NULL OR i.full_name ILIKE '%%' || %(q)s || '%%' OR i.phone ILIKE '%%' || %(q)s || '%%'
               OR i.reference ILIKE '%%' || %(q)s || '%%')
        ORDER BY i.id DESC LIMIT %(n)s""", {"s": status, "q": search, "n": limit}).fetchall()


@router.get("/inquiries/{reference}")
def get_inquiry(reference: str, db=Depends(get_db)):
    row = db.execute(INQUIRY_SELECT + " WHERE i.reference = %s", (reference,)).fetchone()
    if not row:
        raise HTTPException(404, "Inquiry not found")
    return row


@router.patch("/inquiries/{reference}")
def update_inquiry(reference: str, body: InquiryStatusUpdate, background: BackgroundTasks, db=Depends(get_db)):
    """Accept / reject (or any other status). Accept & reject email the customer when notify_customer is true."""
    row = db.execute("""
        UPDATE inquiries SET status = %(status)s, admin_note = %(note)s,
               decided_at = CASE WHEN %(status)s IN ('accepted', 'rejected') THEN now() ELSE decided_at END
        WHERE reference = %(ref)s RETURNING reference, status, admin_note, decided_at""",
        {"status": body.status, "note": body.admin_note, "ref": reference}).fetchone()
    if not row:
        raise HTTPException(404, "Inquiry not found")
    db.commit()
    if body.notify_customer and body.status in ("accepted", "rejected"):
        background.add_task(notify_decision, reference)
    return row


# ================================================================== vehicles
@router.get("/vehicle-types")
def list_vehicles(db=Depends(get_db)):
    return db.execute("SELECT code, name, seats, rate_card FROM vehicle_types ORDER BY sort_order").fetchall()


@router.put("/vehicle-types/{code}")
def update_vehicle(code: str, body: VehicleIn, db=Depends(get_db)):
    row = db.execute("UPDATE vehicle_types SET name = %s, seats = %s WHERE code = %s RETURNING code, name, seats",
                     (body.name, body.seats, code)).fetchone()
    if not row:
        raise HTTPException(404, "Vehicle type not found")
    return row


# ================================================================== routes + prices
@router.get("/routes")
def list_routes(category: str | None = None, search: str | None = None, include_inactive: bool = True, db=Depends(get_db)):
    return db.execute("""
        SELECT r.code, r.name, r.duration_days, r.adjustment, r.is_active, c.code AS category_code, c.name AS category_name,
               COALESCE((SELECT json_object_agg(v.code, json_build_object('drop', rr.drop_price, 'return', rr.return_price))
                         FROM route_rates rr JOIN vehicle_types v ON v.id = rr.vehicle_type_id WHERE rr.route_id = r.id), '{}') AS rates
        FROM routes r JOIN route_categories c ON c.id = r.category_id
        WHERE (%(c)s::text IS NULL OR c.code = %(c)s)
          AND (%(q)s::text IS NULL OR r.name ILIKE '%%' || %(q)s || '%%')
          AND (%(inact)s OR r.is_active)
        ORDER BY c.sort_order, r.name""", {"c": category, "q": search, "inact": include_inactive}).fetchall()


def _save_route(db, route_id: int, body: RouteIn):
    vehicles = {r["code"]: r["id"] for r in db.execute("SELECT id, code FROM vehicle_types")}
    db.execute("DELETE FROM route_rates WHERE route_id = %s", (route_id,))
    for vcode, rate in body.rates.items():
        if vcode not in vehicles:
            raise HTTPException(422, f"Unknown vehicle type '{vcode}'")
        if rate.drop or rate.return_:
            db.execute("INSERT INTO route_rates (route_id, vehicle_type_id, drop_price, return_price) VALUES (%s,%s,%s,%s)",
                       (route_id, vehicles[vcode], rate.drop, rate.return_))


def _category_id(db, code: str) -> int:
    row = db.execute("SELECT id FROM route_categories WHERE code = %s", (code,)).fetchone()
    if not row:
        raise HTTPException(422, f"Unknown category '{code}'")
    return row["id"]


@router.post("/routes", status_code=201)
def create_route(body: RouteIn, db=Depends(get_db)):
    code = unique_code(db, "routes", slugify(f"{body.category_code}-{body.name}"))
    rid = db.execute("""INSERT INTO routes (code, category_id, name, duration_days, adjustment, is_active, source)
                        VALUES (%s,%s,%s,%s,%s,%s,'admin panel') RETURNING id""",
                     (code, _category_id(db, body.category_code), body.name, body.duration_days, body.adjustment, body.is_active)).fetchone()["id"]
    _save_route(db, rid, body)
    return {"code": code}


@router.put("/routes/{code}")
def update_route(code: str, body: RouteIn, db=Depends(get_db)):
    row = db.execute("""UPDATE routes SET category_id = %s, name = %s, duration_days = %s, adjustment = %s, is_active = %s
                        WHERE code = %s RETURNING id""",
                     (_category_id(db, body.category_code), body.name, body.duration_days, body.adjustment, body.is_active, code)).fetchone()
    if not row:
        raise HTTPException(404, "Route not found")
    _save_route(db, row["id"], body)
    return {"code": code}


@router.delete("/routes/{code}")
def delete_route(code: str, db=Depends(get_db)):
    """Deletes the route if nothing uses it; otherwise hides it (inactive) so old inquiries/packages stay intact."""
    r = db.execute("SELECT id FROM routes WHERE code = %s", (code,)).fetchone()
    if not r:
        raise HTTPException(404, "Route not found")
    used = db.execute("SELECT EXISTS(SELECT 1 FROM package_routes WHERE route_id = %(id)s) OR "
                      "EXISTS(SELECT 1 FROM inquiry_routes WHERE route_id = %(id)s) AS used", {"id": r["id"]}).fetchone()["used"]
    if used:
        db.execute("UPDATE routes SET is_active = FALSE WHERE id = %s", (r["id"],))
        return {"code": code, "result": "deactivated (used by a package or inquiry)"}
    db.execute("DELETE FROM routes WHERE id = %s", (r["id"],))
    return {"code": code, "result": "deleted"}


# ================================================================== packages
@router.get("/packages")
def list_packages(db=Depends(get_db)):
    rows = db.execute("SELECT id, code, name, nights, days, tagline, start_point, end_point, is_active, sort_order, images "
                      "FROM packages ORDER BY sort_order, id").fetchall()
    prices = package_prices(db)
    for r in rows:
        r["prices"] = prices.get(r.pop("id"), [])
    return rows


@router.get("/packages/{code}")
def get_package(code: str, db=Depends(get_db)):
    pkg = db.execute("SELECT * FROM packages WHERE code = %s", (code,)).fetchone()
    if not pkg:
        raise HTTPException(404, "Package not found")
    pid = pkg.pop("id")
    pkg["itinerary"] = db.execute("SELECT day_number AS day, title, activities, overnight_at FROM package_days "
                                  "WHERE package_id = %s ORDER BY day_number", (pid,)).fetchall()
    pkg["transport"] = db.execute("""SELECT r.code AS route_code, r.name AS route_name, pr.trip_type, pr.day_from AS day,
                                            pr.quantity, pr.sign, pr.note
                                     FROM package_routes pr JOIN routes r ON r.id = pr.route_id
                                     WHERE pr.package_id = %s ORDER BY pr.sort_order""", (pid,)).fetchall()
    pkg["prices"] = package_prices(db, pid).get(pid, [])
    return pkg


def _save_package_children(db, pid: int, body: PackageIn):
    db.execute("DELETE FROM package_days WHERE package_id = %s", (pid,))
    seen = set()
    for d in body.itinerary:
        if d.day in seen:
            raise HTTPException(422, f"Itinerary day {d.day} appears twice")
        seen.add(d.day)
        db.execute("INSERT INTO package_days (package_id, day_number, title, activities, overnight_at) VALUES (%s,%s,%s,%s,%s)",
                   (pid, d.day, d.title, [a for a in d.activities if a.strip()], d.overnight_at or None))
    db.execute("DELETE FROM package_routes WHERE package_id = %s", (pid,))
    for i, t in enumerate(body.transport):
        r = db.execute("SELECT id FROM routes WHERE code = %s", (t.route_code,)).fetchone()
        if not r:
            raise HTTPException(422, f"Unknown route '{t.route_code}'")
        db.execute("""INSERT INTO package_routes (package_id, route_id, day_from, trip_type, quantity, sign, note, sort_order)
                      VALUES (%s,%s,%s,%s,%s,%s,%s,%s)""", (pid, r["id"], t.day, t.trip_type, t.quantity, t.sign, t.note, i))


PKG_FIELDS = ("name", "nights", "days", "tagline", "start_point", "end_point", "highlights", "notes", "images", "is_active")


@router.post("/packages", status_code=201)
def create_package(body: PackageIn, db=Depends(get_db)):
    code = unique_code(db, "packages", slugify(body.name))
    values = [getattr(body, f) for f in PKG_FIELDS]
    pid = db.execute(f"""INSERT INTO packages (code, {', '.join(PKG_FIELDS)}, sort_order)
                         VALUES (%s, {', '.join(['%s'] * len(PKG_FIELDS))}, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM packages))
                         RETURNING id""", [code, *values]).fetchone()["id"]
    _save_package_children(db, pid, body)
    return {"code": code}


@router.put("/packages/{code}")
def update_package(code: str, body: PackageIn, db=Depends(get_db)):
    sets = ", ".join(f"{f} = %s" for f in PKG_FIELDS)
    row = db.execute(f"UPDATE packages SET {sets} WHERE code = %s RETURNING id",
                     [*(getattr(body, f) for f in PKG_FIELDS), code]).fetchone()
    if not row:
        raise HTTPException(404, "Package not found")
    _save_package_children(db, row["id"], body)
    return {"code": code}


@router.delete("/packages/{code}")
def delete_package(code: str, db=Depends(get_db)):
    """Deletes the package if no inquiry refers to it; otherwise hides it from the website."""
    p = db.execute("SELECT id FROM packages WHERE code = %s", (code,)).fetchone()
    if not p:
        raise HTTPException(404, "Package not found")
    if db.execute("SELECT 1 FROM inquiries WHERE package_id = %s LIMIT 1", (p["id"],)).fetchone():
        db.execute("UPDATE packages SET is_active = FALSE WHERE id = %s", (p["id"],))
        return {"code": code, "result": "deactivated (inquiries refer to it)"}
    db.execute("DELETE FROM packages WHERE id = %s", (p["id"],))
    return {"code": code, "result": "deleted"}


# ================================================================== image upload
ALLOWED_IMAGES = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}


@router.post("/uploads", status_code=201)
async def upload_image(file: UploadFile = File(...)):
    """Upload a package photo (jpg / png / webp, max 5 MB). Returns its URL, e.g. /uploads/ab12.jpg"""
    ext = ALLOWED_IMAGES.get(file.content_type)
    if not ext:
        raise HTTPException(422, "Only JPG, PNG or WEBP images are allowed")
    data = await file.read()
    if len(data) > 5 * 1024 * 1024:
        raise HTTPException(422, "Image is larger than 5 MB")
    name = uuid.uuid4().hex[:16] + ext
    (UPLOADS_DIR / name).write_bytes(data)
    return {"url": f"/uploads/{name}"}
