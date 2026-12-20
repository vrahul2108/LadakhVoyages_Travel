"""Public endpoints: price quote + customer inquiry submit."""
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException
from psycopg.types.json import Jsonb

from ..db import get_db
from ..emails import notify_new_inquiry
from ..pricing import compute_quote
from ..schemas import InquiryCreate, QuoteRequest

router = APIRouter(prefix="/api", tags=["quote & inquiries"])


@router.post("/quote")
def quote(body: QuoteRequest, db=Depends(get_db)):
    """Live price for the current form selection. Nothing is saved."""
    return compute_quote(db, vehicle_type=body.vehicle_type, adults=body.adults, children=body.children,
                         package_code=body.package_code, routes=body.routes, vehicles_count=body.vehicles_count)


@router.post("/inquiries", status_code=201)
def create_inquiry(body: InquiryCreate, background: BackgroundTasks, db=Depends(get_db)):
    """Save a customer inquiry, then email it (in the background). The price is recalculated on the server."""
    if body.website:  # honeypot filled -> bot. Pretend success, store nothing.
        return {"reference": "LV-OK", "message": "Thank you! Our team will contact you within 24 hours."}

    q = None
    if body.vehicle_type and (body.package_code or body.routes):
        q = compute_quote(db, vehicle_type=body.vehicle_type, adults=body.adults, children=body.children,
                          package_code=body.package_code, routes=body.routes, vehicles_count=body.vehicles_count)

    package_id = vehicle_id = None
    if body.package_code:
        package_id = db.execute("SELECT id FROM packages WHERE code = %s", (body.package_code,)).fetchone()["id"]
    if body.vehicle_type:
        v = db.execute("SELECT id FROM vehicle_types WHERE code = %s", (body.vehicle_type,)).fetchone()
        if not v:
            raise HTTPException(422, f"Unknown vehicle_type '{body.vehicle_type}'")
        vehicle_id = v["id"]

    new_id = db.execute("SELECT nextval(pg_get_serial_sequence('inquiries', 'id')) AS id").fetchone()["id"]
    row = db.execute("""
        INSERT INTO inquiries (id, reference, full_name, phone, email, travel_date, adults, children,
                               package_id, vehicle_type_id, vehicles_count, pickup_location, hotel_preference,
                               message, estimated_total, quote, source_page)
        VALUES (%(id)s, 'LV-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(%(id)s::text, 5, '0'),
                %(full_name)s, %(phone)s, %(email)s, %(travel_date)s, %(adults)s, %(children)s,
                %(package_id)s, %(vehicle_id)s, %(vehicles_count)s, %(pickup_location)s, %(hotel_preference)s,
                %(message)s, %(estimated_total)s, %(quote)s, %(source_page)s)
        RETURNING reference, created_at""", {
        **body.model_dump(exclude={"routes", "website", "package_code", "vehicle_type"}),
        "id": new_id, "package_id": package_id, "vehicle_id": vehicle_id,
        "vehicles_count": q["vehicles_count"] if q else body.vehicles_count,
        "estimated_total": q["estimated_total"] if q else None,
        "quote": Jsonb(q or {}),
    }).fetchone()

    for item in body.routes:
        db.execute("""INSERT INTO inquiry_routes (inquiry_id, route_id, trip_type, quantity)
                      SELECT %s, id, %s, %s FROM routes WHERE code = %s""",
                   (new_id, item.trip_type, item.quantity, item.route_code))

    db.commit()  # make the row visible to the background email task
    background.add_task(notify_new_inquiry, row["reference"])
    return {
        "reference": row["reference"],
        "created_at": row["created_at"],
        "estimated_total": q["estimated_total"] if q else None,
        "currency": "INR",
        "message": "Thank you! Our team will contact you within 24 hours.",
    }
