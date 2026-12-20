# Handover: Ladakh Voyages backend

Hi! This note explains what was added to the project and what you need to do to connect your frontend.
Your existing frontend code has **not been changed**. It only moved into the `frontend/` folder.

---

## 1. What was built

A small **Python backend** (FastAPI) with a **PostgreSQL database**. It:

- stores the real travel data from Gonay Travels: **5 tour packages** with day-wise itineraries, **6 vehicle types**, and about **400 priced routes** from the 2025-26 taxi and 12-seater rate cards;
- serves that data to the website through a **REST API** (JSON);
- **calculates prices**: package + extra routes + vehicle + number of travellers → estimated vehicle cost;
- **saves customer inquiries** with a reference number (e.g. `LV-20261217-00001`) and the full price breakdown;
- lets staff list inquiries with a secret key (until email notifications are added).

```
backend/
├── app/
│   ├── main.py          starts the API, error handling, CORS
│   ├── config.py        reads settings from .env
│   ├── db.py            database connection
│   ├── schemas.py       input validation rules (what a valid inquiry looks like)
│   ├── pricing.py       ALL price calculation lives here
│   ├── migrate.py       creates the tables  (python -m app.migrate)
│   ├── seed.py          loads the travel data (python -m app.seed)
│   └── routers/
│       ├── catalog.py   GET packages, routes, vehicles ...
│       └── inquiries.py POST quote, POST inquiries, staff endpoints
├── migrations/001_initial_schema.sql   the database tables
├── seed_data/           the travel data as CSV/JSON (edit these to change prices/packages)
├── tests/test_api.py    automated tests (pytest)
├── requirements.txt     Python packages
├── .env.example         settings template
└── docker-compose.yml   optional: PostgreSQL in Docker
```

## 2. Database structure

```
vehicle_types ──< extra_charges            (full day, night halt ... per vehicle)
      │
      └──< route_rates >── routes >── route_categories
                             │
packages ──< package_routes >┘            (which routes make up a package + how to price them)
    │
    └──< package_days                     (day-wise itinerary)

inquiries ──< inquiry_routes >── routes   (what the customer asked for)
    ├── package_id → packages
    └── vehicle_type_id → vehicle_types
```

| Table | One row is ... |
| --- | --- |
| `vehicle_types` | a vehicle category: Fortuner, Innova Crysta, Innova, Xylo, Eeco, Tempo Traveller (+ seats) |
| `route_categories` | a region / section of the rate card: Nubra Valley Route, Leh Sightseeing ... |
| `routes` | one priced line of the rate card: "Hunder", "Diskit-Hunder-Pangong via Shyok in 3 days" |
| `route_rates` | the price of one route for one vehicle: `drop_price` (one way) and `return_price` (round trip) |
| `packages` | a catalogue tour: name, nights, days, start/end, highlights |
| `package_days` | one day of a package itinerary |
| `package_routes` | "package X uses route Y as drop/return on day N" → this is how package prices are calculated |
| `extra_charges` | full day / half day / waiting / night halt charges per vehicle |
| `travel_notes` | general notes (acclimatization, permits, 50% advance ...) |
| `inquiries` | one customer inquiry (contact details, trip, estimated price, full `quote` JSON, `status`, `email_status`) |
| `inquiry_routes` | extra routes the customer added to an inquiry |

**Package price for one vehicle** = sum of (price of each package route for that vehicle). Deductions are subtracted.
**Estimated total** = that × number of vehicles (travellers ÷ seats, rounded up).

## 3. The APIs (what each one does)

| Endpoint | Use it to ... |
| --- | --- |
| `GET /api/packages` | fill a "choose package" dropdown / show package cards with prices |
| `GET /api/packages/{code}` | show a package's itinerary and price per vehicle when it is selected |
| `GET /api/vehicle-types` | fill the "vehicle" dropdown |
| `GET /api/route-categories` | fill the "region" dropdown |
| `GET /api/routes?category=...` | fill the "route" dropdown for the chosen region |
| `GET /api/routes/{code}` | show a route's prices and which packages include it |
| `POST /api/quote` | get the live price for the current selection (saves nothing) |
| `POST /api/inquiries` | submit the form. Returns the reference number |
| `GET /api/inquiries` (staff, needs `X-Admin-Key`) | see submitted inquiries |

Full details with example requests/responses: [API.md](API.md). While the backend runs you can also try them all at
**http://localhost:8000/docs**.

## 4. Frontend changes you need to make

Only the home-page quote form changes. Details: [FRONTEND_INTEGRATION.md](FRONTEND_INTEGRATION.md).

1. **`frontend/vite.config.js`**: add `server: { proxy: { '/api': 'http://localhost:8000' } }`.
2. **New `frontend/src/api.js`**: copy from `docs/frontend-examples/api.js`.
3. **`frontend/src/components/InquiryForm.jsx`**: copy from `docs/frontend-examples/InquiryForm.jsx`. It uses your same layout and classes. Read through it, it is commented. If you prefer to edit your own file instead:
   - replace the hardcoded "Preferred Destination" options with **package**, **region** and **route** selects filled from the API;
   - replace "Number of Travelers" with **Adults** and **Children** inputs and add a **Vehicle** select;
   - when any of those change, call `api.quote(...)` and show `estimated_total`, `vehicles_count`, `per_person` and `notes`;
   - replace the `setTimeout` in `handleSubmit` with `api.createInquiry(...)`, show the returned `reference`, and show `err.fields[...]` under each input on errors;
   - remove the "Demo form — details are not sent to a server." line.

Nothing else in the frontend needs to change.

## 5. Run everything locally (step by step)

You need: Python 3.11+, Node.js 20/22, and PostgreSQL (installed, or Docker).

**Terminal 1: database + backend**

```bash
cd backend
docker compose up -d                 # skip if you installed PostgreSQL yourself (see README for the 2 SQL lines)
python -m venv .venv
.venv\Scripts\activate               # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env               # macOS/Linux: cp .env.example .env
python -m app.migrate                # creates tables       (only first time / after new migrations)
python -m app.seed                   # loads travel data     (again whenever seed_data changes)
uvicorn app.main:app --reload --port 8000
```

Check: open http://localhost:8000/api/packages. You should see 5 packages.

**Terminal 2: frontend**

```bash
cd frontend
npm install
npm run dev                          # http://localhost:5173
```

**Run the tests** (backend folder, with the virtual environment active): `pytest -q`

## 6. Common problems

| Problem | Fix |
| --- | --- |
| `connection refused` / 503 "Database is not reachable" | PostgreSQL is not running, or `DATABASE_URL` in `backend/.env` is wrong |
| `relation "packages" does not exist` | run `python -m app.migrate` then `python -m app.seed` |
| Browser console: CORS error | use the Vite proxy (step 4.1), or add your site address to `CORS_ORIGINS` in `.env` |
| Form shows "Price on request" | the rate card has no price for that route with that vehicle. Try another vehicle |
| `GET /api/inquiries` returns 401 | send header `X-Admin-Key` with the value of `ADMIN_API_KEY` from `.env` |

## 7. What comes next (not built yet)

- **Email notifications**: each new inquiry has `email_status = 'pending'` and a complete `quote` JSON, ready to be emailed to the team.
- Items to confirm with Gonay Travels (missing scan page, seat counts, a few unclear prices) are listed in [DATA_NOTES.md](DATA_NOTES.md).
