# Ladakh Voyages

Travel website for Leh-Ladakh tours run with our travel partner **Gonay Travels**.
Customers browse packages and routes, see an estimated price for their chosen vehicle, and send an inquiry.

```
LadakhVoyages_Travel/
├── frontend/   React 19 + Vite website + admin panel (/admin)
├── backend/    Python API (FastAPI) + PostgreSQL database
└── docs/       API reference, frontend integration guide, handover notes
```

| Document | For |
| --- | --- |
| [docs/HANDOVER.md](docs/HANDOVER.md) | **Start here.** Beginner-friendly overview of what was built and what to do next |
| [docs/API.md](docs/API.md) | Every endpoint with sample requests and responses |
| [docs/FRONTEND_INTEGRATION.md](docs/FRONTEND_INTEGRATION.md) | Which frontend files change and how the dynamic inquiry form works |
| [docs/DATA_NOTES.md](docs/DATA_NOTES.md) | Where every price comes from, and the points to confirm with Gonay Travels |
| [docs/frontend-examples/](docs/frontend-examples/) | Ready-to-copy `api.js` and dynamic `InquiryForm.jsx` (tested) |

## Requirements

- Python 3.11+ (tested with 3.12)
- PostgreSQL 14+ (or Docker, using `backend/docker-compose.yml`)
- Node.js 20 or 22 (for the frontend)

## 1. Database

**Option A: Docker** (easiest)

```bash
cd backend
docker compose up -d          # PostgreSQL 16 on localhost:5433, user/password/db = ladakh/ladakh/ladakh_voyages
```

**Option B: installed PostgreSQL.** Create the user and database once:

```sql
CREATE ROLE ladakh LOGIN PASSWORD 'ladakh';
CREATE DATABASE ladakh_voyages OWNER ladakh;
```

## 2. Backend

```bash
cd backend
python -m venv .venv
# Windows:  .venv\Scripts\activate        macOS/Linux:  source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env                       # Windows: copy .env.example .env   (then edit if needed)

python -m app.migrate                      # create tables
python -m app.seed                         # first time only: load packages, routes and rates from the PDFs
uvicorn app.main:app --reload --port 8000  # start the API
```

- API: http://localhost:8000/api/packages
- Interactive docs (try every endpoint in the browser): http://localhost:8000/docs
- Tests: `pytest -q` (uses the database in `DATABASE_URL`; it writes one test inquiry)

### Environment variables (`backend/.env`)

| Variable | Example | Meaning |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://ladakh:ladakh@localhost:5433/ladakh_voyages` | PostgreSQL connection |
| `CORS_ORIGINS` | `http://localhost:5173,https://ladakhvoyages.com` | Websites allowed to call the API |
| `ADMIN_API_KEY` | a long random string | Admin panel password. Empty = admin panel disabled |
| `SMTP_*`, `TEAM_EMAILS` | see Email section | Email sending. Empty `SMTP_HOST` = no email |

## 3. Frontend

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

## Running both together

Use two terminals: one with `uvicorn app.main:app --reload --port 8000` in `backend/`, one with `npm run dev` in `frontend/`.
The website calls `/api/...` and Vite (see `frontend/vite.config.js`) forwards it to the backend. Open http://localhost:5173 for the site and http://localhost:5173/admin for the admin panel.

## Admin panel: http://localhost:5173/admin

Log in with the `ADMIN_API_KEY` password from `backend/.env`.

| Tab | What you can do |
| --- | --- |
| Inquiries | See every inquiry with its price breakdown. **Accept / Reject** with an optional message (the customer is emailed) |
| Packages | Add / edit / hide / delete packages: details, highlights, day-wise itinerary, and the route lines that make up the price |
| Routes & Prices | Search all ~400 rate-card routes, change prices per vehicle (one way / return), add new routes, hide or delete |
| Vehicles | Rename vehicles, change seat counts |

**The database is the master copy.** `python -m app.seed` loads the PDF data only once (into an empty database).
After that, change everything in the admin panel. `python -m app.seed --reset` reloads the original PDF data
and overwrites admin edits to the same packages/routes (inquiries are never touched).

## Email (SMTP)

Fill these in `backend/.env` and restart the backend:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=yourname@gmail.com
SMTP_PASSWORD=<Gmail App Password, 16 letters: Google Account > Security > 2-Step Verification > App passwords>
SMTP_FROM=Ladakh Voyages <yourname@gmail.com>
TEAM_EMAILS=bookings@yourdomain.com,owner@yourdomain.com
```

- New inquiry → full details + price breakdown to `TEAM_EMAILS`, and a "we received your inquiry" email to the customer.
- Accept / Reject in the admin panel → email to the customer with your message.
- Each inquiry shows its email result in the admin panel (`sent` / `failed` + error / `skipped` when SMTP is empty).
- Any SMTP provider works (Gmail, Zoho, Hostinger, SendGrid SMTP, AWS SES SMTP...). Port 465 = SSL, 587 = STARTTLS.

## WhatsApp (next phase): what is needed

To send inquiry details on WhatsApp automatically, we need the **WhatsApp Business Cloud API (Meta)**:

1. A **Meta Business account** (business.facebook.com), verified if possible.
2. A **phone number for WhatsApp Business** that is NOT already used on the normal WhatsApp / WhatsApp Business app (or move it off the app).
3. From the Meta developer app (developers.facebook.com > WhatsApp): **Phone number ID**, **WhatsApp Business Account ID**, and a **permanent access token** (System User token).
4. **Approved message templates** (Meta must approve them), e.g. `new_inquiry` for the team and `inquiry_accepted` / `inquiry_rejected` for customers. Business-initiated messages can only use approved templates.
5. The **team WhatsApp numbers** that should receive new inquiries.

Alternatively, a provider such as Twilio, Gupshup, Interakt or AiSensy can be used. They give the same kind of API key and template setup.
Once these are shared, it plugs in next to the email code (`backend/app/emails.py`).

## Changing the database structure

Add a new numbered file in `backend/migrations/` (e.g. `002_add_payment_status.sql`) and run `python -m app.migrate`.
Never edit a migration that has already been applied.

