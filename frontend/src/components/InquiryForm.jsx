// Dynamic inquiry form connected to the backend.
// Same section / card layout and Tailwind classes as the original demo form; only the data and submit changed.
import { useEffect, useRef, useState } from "react";
import { SendIcon } from "./Icons";
import { api, formatINR } from "../api";

// Class strings copied from the original form so it looks the same.
const labelCls = "flex items-center gap-2 text-sm leading-none font-medium select-none";
const inputCls = "border-input h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base shadow-xs outline-none md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:border-destructive bg-background";
const selectCls = "border-input h-9 w-full rounded-md border px-3 py-2 text-sm shadow-xs bg-background";
const today = new Date().toISOString().slice(0, 10);
// Photo shown on each region tile (region = route category from the backend)
const REGION_IMAGES = {
  "airport-transfers": "/images/hero-ladakh.jpg", "around-leh": "/images/leh-palace.jpg", "leh-sightseeing": "/images/leh-palace.jpg",
  "sham": "/images/zanskar-valley.jpg", "sham-sightseeing": "/images/zanskar-valley.jpg", "eastern-ladakh": "/images/pangong-lake.jpg",
  "eastern-ladakh-sightseeing": "/images/pangong-lake.jpg", "nubra": "/images/nubra-valley.jpg", "nubra-sightseeing": "/images/nubra-valley.jpg",
  "within-nubra": "/images/nubra-valley.jpg", "multi-day-circuits": "/images/khardung-la.jpg", "leh-manali": "/images/khardung-la.jpg",
  "leh-srinagar": "/images/hero-ladakh.jpg",
};

function Field({ id, label, error, children }) {
  return <div className="space-y-2">
    <label className={labelCls} htmlFor={id}>{label}</label>
    {children}
    {error && <p className="text-sm text-red-600">{error}</p>}
  </div>;
}

export default function InquiryForm() {
  // ---- data from the backend
  const [packages, setPackages] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryRoutes, setCategoryRoutes] = useState([]);
  const [packageDetail, setPackageDetail] = useState(null);
  const [routeDetail, setRouteDetail] = useState(null);
  const [quote, setQuote] = useState(null);
  const [loadError, setLoadError] = useState("");

  // ---- what the customer selected
  const [packageCode, setPackageCode] = useState("");
  const [vehicleType, setVehicleType] = useState("innova");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [category, setCategory] = useState("");
  const [routeCode, setRouteCode] = useState("");
  const [tripType, setTripType] = useState("return");
  const [extraRoutes, setExtraRoutes] = useState([]); // [{route_code, name, trip_type}]

  // ---- submit state
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});
  const quoteTimer = useRef(null);

  // 1. Load dropdown data once
  useEffect(() => {
    Promise.all([api.packages(), api.vehicleTypes(), api.routeCategories()])
      .then(([p, v, c]) => { setPackages(p); setVehicles(v); setCategories(c.filter(x => x.code !== "add-ons")); })
      .catch(() => setLoadError("Could not load packages. Please refresh or contact us on WhatsApp."));
  }, []);

  // 1b. "Enquire" button on a package card preselects it here
  useEffect(() => {
    const onSelect = e => { setPackageCode(e.detail.code); if (e.detail.vehicle) setVehicleType(e.detail.vehicle); };
    window.addEventListener("lv:select-package", onSelect);
    return () => window.removeEventListener("lv:select-package", onSelect);
  }, []);

  // 2. Package selected -> fetch its itinerary, routes and prices
  useEffect(() => {
    setPackageDetail(null);
    if (packageCode) api.package(packageCode).then(setPackageDetail).catch(() => {});
  }, [packageCode]);

  // 3. Route category selected -> fetch its routes
  useEffect(() => {
    setCategoryRoutes([]); setRouteCode("");
    if (category) api.routes({ category }).then(setCategoryRoutes).catch(() => {});
  }, [category]);

  // 4. Route selected -> fetch route details (prices for every vehicle + packages that include it)
  useEffect(() => {
    setRouteDetail(null);
    if (routeCode) api.route(routeCode).then(r => {
      setRouteDetail(r);
      const rate = r.rates[vehicleType] || {};
      setTripType(rate.return ? "return" : "drop");
    }).catch(() => {});
  }, [routeCode]); // eslint-disable-line react-hooks/exhaustive-deps

  // 5. Any pricing input changed -> ask the backend for a fresh quote (debounced)
  useEffect(() => {
    clearTimeout(quoteTimer.current);
    if (!packageCode && extraRoutes.length === 0) { setQuote(null); return; }
    quoteTimer.current = setTimeout(() => {
      api.quote({
        vehicle_type: vehicleType, package_code: packageCode || null, adults: Number(adults), children: Number(children),
        routes: extraRoutes.map(({ route_code, trip_type }) => ({ route_code, trip_type })),
      }).then(setQuote).catch(() => setQuote(null));
    }, 250);
    return () => clearTimeout(quoteTimer.current);
  }, [packageCode, vehicleType, adults, children, extraRoutes]);

  function addRoute() {
    if (!routeDetail) return;
    setExtraRoutes(list => [...list, { route_code: routeDetail.code, name: routeDetail.name, trip_type: tripType }]);
    setRouteCode("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const f = new FormData(event.currentTarget);
    setSubmitting(true); setErrors({});
    try {
      const res = await api.createInquiry({
        full_name: f.get("name"), phone: f.get("phone"), email: f.get("email") || null,
        travel_date: f.get("travel-date"), adults: Number(adults), children: Number(children),
        package_code: packageCode || null, vehicle_type: vehicleType,
        routes: extraRoutes.map(({ route_code, trip_type }) => ({ route_code, trip_type })),
        hotel_preference: f.get("hotel") || null, message: f.get("message") || null,
        source_page: window.location.pathname, website: f.get("website"),
      });
      setResult(res);
    } catch (err) {
      setErrors({ ...err.fields, _form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setResult(null); setPackageCode(""); setExtraRoutes([]); setQuote(null); setErrors({});
  }

  if (result) return <section id="inquiry" className="py-20 bg-secondary"><div className="container mx-auto px-4"><div className="max-w-2xl mx-auto rounded-xl bg-card shadow-xl py-12 px-6 text-center" role="status">
    <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6 text-green-600 text-3xl">✓</div>
    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Thank You!</h3>
    <p className="text-muted-foreground mb-2">{result.message}</p>
    <p className="text-muted-foreground mb-6">Your reference number: <strong>{result.reference}</strong>
      {result.estimated_total != null && <> · Estimated vehicle cost {formatINR(result.estimated_total)}</>}</p>
    <button type="button" className="border rounded-md px-4 py-2" onClick={reset}>Submit Another Inquiry</button>
  </div></div></section>;

  const selectedVehicle = vehicles.find(v => v.code === vehicleType);
  const routeRate = routeDetail?.rates[vehicleType];

  return (
    <section id="inquiry" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Get Your Free Quote</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Pick a package or build your own route — the estimated price updates instantly</p>
        </div>
        <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 max-w-2xl mx-auto shadow-xl border-0">
          <div className="grid gap-2 px-6 pb-4">
            <div className="font-semibold text-xl">Quick Inquiry Form</div>
            <div className="text-muted-foreground text-sm">Fill in your details and get the best quote within 24 hours</div>
          </div>
          <div className="px-6">
            {loadError && <p className="text-sm text-red-600 mb-4">{loadError}</p>}
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              {/* ---------- 1. Trip selection */}
              <Field id="package" label="Tour Package" error={errors.package_code}>
                <select id="package" className={selectCls} value={packageCode} onChange={e => setPackageCode(e.target.value)}>
                  <option value="">Custom trip (choose routes below)</option>
                  {packages.map(p => <option key={p.code} value={p.code}>{p.name} — {p.nights}N/{p.days}D</option>)}
                </select>
              </Field>

              {packageDetail && <details className="rounded-md border p-3 text-sm">
                <summary className="cursor-pointer font-medium">{packageDetail.tagline} · {packageDetail.start_point} → {packageDetail.end_point} · Day-wise itinerary</summary>
                <ol className="mt-3 space-y-2">
                  {packageDetail.itinerary.map(d => <li key={d.day}><strong>Day {d.day}: {d.title}</strong>
                    <span className="text-muted-foreground"> — {d.activities.join(" ")}{d.overnight_at && ` Overnight: ${d.overnight_at}.`}</span></li>)}
                </ol>
                {packageDetail.notes.map(n => <p key={n} className="mt-2 text-muted-foreground">Note: {n}</p>)}
              </details>}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <Field id="vehicle" label="Vehicle" error={errors.vehicle_type}>
                  <select id="vehicle" className={selectCls} value={vehicleType} onChange={e => setVehicleType(e.target.value)}>
                    {vehicles.map(v => <option key={v.code} value={v.code}>{v.name} ({v.seats} seats)</option>)}
                  </select>
                </Field>
                <Field id="adults" label="Adults" error={errors.adults}>
                  <input id="adults" type="number" min="1" max="50" className={inputCls} value={adults} onChange={e => setAdults(e.target.value)} />
                </Field>
                <Field id="children" label="Children" error={errors.children}>
                  <input id="children" type="number" min="0" max="50" className={inputCls} value={children} onChange={e => setChildren(e.target.value)} />
                </Field>
              </div>

              <div className="lv-routebox">
                <p className="text-sm font-medium">{packageCode ? "Add extra trips (optional)" : "Choose your routes"} <span className="text-muted-foreground">— pick a region</span></p>
                <div className="lv-regions">
                  {categories.map(c => <button key={c.code} type="button" aria-pressed={category === c.code}
                    className={"lv-region" + (category === c.code ? " on" : "")} onClick={() => setCategory(category === c.code ? "" : c.code)}>
                    <img src={REGION_IMAGES[c.code] || "/images/hero-ladakh.jpg"} alt="" loading="lazy" />
                    <span>{c.name}<small>{c.route_count} routes</small></span>
                  </button>)}
                </div>
                {category && <select aria-label="Route" className={selectCls} value={routeCode} onChange={e => setRouteCode(e.target.value)}>
                  <option value="">Select a route in {categories.find(c => c.code === category)?.name}…</option>
                  {categoryRoutes.map(r => <option key={r.code} value={r.code}>{r.name}{r.duration_days > 1 ? ` (${r.duration_days} days)` : ""}</option>)}
                </select>}
                {routeDetail && <div className="lv-routecard">
                  <div><b>{routeDetail.name}</b>
                    <p className="text-muted-foreground text-sm">{routeDetail.category_name} · {routeDetail.duration_days} day(s)
                      {routeDetail.packages.length > 0 && <> · Part of: {routeDetail.packages.map(p => p.name).join(", ")}</>}</p></div>
                  {routeRate ? <div className="lv-triptoggle">
                    {routeRate.drop && <button type="button" className={tripType === "drop" ? "on" : ""} onClick={() => setTripType("drop")}>One way<b>{formatINR(routeRate.drop)}</b></button>}
                    {routeRate.return && <button type="button" className={tripType === "return" ? "on" : ""} onClick={() => setTripType("return")}>Return<b>{formatINR(routeRate.return)}</b></button>}
                    <button type="button" className="lv-btn" onClick={addRoute}>+ Add</button>
                  </div> : <p className="text-muted-foreground text-sm">Not available with {selectedVehicle?.name}. Try another vehicle.</p>}
                </div>}
                {extraRoutes.length > 0 && <div className="lv-selected">
                  {extraRoutes.map((r, i) => <span key={i} className="lv-pill">{r.name} · {r.trip_type === "drop" ? "one way" : "return"}
                    <button type="button" aria-label={"Remove " + r.name} onClick={() => setExtraRoutes(list => list.filter((_, j) => j !== i))}>×</button></span>)}
                </div>}
              </div>

              {/* ---------- 2. Live price */}
              {quote && <div key={quote.estimated_total} className="lv-pricebox rounded-md bg-secondary p-4 text-sm space-y-1" aria-live="polite">
                {quote.price_available ? <>
                  <p className="text-lg font-semibold">Estimated vehicle cost: {formatINR(quote.estimated_total)}</p>
                  <p className="text-muted-foreground">{quote.vehicles_count} × {quote.vehicle_type.name} for {quote.travellers} travellers · approx. {formatINR(quote.per_person)} per person</p>
                </> : <p className="font-semibold">Price on request</p>}
                {quote.notes.map(n => <p key={n} className="text-xs text-muted-foreground">{n}</p>)}
              </div>}

              {/* ---------- 3. Customer details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field id="name" label="Full Name" error={errors.full_name}><input id="name" name="name" required className={inputCls} placeholder="Enter your name" /></Field>
                <Field id="phone" label="Phone Number" error={errors.phone}><input id="phone" name="phone" type="tel" required className={inputCls} placeholder="+91 98765 43210" /></Field>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field id="email" label="Email (optional)" error={errors.email}><input id="email" name="email" type="email" className={inputCls} placeholder="you@example.com" /></Field>
                <Field id="travel-date" label="Travel Date" error={errors.travel_date}><input id="travel-date" name="travel-date" type="date" min={today} required className={inputCls} /></Field>
              </div>
              <Field id="hotel" label="Hotel Preference" error={errors.hotel_preference}>
                <select id="hotel" name="hotel" className={selectCls} defaultValue="">
                  <option value="">No preference</option><option>Budget</option><option>3 Star</option><option>4 Star</option><option>Homestay</option><option>Camps</option><option>Not needed</option>
                </select>
              </Field>
              <Field id="message" label="Anything else?" error={errors.message}>
                <textarea id="message" name="message" rows="3" className={inputCls + " h-auto"} placeholder="Pickup time, special requests…" />
              </Field>
              {/* honeypot: hidden from people, bots fill it */}
              <input type="text" name="website" tabIndex="-1" autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />

              {errors._form && <p className="text-sm text-red-600" role="alert">{errors._form}</p>}
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 h-10 rounded-md px-6 w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 text-lg font-semibold" type="submit" disabled={submitting}>
                {submitting ? <><span className="animate-spin" aria-hidden="true">◌</span> Submitting...</> : <><SendIcon className="mr-2 h-5 w-5" />Get Best Quote</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
