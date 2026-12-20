# API reference

Base URL (local): `http://localhost:8000`. All responses are JSON. Money is whole **INR**.
Interactive docs with a "Try it out" button: **http://localhost:8000/docs**

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/health` | Is the API + database up? |
| GET | `/api/packages` | All tour packages with a price per vehicle type |
| GET | `/api/packages/{code}` | One package: itinerary, rate-card lines, prices, notes |
| GET | `/api/vehicle-types` | Vehicle types, seats, extra charges (full day, night halt ...) |
| GET | `/api/route-categories` | Route regions (rate-card sections) with route counts |
| GET | `/api/routes` | Routes with prices for every vehicle (filterable) |
| GET | `/api/routes/{code}` | One route: prices + packages that include it |
| GET | `/api/travel-notes` | General travel notes / pricing rules text |
| POST | `/api/quote` | Calculate the price for a selection (nothing is saved) |
| POST | `/api/inquiries` | Save a customer inquiry (price recalculated on the server) |
| GET | `/api/admin/inquiries` | **Admin:** list inquiries (header `X-Admin-Key`) |
| GET | `/api/admin/inquiries/{reference}` | **Admin:** one inquiry |
| PATCH | `/api/admin/inquiries/{reference}` | **Admin:** accept / reject (`{"status": "accepted", "admin_note": "..."}`), emails the customer |
| GET/POST/PUT/DELETE | `/api/admin/packages[/{code}]` | **Admin:** manage packages (itinerary + pricing lines) |
| GET/POST/PUT/DELETE | `/api/admin/routes[/{code}]` | **Admin:** manage routes and prices per vehicle |
| GET/PUT | `/api/admin/vehicle-types[/{code}]` | **Admin:** vehicle names and seats |

## Words used

- **Vehicle type** (`code`): `fortuner`, `crysta`, `innova`, `xylo`, `eeco`, `tempo`.
- **Route**: one priced line of the rate card, e.g. `Hunder` or `Diskit-Hunder-Pangong via Shyok in 3 days`.
- **Trip type**: `drop` = one way. `return` = round trip (the card's "Return" / "Pickup" column). A route may have only one of the two.
- **Price `null`** means the rate card has no price for that vehicle/trip type ("price on request").

---

## GET /api/packages

```json
[
  {
    "code": "classic-leh-nubra-pangong",
    "name": "Classic Leh - Nubra - Pangong Tour",
    "nights": 5, "days": 6,
    "tagline": "Ideal for first-time visitors",
    "start_point": "Leh", "end_point": "Leh",
    "highlights": ["Leh Palace", "Shanti Stupa", "..."],
    "prices": [
      {"vehicle_type": "fortuner", "per_vehicle_price": 32016},
      {"vehicle_type": "innova",   "per_vehicle_price": 26458},
      {"vehicle_type": "tempo",    "per_vehicle_price": 35535}
    ],
    "price_from": 22906
  }
]
```

`per_vehicle_price` = the cost of **one** vehicle for the whole package. `price_from` = the cheapest vehicle.

## GET /api/packages/{code}

```json
{
  "code": "sham-valley-alchi-lamayuru",
  "name": "Sham Valley - Alchi - Lamayuru Tour",
  "nights": 4, "days": 5,
  "tagline": "Culture, monasteries and heritage",
  "start_point": "Leh", "end_point": "Leh",
  "highlights": ["Leh Palace", "Shanti Stupa", "..."],
  "notes": [],
  "itinerary": [
    {"day": 1, "title": "Arrival in Leh", "activities": ["Airport pickup, hotel transfer and complete rest for acclimatization."], "overnight_at": "Leh"}
  ],
  "routes": [
    {
      "day": 1, "trip_type": "drop", "quantity": 1, "sign": 1, "note": "Airport pickup on arrival",
      "code": "airport-transfers-airport-to-around-leh-within-7-km",
      "name": "Airport to around Leh within 7 km", "duration_days": 1,
      "category_code": "airport-transfers", "category_name": "Airport Transfers",
      "rates": {"innova": {"drop": 606, "return": 850}, "tempo": {"drop": 1132, "return": 1400}}
    }
  ],
  "travel_notes": ["All itineraries are suggested plans and may be adjusted ..."],
  "prices": [{"vehicle_type": "innova", "per_vehicle_price": 11662}],
  "price_from": 10161
}
```

`routes` are the rate-card lines that make up the package price (`sign: -1` means a deduction).

## GET /api/vehicle-types

```json
[
  {
    "code": "innova", "name": "Innova / Aria / XUV", "seats": 6, "rate_card": "Taxi rate list 2025-26",
    "extra_charges": [
      {"code": "full_day", "label": "Full day (8 hours)", "amount": 3407, "unit": "per day"},
      {"code": "night_halt", "label": "Night halt", "amount": 385, "unit": "per night"}
    ]
  }
]
```

## GET /api/route-categories

```json
[{"code": "nubra-sightseeing", "name": "Nubra Valley Sightseeing", "description": "Diskit, Hunder, Turtuk ...", "route_count": 17}]
```

## GET /api/routes

Query parameters (all optional):

| Param | Example | Meaning |
| --- | --- | --- |
| `category` | `nubra-sightseeing` | Only this category |
| `search` | `pangong` | Name contains text |
| `vehicle_type` | `tempo` | Only routes priced for this vehicle |
| `include_adjustments` | `true` | Also return add-on / deduction lines (hidden by default) |

```
GET /api/routes?category=nubra&search=hunder
```
```json
[
  {
    "code": "nubra-hunder", "name": "Hunder", "duration_days": 1, "adjustment": null,
    "category_code": "nubra", "category_name": "Nubra Valley Route",
    "rates": {"innova": {"drop": 7187, "return": 9344}, "tempo": {"drop": 8984, "return": 11780}}
  }
]
```

## GET /api/routes/{code}

Same fields as above, plus `source` (which card/page the price came from), `category_description` and
`packages: [{code, name, nights, days}]` = packages that include this route.

## POST /api/quote

Request:

```json
{
  "vehicle_type": "innova",
  "package_code": "sham-valley-alchi-lamayuru",
  "routes": [{"route_code": "nubra-hunder", "trip_type": "return", "quantity": 1}],
  "adults": 4,
  "children": 1,
  "vehicles_count": null
}
```

`package_code` and `routes` are both optional, but at least one is required. `vehicles_count` is optional; by default it is `ceil(travellers / seats)`.

Response:

```json
{
  "vehicle_type": {"code": "innova", "name": "Innova / Aria / XUV", "seats": 6},
  "package": {"code": "sham-valley-alchi-lamayuru", "name": "Sham Valley - Alchi - Lamayuru Tour", "nights": 4, "days": 5},
  "travellers": 5,
  "vehicles_suggested": 1,
  "vehicles_count": 1,
  "lines": [
    {"origin": "package", "day": 1, "route_code": "airport-transfers-airport-to-around-leh-within-7-km",
     "route_name": "Airport to around Leh within 7 km", "category": "Airport Transfers",
     "trip_type": "drop", "quantity": 1, "sign": 1, "unit_price": 606, "amount": 606, "note": "Airport pickup on arrival"},
    {"origin": "package", "day": 4, "route_code": "sham-sightseeing-alchi-lamayuru-likir-in-1-day",
     "route_name": "Alchi-Lamayuru-Likir in 1 day", "category": "Sham Sightseeing (Western Ladakh)",
     "trip_type": "return", "quantity": 1, "sign": 1, "unit_price": 7614, "amount": 7614, "note": "..."}
  ],
  "price_available": true,
  "per_vehicle_total": 11662,
  "estimated_total": 11662,
  "per_person": 2332,
  "currency": "INR",
  "notes": ["50% of the billed amount should be deposited in advance ...", "..."]
}
```

When some line has no price for the chosen vehicle: `price_available: false`, totals are `null`, and the first note says which line ("Price on request: ...").

## POST /api/inquiries

Request:

```json
{
  "full_name": "Asha Sharma",
  "phone": "+91 98765 43210",
  "email": "asha@example.com",
  "travel_date": "2027-06-10",
  "adults": 4,
  "children": 1,
  "package_code": "classic-leh-nubra-pangong",
  "vehicle_type": "innova",
  "routes": [{"route_code": "nubra-sightseeing-diskit-hunder-turtuk-in-2-days", "trip_type": "return"}],
  "vehicles_count": null,
  "pickup_location": "Leh airport",
  "hotel_preference": "3 Star",
  "message": "Need airport pickup at 7am",
  "source_page": "/",
  "website": ""
}
```

| Field | Rules |
| --- | --- |
| `full_name` | required, 2-120 characters |
| `phone` | required, digits / spaces / dashes, optional leading `+`, 7-20 characters |
| `email` | optional, valid email |
| `travel_date` | required, `YYYY-MM-DD`, not in the past |
| `adults` | required, 1-50. `children` 0-50 |
| `package_code`, `routes` | optional. If either is given, `vehicle_type` is required |
| `website` | honeypot: keep it empty and hidden. If filled, nothing is saved |

Response `201`:

```json
{
  "reference": "LV-20261217-00001",
  "created_at": "2026-12-17T13:53:42.948503+00:00",
  "estimated_total": 42332,
  "currency": "INR",
  "message": "Thank you! Our team will contact you within 24 hours."
}
```

The full price breakdown (same shape as `/api/quote`) is stored in the inquiry's `quote` column for staff and the future email.

## Errors

| Status | Body | When |
| --- | --- | --- |
| 422 | `{"detail": "Please check the highlighted fields.", "errors": [{"field": "phone", "message": "Please enter at least 7 characters"}]}` | Invalid input. Show each `message` next to its `field` |
| 422 | `{"detail": "Unknown package 'xyz'"}` | Unknown package / route / vehicle code |
| 404 | `{"detail": "Route 'xyz' not found"}` | Unknown code in a URL |
| 401 | `{"detail": "Missing or wrong X-Admin-Key header"}` | Staff endpoint without the key |
| 503 | `{"detail": "Database is not reachable. Please try again shortly."}` | Database down |

## Staff endpoints

```bash
curl http://localhost:8000/api/admin/inquiries -H "X-Admin-Key: <ADMIN_API_KEY>"
curl http://localhost:8000/api/admin/inquiries?status=new&limit=20 -H "X-Admin-Key: <ADMIN_API_KEY>"
curl -X PATCH http://localhost:8000/api/admin/inquiries/LV-20261217-00001 -H "X-Admin-Key: <ADMIN_API_KEY>" \
     -H "Content-Type: application/json" -d '{"status": "accepted", "admin_note": "Driver will call you"}'
```

Each inquiry includes the customer fields, `package_name`, `vehicle_name`, `routes`, `estimated_total`, the full `quote` snapshot and `email_status`.
