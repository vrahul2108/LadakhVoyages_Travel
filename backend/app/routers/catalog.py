"""Read-only catalogue endpoints: vehicles, route categories, routes, packages, travel notes."""
from fastapi import APIRouter, Depends, HTTPException, Query

from ..db import get_db
from ..pricing import package_prices

router = APIRouter(prefix="/api", tags=["catalogue"])

# rates of a route as {"innova": {"drop": 7187, "return": 9344}, ...}
RATES_JSON = """
COALESCE((SELECT json_object_agg(v.code, json_build_object('drop', rr.drop_price, 'return', rr.return_price) ORDER BY v.sort_order)
          FROM route_rates rr JOIN vehicle_types v ON v.id = rr.vehicle_type_id
          WHERE rr.route_id = r.id), '{}'::json) AS rates
"""


@router.get("/vehicle-types")
def list_vehicle_types(db=Depends(get_db)):
    """Vehicle types with seats and the extra charges from the rate card."""
    return db.execute("""
        SELECT v.code, v.name, v.seats, v.rate_card,
               COALESCE(json_agg(json_build_object('code', e.code, 'label', e.label, 'amount', e.amount, 'unit', e.unit)
                                 ORDER BY e.id) FILTER (WHERE e.id IS NOT NULL), '[]') AS extra_charges
        FROM vehicle_types v LEFT JOIN extra_charges e ON e.vehicle_type_id = v.id
        GROUP BY v.id ORDER BY v.sort_order""").fetchall()


@router.get("/route-categories")
def list_route_categories(db=Depends(get_db)):
    return db.execute("""
        SELECT c.code, c.name, c.description, count(r.id) FILTER (WHERE r.is_active) AS route_count
        FROM route_categories c LEFT JOIN routes r ON r.category_id = c.id
        GROUP BY c.id ORDER BY c.sort_order""").fetchall()


@router.get("/routes")
def list_routes(
    category: str | None = Query(None, description="Route category code, e.g. 'nubra-sightseeing'"),
    search: str | None = Query(None, max_length=80, description="Text search in the route name, e.g. 'pangong'"),
    vehicle_type: str | None = Query(None, description="Only routes that have a price for this vehicle"),
    include_adjustments: bool = Query(False, description="Include add-on / deduction lines"),
    db=Depends(get_db),
):
    """Routes (priced lines of the rate card) with prices for every vehicle type."""
    return db.execute(f"""
        SELECT r.code, r.name, r.duration_days, r.adjustment,
               c.code AS category_code, c.name AS category_name, {RATES_JSON}
        FROM routes r JOIN route_categories c ON c.id = r.category_id
        WHERE r.is_active
          AND (%(category)s::text IS NULL OR c.code = %(category)s)
          AND (%(search)s::text IS NULL OR r.name ILIKE '%%' || %(search)s || '%%')
          AND (%(adj)s OR r.adjustment IS NULL)
          AND (%(vehicle)s::text IS NULL OR EXISTS (
                SELECT 1 FROM route_rates rr JOIN vehicle_types v ON v.id = rr.vehicle_type_id
                WHERE rr.route_id = r.id AND v.code = %(vehicle)s))
        ORDER BY c.sort_order, r.id""",
        {"category": category, "search": search, "adj": include_adjustments, "vehicle": vehicle_type}).fetchall()


@router.get("/routes/{code}")
def get_route(code: str, db=Depends(get_db)):
    """One route: prices for every vehicle + packages that use it."""
    route = db.execute(f"""
        SELECT r.code, r.name, r.duration_days, r.adjustment, r.source,
               c.code AS category_code, c.name AS category_name, c.description AS category_description, {RATES_JSON}
        FROM routes r JOIN route_categories c ON c.id = r.category_id
        WHERE r.code = %s AND r.is_active""", (code,)).fetchone()
    if not route:
        raise HTTPException(404, f"Route '{code}' not found")
    route["packages"] = db.execute("""
        SELECT DISTINCT p.code, p.name, p.nights, p.days, p.sort_order FROM packages p
        JOIN package_routes pr ON pr.package_id = p.id JOIN routes r ON r.id = pr.route_id
        WHERE r.code = %s AND p.is_active ORDER BY p.sort_order""", (code,)).fetchall()
    for p in route["packages"]:
        p.pop("sort_order")
    return route


def _with_prices(pkg: dict, prices: list[dict]) -> dict:
    pkg["prices"] = prices
    available = [p["per_vehicle_price"] for p in prices if p["per_vehicle_price"] is not None]
    pkg["price_from"] = min(available) if available else None
    return pkg


@router.get("/packages")
def list_packages(db=Depends(get_db)):
    """All tour packages with the vehicle price for each vehicle type ("price_from" = cheapest vehicle)."""
    rows = db.execute("""
        SELECT id, code, name, nights, days, tagline, start_point, end_point, highlights, images
        FROM packages WHERE is_active ORDER BY sort_order""").fetchall()
    prices = package_prices(db)
    return [_with_prices({k: v for k, v in r.items() if k != "id"}, prices.get(r["id"], [])) for r in rows]


@router.get("/packages/{code}")
def get_package(code: str, db=Depends(get_db)):
    """Full package: day-wise itinerary, rate-card lines used for pricing, price per vehicle, notes."""
    pkg = db.execute("""
        SELECT id, code, name, nights, days, tagline, start_point, end_point, highlights, notes, images
        FROM packages WHERE code = %s AND is_active""", (code,)).fetchone()
    if not pkg:
        raise HTTPException(404, f"Package '{code}' not found")
    pid = pkg.pop("id")
    pkg["itinerary"] = db.execute("""
        SELECT day_number AS day, title, activities, overnight_at FROM package_days
        WHERE package_id = %s ORDER BY day_number""", (pid,)).fetchall()
    pkg["routes"] = db.execute(f"""
        SELECT pr.day_from AS day, pr.trip_type, pr.quantity, pr.sign, pr.note,
               r.code, r.name, r.duration_days, c.code AS category_code, c.name AS category_name, {RATES_JSON}
        FROM package_routes pr JOIN routes r ON r.id = pr.route_id JOIN route_categories c ON c.id = r.category_id
        WHERE pr.package_id = %s ORDER BY pr.sort_order""", (pid,)).fetchall()
    pkg["travel_notes"] = [r["text"] for r in db.execute("SELECT text FROM travel_notes ORDER BY sort_order")]
    return _with_prices(pkg, package_prices(db, pid).get(pid, []))


@router.get("/travel-notes")
def list_travel_notes(db=Depends(get_db)):
    return db.execute("SELECT code, text FROM travel_notes ORDER BY sort_order").fetchall()
