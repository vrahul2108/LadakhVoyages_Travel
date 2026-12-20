"""API tests. They need a migrated + seeded database (DATABASE_URL), e.g.:

    python -m app.migrate && python -m app.seed && pytest -q

Note: the inquiry test writes one row to the `inquiries` table. Use a test database.
"""
from datetime import date, timedelta

import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_packages_have_itinerary_and_prices(client):
    packages = client.get("/api/packages").json()
    assert len(packages) == 5
    detail = client.get(f"/api/packages/{packages[0]['code']}").json()
    assert len(detail["itinerary"]) == detail["days"]
    assert {p["vehicle_type"] for p in detail["prices"]} == {"fortuner", "crysta", "innova", "xylo", "eeco", "tempo"}


def test_package_price_is_sum_of_rate_card_lines(client):
    # Classic tour, Innova: airport drop 606 x2 + Shanti Stupa-HoF-Market 1522 + Shey-Thiksay 1314
    # + Diskit-Hunder-Pangong via Shyok 3 days 22410  = 26458
    q = client.post("/api/quote", json={"vehicle_type": "innova", "package_code": "classic-leh-nubra-pangong", "adults": 2}).json()
    assert q["per_vehicle_total"] == 26458
    assert q["vehicles_count"] == 1 and q["estimated_total"] == 26458 and q["per_person"] == 13229


def test_deduction_lines_are_subtracted(client):
    q = client.post("/api/quote", json={"vehicle_type": "innova", "package_code": "grand-ladakh-explorer-hanle-tso-moriri", "adults": 7}).json()
    deduct = [ln for ln in q["lines"] if ln["sign"] == -1]
    assert deduct and deduct[0]["amount"] == -4803
    assert q["vehicles_count"] == 2 and q["estimated_total"] == 2 * q["per_vehicle_total"]


def test_missing_rate_means_price_on_request(client):
    q = client.post("/api/quote", json={"vehicle_type": "tempo", "package_code": "grand-ladakh-explorer-hanle-tso-moriri"}).json()
    assert q["price_available"] is False and q["estimated_total"] is None


def test_route_filters(client):
    routes = client.get("/api/routes", params={"category": "nubra-sightseeing", "vehicle_type": "tempo"}).json()
    assert routes and all("tempo" in r["rates"] for r in routes)
    assert client.get("/api/routes/does-not-exist").status_code == 404


def test_inquiry_validation(client):
    r = client.post("/api/inquiries", json={"full_name": "A", "phone": "12", "travel_date": "2020-01-01", "adults": 0})
    assert r.status_code == 422
    fields = {e["field"] for e in r.json()["errors"]}
    assert {"full_name", "phone", "travel_date", "adults"} <= fields


def test_inquiry_is_saved_with_server_side_price(client):
    body = {"full_name": "Pytest Customer", "phone": "+91 90000 00000", "travel_date": str(date.today() + timedelta(days=30)),
            "adults": 2, "package_code": "sham-valley-alchi-lamayuru", "vehicle_type": "innova"}
    r = client.post("/api/inquiries", json=body)
    assert r.status_code == 201
    assert r.json()["reference"].startswith("LV-") and r.json()["estimated_total"] == 11662
