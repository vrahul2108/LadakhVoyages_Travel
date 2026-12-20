"""Price calculation - the single place where money is computed.

Rules (all data comes from the database):
  line amount        = sign * quantity * route price for the chosen vehicle and trip type
                       (trip type 'drop' = one way, 'return' = round trip / pickup)
  per-vehicle total  = sum of all lines (package lines + extra routes picked by the customer)
  vehicles needed    = ceil(travellers / vehicle seats)   (customer may override)
  estimated total    = per-vehicle total * vehicles
If any line has no printed price for the chosen vehicle, the price is "on request" (None).
"""
import math

from fastapi import HTTPException

# Price of every active package for every vehicle type, in one query.
# `complete` is false when some component has no printed price for that vehicle.
PACKAGE_PRICES_SQL = """
SELECT pr.package_id, v.code AS vehicle_code,
       SUM(pr.sign * pr.quantity *
           CASE pr.trip_type WHEN 'drop' THEN rr.drop_price ELSE rr.return_price END) AS per_vehicle,
       BOOL_AND(CASE pr.trip_type WHEN 'drop' THEN rr.drop_price ELSE rr.return_price END IS NOT NULL) AS complete
FROM package_routes pr
CROSS JOIN vehicle_types v
LEFT JOIN route_rates rr ON rr.route_id = pr.route_id AND rr.vehicle_type_id = v.id
WHERE (%(package_id)s::int IS NULL OR pr.package_id = %(package_id)s::int)
GROUP BY pr.package_id, v.code, v.sort_order
ORDER BY pr.package_id, v.sort_order
"""


def package_prices(conn, package_id: int | None = None) -> dict[int, list[dict]]:
    """{package_id: [{vehicle, per_vehicle_price}, ...]} - price None when not printed for that vehicle."""
    out: dict[int, list[dict]] = {}
    for r in conn.execute(PACKAGE_PRICES_SQL, {"package_id": package_id}):
        out.setdefault(r["package_id"], []).append(
            {"vehicle_type": r["vehicle_code"], "per_vehicle_price": int(r["per_vehicle"]) if r["complete"] else None})
    return out


def _vehicle(conn, code: str) -> dict:
    v = conn.execute("SELECT id, code, name, seats FROM vehicle_types WHERE code = %s", (code,)).fetchone()
    if not v:
        raise HTTPException(422, f"Unknown vehicle_type '{code}'")
    return v


def _line(row: dict, trip_type: str, quantity: int, sign: int, origin: str, note=None, day=None) -> dict:
    unit = row["drop_price"] if trip_type == "drop" else row["return_price"]
    return {
        "origin": origin,                      # 'package' or 'custom'
        "day": day,
        "route_code": row["code"],
        "route_name": row["name"],
        "category": row["category"],
        "trip_type": trip_type,
        "quantity": quantity,
        "sign": sign,
        "unit_price": unit,
        "amount": None if unit is None else sign * quantity * unit,
        "note": note,
    }


# One route + its price for one vehicle
ROUTE_WITH_RATE_SQL = """
SELECT r.id, r.code, r.name, r.adjustment, c.name AS category, rr.drop_price, rr.return_price
FROM routes r
JOIN route_categories c ON c.id = r.category_id
LEFT JOIN route_rates rr ON rr.route_id = r.id AND rr.vehicle_type_id = %(vehicle_id)s
WHERE r.code = %(code)s AND r.is_active
"""

# All pricing components of one package + their prices for one vehicle
PACKAGE_LINES_SQL = """
SELECT pr.trip_type, pr.quantity, pr.sign, pr.note, pr.day_from,
       r.code, r.name, c.name AS category, rr.drop_price, rr.return_price
FROM package_routes pr
JOIN routes r ON r.id = pr.route_id
JOIN route_categories c ON c.id = r.category_id
LEFT JOIN route_rates rr ON rr.route_id = r.id AND rr.vehicle_type_id = %(vehicle_id)s
WHERE pr.package_id = %(package_id)s
ORDER BY pr.sort_order
"""


def compute_quote(conn, *, vehicle_type: str, adults: int, children: int = 0, package_code: str | None = None,
                  routes: list | None = None, vehicles_count: int | None = None) -> dict:
    vehicle = _vehicle(conn, vehicle_type)
    lines, package = [], None

    if package_code:
        package = conn.execute("SELECT id, code, name, nights, days FROM packages WHERE code = %s AND is_active",
                               (package_code,)).fetchone()
        if not package:
            raise HTTPException(422, f"Unknown package '{package_code}'")
        rows = conn.execute(PACKAGE_LINES_SQL, {"vehicle_id": vehicle["id"], "package_id": package["id"]})
        lines += [_line(r, r["trip_type"], r["quantity"], r["sign"], "package", r["note"], r["day_from"]) for r in rows]

    for item in routes or []:
        r = conn.execute(ROUTE_WITH_RATE_SQL, {"vehicle_id": vehicle["id"], "code": item.route_code}).fetchone()
        if not r:
            raise HTTPException(422, f"Unknown route '{item.route_code}'")
        lines.append(_line(r, item.trip_type, item.quantity, -1 if r["adjustment"] == "deduct" else 1, "custom"))

    travellers = adults + children
    suggested = max(1, math.ceil(travellers / vehicle["seats"]))
    count = vehicles_count or suggested
    missing = [ln["route_name"] for ln in lines if ln["amount"] is None]
    available = bool(lines) and not missing
    per_vehicle = sum(ln["amount"] for ln in lines) if available else None
    total = per_vehicle * count if available else None

    notes = [n["text"] for n in conn.execute(
        "SELECT text FROM travel_notes WHERE code IN ('estimate_scope', 'advance', 'extra_usage') ORDER BY sort_order")]
    if missing:
        notes.insert(0, "Price on request: the rate card has no price for " + ", ".join(missing) + f" with {vehicle['name']}.")

    return {
        "vehicle_type": {"code": vehicle["code"], "name": vehicle["name"], "seats": vehicle["seats"]},
        "package": None if not package else {"code": package["code"], "name": package["name"],
                                             "nights": package["nights"], "days": package["days"]},
        "travellers": travellers,
        "vehicles_suggested": suggested,
        "vehicles_count": count,
        "lines": lines,
        "price_available": available,
        "per_vehicle_total": per_vehicle,
        "estimated_total": total,
        "per_person": round(total / travellers) if total is not None else None,
        "currency": "INR",
        "notes": notes,
    }
