# Frontend integration guide

The existing frontend works as it is. To connect it to the backend, only **two files change and one file is added**.
Everything else (pages, styles, images, other components) stays untouched.

| File | Change | Why |
| --- | --- | --- |
| `frontend/vite.config.js` | add a 1-line dev proxy | so `fetch('/api/...')` reaches the backend while developing |
| `frontend/src/api.js` | **new file**, copy from [docs/frontend-examples/api.js](frontend-examples/api.js) | one place for all backend calls |
| `frontend/src/components/InquiryForm.jsx` | replace with [docs/frontend-examples/InquiryForm.jsx](frontend-examples/InquiryForm.jsx), or merge the logic in | make the home-page quote form dynamic and actually submit |
| `frontend/.env.production` (optional) | `VITE_API_URL=https://<backend-domain>` | production backend address |

The example `InquiryForm.jsx` keeps the original section, card, heading, button and Tailwind classes. It was tested in
the browser against the real backend: packages load, prices update, validation errors show, and the inquiry is saved.

## Hardcoded data to replace

| Where | Hardcoded today | Comes from |
| --- | --- | --- |
| `InquiryForm.jsx`: "Preferred Destination" `<select>` (8 fixed options) | Leh Local Sightseeing, Nubra Valley, ... | `GET /api/packages` (package select) + `GET /api/route-categories` / `GET /api/routes` (route selects) |
| `InquiryForm.jsx`: "Number of Travelers" `<select>` (1-10+) | fixed list | two number inputs, `adults` + `children` (the backend needs exact numbers to size vehicles and price per person) |
| `InquiryForm.jsx`: `handleSubmit` with `setTimeout` | fake submit | `POST /api/inquiries` |
| `InquiryForm.jsx`: "Demo form — details are not sent to a server." | demo text | remove |
| (new) vehicle choice | — | `GET /api/vehicle-types` |
| (new) price box | — | `POST /api/quote` |

**Not changed on purpose.** `pages/destinationsData.js`, `pages/servicesData.js`, the Destinations / Services / About pages, the
Contact page `DemoForm` and the Homestay booking `DemoForm` are marketing content or other forms that are not part of the
Gonay Travels catalogue, so they stay as they are. If the contact form should also be saved later, it can post to
`POST /api/inquiries` with `full_name`, `phone`, `travel_date`, `adults` and `message`. No package or vehicle is needed.

---

## Step 1 — Proxy API calls in development

`frontend/vite.config.js`:

```js
import { defineConfig } from 'vite';
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  server: { proxy: { '/api': 'http://localhost:8000' } },   // <- added
});
```

## Step 2 — Add `src/api.js`

Copy [docs/frontend-examples/api.js](frontend-examples/api.js) to `frontend/src/api.js`. It exports:

```js
api.packages()                 // GET  /api/packages
api.package(code)              // GET  /api/packages/{code}
api.vehicleTypes()             // GET  /api/vehicle-types
api.routeCategories()          // GET  /api/route-categories
api.routes({ category })       // GET  /api/routes?category=...
api.route(code)                // GET  /api/routes/{code}
api.quote(body)                // POST /api/quote
api.createInquiry(body)        // POST /api/inquiries
formatINR(26458)               // "₹26,458"
```

On an error it throws an `Error` with `.message` (general text) and `.fields` (`{ phone: "Please enter ..." }`).

## Step 3 — Make `InquiryForm.jsx` dynamic

Copy [docs/frontend-examples/InquiryForm.jsx](frontend-examples/InquiryForm.jsx) over `frontend/src/components/InquiryForm.jsx`.
It still exports `default function InquiryForm()`, so `pages/Home.jsx` does not change.

### How the dynamic form works

```
page load ──► GET /api/packages, /api/vehicle-types, /api/route-categories   → fill the 3 selects
              │
choose package ──► GET /api/packages/{code}  → show tagline, start/end, day-wise itinerary, notes
choose region  ──► GET /api/routes?category= → fill "route" select
choose route   ──► GET /api/routes/{code}    → show days, packages that include it, one-way/return price
                                               for the selected vehicle, "Add" button
              │
package / vehicle / adults / children / added routes change
              └──► POST /api/quote (debounced 250 ms) → "Estimated vehicle cost ₹X, N × vehicle, ₹Y per person" + notes
                                                       (or "Price on request" if the rate card has no price)
submit ──► POST /api/inquiries → success screen with reference number "LV-2026...."
                              → on 422, show errors[field] under each input
```

State kept in the component:

| State | Set by | Used for |
| --- | --- | --- |
| `packageCode` | package select | itinerary fetch, quote, submit |
| `vehicleType` (default `innova`) | vehicle select | quote, route price display, submit |
| `adults`, `children` | number inputs | quote (vehicle count, per person), submit |
| `extraRoutes` `[{route_code, name, trip_type}]` | "Add" button | quote, submit |
| `quote` | response of `/api/quote` | price box |
| `errors` | 422 response `errors[]` | message under each field |

### Pricing display rules

- Always show the price returned by the backend. **Never calculate prices in the browser.** The backend also recalculates on submit.
- `quote.price_available === false`: show "Price on request". `quote.notes[0]` explains why.
- Show `quote.notes` in small text. They say the price covers the vehicle only, plus the advance-payment and extra-day rules.
- `estimated_total` = per-vehicle total × number of vehicles. `per_person` is that total divided by travellers.

### Submitting

```js
await api.createInquiry({
  full_name, phone, email, travel_date,          // from the inputs (travel_date as "YYYY-MM-DD")
  adults: Number(adults), children: Number(children),
  package_code: packageCode || null,
  vehicle_type: vehicleType,
  routes: extraRoutes.map(({ route_code, trip_type }) => ({ route_code, trip_type })),
  hotel_preference, message,
  source_page: window.location.pathname,
  website: "",                                    // hidden honeypot input
});
```

## Step 4 — Production

1. Deploy the backend (any host that runs Python + PostgreSQL). Set `CORS_ORIGINS` to the website's domain.
2. In `frontend/.env.production` set `VITE_API_URL=https://<backend-domain>`, then run `npm run build`.

## Optional next steps (not required now)

- **Destinations page:** add an "Enquire" button that links to `/#inquiry` with a preselected package (read it from `location.hash` / query string).
- **Packages page:** list `GET /api/packages` as cards, using `GET /api/packages/{code}` for a details view.
