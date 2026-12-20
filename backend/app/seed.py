"""Load the travel catalogue from backend/seed_data into the database.

Usage:
  python -m app.seed           load the data ONLY if the database has no packages yet (first setup)
  python -m app.seed --reset   overwrite the catalogue from the files (admin-panel edits to the same
                               codes are replaced!). Inquiries are never touched.

After the first load the DATABASE is the master copy: change packages / routes / prices in the admin panel.
With --reset:
- vehicles, categories, routes and packages are matched by `code` and updated in place,
  so their ids stay the same and saved inquiries keep pointing at them;
- rates, itinerary days, package routes and extra charges are replaced;
- a route or package removed from the files is marked inactive (not deleted);
- inquiries are never touched.

Files:
  seed_data/reference.json   vehicle types, extra charges, route categories, travel notes
  seed_data/routes_rates.csv every priced line of the two rate cards (one row per route)
  seed_data/packages.json    the 5 catalogue packages: itinerary + rate-card lines used for pricing
"""
import csv
import json

from .config import SEED_DIR
from .db import connect


def upsert(conn, table: str, code: str, values: dict) -> int:
    cols = ["code", *values]
    sets = ", ".join(f"{c} = EXCLUDED.{c}" for c in values)
    row = conn.execute(
        f"INSERT INTO {table} ({', '.join(cols)}) VALUES ({', '.join(['%s'] * len(cols))}) "
        f"ON CONFLICT (code) DO UPDATE SET {sets} RETURNING id",
        [code, *values.values()],
    ).fetchone()
    return row["id"]


def seed() -> dict:
    ref = json.loads((SEED_DIR / "reference.json").read_text(encoding="utf-8"))
    pkgs = json.loads((SEED_DIR / "packages.json").read_text(encoding="utf-8"))["packages"]
    with open(SEED_DIR / "routes_rates.csv", encoding="utf-8", newline="") as f:
        route_rows = list(csv.DictReader(f))

    counts = {}
    with connect() as conn, conn.transaction():
        # vehicles + their extra charges
        vehicle_ids = {}
        for i, v in enumerate(ref["vehicle_types"]):
            vehicle_ids[v["code"]] = upsert(conn, "vehicle_types", v["code"], {
                "name": v["name"], "seats": v["seats"], "rate_card": v["rate_card"], "sort_order": i})
        conn.execute("DELETE FROM extra_charges")
        for vcode, charges in ref["extra_charges"].items():
            if vcode.startswith("_"):
                continue
            for code, label, amount, unit in charges:
                conn.execute("INSERT INTO extra_charges (vehicle_type_id, code, label, amount, unit) VALUES (%s,%s,%s,%s,%s)",
                             (vehicle_ids[vcode], code, label, amount, unit))

        # route categories
        category_ids = {}
        for i, c in enumerate(ref["route_categories"]):
            category_ids[c["code"]] = upsert(conn, "route_categories", c["code"], {
                "name": c["name"], "description": c["description"], "sort_order": i})

        # travel notes
        conn.execute("DELETE FROM travel_notes")
        for i, (code, text) in enumerate(ref["travel_notes"]):
            conn.execute("INSERT INTO travel_notes (code, text, sort_order) VALUES (%s,%s,%s)", (code, text, i))

        # routes + rates
        route_ids = {}
        for row in route_rows:
            rid = upsert(conn, "routes", row["code"], {
                "category_id": category_ids[row["category"]], "name": row["name"],
                "duration_days": int(row["duration_days"]), "adjustment": row["is_adjustment"] or None,
                "source": row["sources"], "is_active": True})
            route_ids[row["code"]] = rid
            conn.execute("DELETE FROM route_rates WHERE route_id = %s", (rid,))
            for vcode, vid in vehicle_ids.items():
                drop, ret = row.get(f"{vcode}_drop") or None, row.get(f"{vcode}_return") or None
                if drop or ret:
                    conn.execute("INSERT INTO route_rates (route_id, vehicle_type_id, drop_price, return_price) VALUES (%s,%s,%s,%s)",
                                 (rid, vid, drop and int(drop), ret and int(ret)))
        conn.execute("UPDATE routes SET is_active = FALSE WHERE NOT (code = ANY(%s))", (list(route_ids),))

        # packages + itinerary + pricing components
        for i, p in enumerate(pkgs):
            pid = upsert(conn, "packages", p["code"], {
                "name": p["name"], "nights": p["nights"], "days": p["days"], "tagline": p["tagline"],
                "start_point": p["start_point"], "end_point": p["end_point"], "highlights": p["highlights"],
                "notes": p["notes"], "images": p.get("images", []), "sort_order": i, "is_active": True})
            conn.execute("DELETE FROM package_days WHERE package_id = %s", (pid,))
            for d in p["itinerary"]:
                conn.execute("INSERT INTO package_days (package_id, day_number, title, activities, overnight_at) VALUES (%s,%s,%s,%s,%s)",
                             (pid, d["day"], d["title"], d["activities"], d["overnight"]))
            conn.execute("DELETE FROM package_routes WHERE package_id = %s", (pid,))
            for j, t in enumerate(p["transport"]):
                if t["route"] not in route_ids:
                    raise ValueError(f"Package {p['code']}: unknown route code {t['route']}")
                conn.execute(
                    "INSERT INTO package_routes (package_id, route_id, day_from, trip_type, quantity, sign, note, sort_order) "
                    "VALUES (%s,%s,%s,%s,%s,%s,%s,%s)",
                    (pid, route_ids[t["route"]], t.get("day"), t["trip_type"], t.get("quantity", 1), t.get("sign", 1), t.get("note"), j))
        conn.execute("UPDATE packages SET is_active = FALSE WHERE NOT (code = ANY(%s))", ([p["code"] for p in pkgs],))

        for table in ("vehicle_types", "route_categories", "routes", "route_rates", "packages", "package_days", "package_routes", "extra_charges", "travel_notes"):
            counts[table] = conn.execute(f"SELECT count(*) AS n FROM {table}").fetchone()["n"]
    return counts


if __name__ == "__main__":
    import sys
    with connect() as c:
        has_data = c.execute("SELECT EXISTS(SELECT 1 FROM packages) AS x").fetchone()["x"]
    if has_data and "--reset" not in sys.argv:
        print("Database already has packages - nothing loaded (edit data in the admin panel).")
        print("To overwrite the catalogue from seed_data files, run:  python -m app.seed --reset")
        sys.exit(0)
    for table, n in seed().items():
        print(f"{table:18} {n}")
