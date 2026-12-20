// Dynamic inquiry form connected to the backend.
// Left: 3 steps (trip → travellers & vehicle → contact). Right: sticky live summary with the price.
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bus, CalendarDays, Car, Check, CheckCircle2, ChevronDown, Copy, Hotel, Mail, MapPin, MessageSquare,
  Minus, Phone, Plus, Route, ShieldCheck, Trash2, User, Users } from "lucide-react";
import { api, formatINR } from "../api";

const today = new Date().toISOString().slice(0, 10);
const HOTELS = ["No preference", "Budget", "3 Star", "4 Star", "Homestay", "Camps", "Not needed"];

function Field({ label, error, icon: Icon, children, htmlFor }) {
  return <div className={"lv-field" + (error ? " invalid" : "")}>
    <label htmlFor={htmlFor}>{label}</label>
    <div className="lv-input">{Icon && <Icon size={16} />}{children}</div>
    {error && <p className="lv-err">{error}</p>}
  </div>;
}

function Stepper({ label, value, min, max, onChange, error }) {
  return <div className={"lv-field" + (error ? " invalid" : "")}>
    <label>{label}</label>
    <div className="lv-stepper">
      <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus size={16} /></button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={16} /></button>
    </div>
    {error && <p className="lv-err">{error}</p>}
  </div>;
}

export default function InquiryForm() {
  // data from the backend
  const [packages, setPackages] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryRoutes, setCategoryRoutes] = useState([]);
  const [packageDetail, setPackageDetail] = useState(null);
  const [routeDetail, setRouteDetail] = useState(null);
  const [quote, setQuote] = useState(null);
  const [loadError, setLoadError] = useState("");
  // selection
  const [packageCode, setPackageCode] = useState("");
  const [vehicleType, setVehicleType] = useState("innova");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [category, setCategory] = useState("");
  const [routeCode, setRouteCode] = useState("");
  const [tripType, setTripType] = useState("return");
  const [extraRoutes, setExtraRoutes] = useState([]);
  const [showPlan, setShowPlan] = useState(false);
  // contact
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: "", hotel: "No preference", message: "", website: "" });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});
  const quoteTimer = useRef(null);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    Promise.all([api.packages(), api.vehicleTypes(), api.routeCategories()])
      .then(([p, v, c]) => { setPackages(p); setVehicles(v); setCategories(c.filter(x => x.code !== "add-ons" && x.route_count > 0)); })
      .catch(() => setLoadError("Could not load trip options. Please refresh the page or contact us on WhatsApp."));
  }, []);

  // "Enquire" on a package card preselects package + vehicle here
  useEffect(() => {
    const onSelect = e => { setPackageCode(e.detail.code); if (e.detail.vehicle) setVehicleType(e.detail.vehicle); };
    window.addEventListener("lv:select-package", onSelect);
    return () => window.removeEventListener("lv:select-package", onSelect);
  }, []);

  useEffect(() => { setPackageDetail(null); setShowPlan(false); if (packageCode) api.package(packageCode).then(setPackageDetail).catch(() => {}); }, [packageCode]);
  useEffect(() => { setCategoryRoutes([]); setRouteCode(""); if (category) api.routes({ category }).then(setCategoryRoutes).catch(() => {}); }, [category]);
  useEffect(() => {
    setRouteDetail(null);
    if (routeCode) api.route(routeCode).then(r => { setRouteDetail(r); setTripType((r.rates[vehicleType] || {}).return ? "return" : "drop"); }).catch(() => {});
  }, [routeCode]); // eslint-disable-line react-hooks/exhaustive-deps

  // live price
  useEffect(() => {
    clearTimeout(quoteTimer.current);
    if (!packageCode && extraRoutes.length === 0) { setQuote(null); return; }
    quoteTimer.current = setTimeout(() => {
      api.quote({ vehicle_type: vehicleType, package_code: packageCode || null, adults, children,
        routes: extraRoutes.map(({ route_code, trip_type }) => ({ route_code, trip_type })) })
        .then(setQuote).catch(() => setQuote(null));
    }, 200);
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
    setSubmitting(true); setErrors({});
    try {
      const res = await api.createInquiry({
        full_name: form.name, phone: form.phone, email: form.email || null, travel_date: form.date, adults, children,
        package_code: packageCode || null, vehicle_type: vehicleType,
        routes: extraRoutes.map(({ route_code, trip_type }) => ({ route_code, trip_type })),
        hotel_preference: form.hotel === "No preference" ? null : form.hotel, message: form.message || null,
        source_page: window.location.pathname, website: form.website,
      });
      setResult({ ...res, packageName: packageDetail?.name, vehicleName: vehicles.find(v => v.code === vehicleType)?.name });
      document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      setErrors({ ...err.fields, _form: err.message });
      requestAnimationFrame(() => document.querySelector(".lv-field.invalid")?.scrollIntoView({ behavior: "smooth", block: "center" }));
    } finally { setSubmitting(false); }
  }

  function reset() {
    setResult(null); setPackageCode(""); setExtraRoutes([]); setQuote(null); setErrors({});
    setForm({ name: "", phone: "", email: "", date: "", hotel: "No preference", message: "", website: "" });
  }

  const selectedVehicle = vehicles.find(v => v.code === vehicleType);
  const routeRate = routeDetail?.rates[vehicleType];
  const pkgPrice = code => packageDetail?.prices.find(x => x.vehicle_type === code)?.per_vehicle_price;

  if (result) return <section id="inquiry" className="lv-inquiry">
    <div className="lv-wrap"><div className="lv-success" role="status">
      <span className="lv-success-icon"><CheckCircle2 size={40} /></span>
      <h3>Inquiry sent successfully</h3>
      <p>{result.message}</p>
      <div className="lv-ref"><span>Reference</span><b>{result.reference}</b>
        <button type="button" onClick={() => navigator.clipboard?.writeText(result.reference)} aria-label="Copy reference"><Copy size={15} /></button></div>
      <dl className="lv-success-grid">
        <div><dt>Trip</dt><dd>{result.packageName || "Custom trip"}</dd></div>
        <div><dt>Vehicle</dt><dd>{result.vehicleName}</dd></div>
        <div><dt>Estimated vehicle cost</dt><dd>{result.estimated_total != null ? formatINR(result.estimated_total) : "On request"}</dd></div>
      </dl>
      <button type="button" className="lv-btn ghost" onClick={reset}>Plan another trip</button>
    </div></div>
  </section>;

  return (
    <section id="inquiry" className="lv-inquiry">
      <div className="lv-wrap">
        <div className="lv-head">
          <span className="lv-kicker">Free quote in 24 hours</span>
          <h2>Plan Your Ladakh Trip</h2>
          <p>Choose a package or build your own route. The estimated price updates as you go.</p>
        </div>
        {loadError && <p className="lv-alert">{loadError}</p>}

        <form className="lv-inq-grid" onSubmit={handleSubmit} noValidate>
          <div className="lv-steps">
            {/* ---------------- step 1 */}
            <div className="lv-step">
              <div className="lv-step-head"><span>1</span><div><h3>Choose your trip</h3><p>Pick a ready package, add extra routes, or build a custom trip.</p></div></div>
              <Field label="Tour package" icon={Route} htmlFor="package" error={errors.package_code}>
                <select id="package" value={packageCode} onChange={e => setPackageCode(e.target.value)}>
                  <option value="">Custom trip — I'll choose routes</option>
                  {packages.map(p => <option key={p.code} value={p.code}>{p.name} ({p.nights}N/{p.days}D)</option>)}
                </select>
              </Field>
              {packageDetail && <div className="lv-pkgpreview">
                <img src={packageDetail.images?.[0] || "/images/hero-ladakh.jpg"} alt="" />
                <div>
                  <b>{packageDetail.name}</b>
                  <div className="lv-meta"><span><CalendarDays size={13} />{packageDetail.nights}N / {packageDetail.days}D</span><span><MapPin size={13} />{packageDetail.start_point} → {packageDetail.end_point}</span></div>
                  <button type="button" className="lv-link" onClick={() => setShowPlan(s => !s)} aria-expanded={showPlan}>
                    {showPlan ? "Hide" : "View"} day-wise plan <ChevronDown size={14} className={showPlan ? "rot" : ""} /></button>
                </div>
              </div>}
              {packageDetail && showPlan && <ol className="lv-miniplan">{packageDetail.itinerary.map(d =>
                <li key={d.day}><span>D{d.day}</span><div><b>{d.title}</b><p>{d.activities.join(" ")}</p></div></li>)}</ol>}

              <div className="lv-subhead">{packageCode ? "Add extra trips (optional)" : "Build your route"}</div>
              <div className="lv-chips" role="tablist" aria-label="Region">
                {categories.map(c => <button key={c.code} type="button" role="tab" aria-selected={category === c.code}
                  className={category === c.code ? "on" : ""} onClick={() => setCategory(category === c.code ? "" : c.code)}>
                  <MapPin size={13} />{c.name}<small>{c.route_count}</small></button>)}
              </div>
              {category && <Field label="Route" icon={Route} htmlFor="route">
                <select id="route" aria-label="Route" value={routeCode} onChange={e => setRouteCode(e.target.value)}>
                  <option value="">Select a route in {categories.find(c => c.code === category)?.name}</option>
                  {categoryRoutes.map(r => <option key={r.code} value={r.code}>{r.name}{r.duration_days > 1 ? ` · ${r.duration_days} days` : ""}</option>)}
                </select>
              </Field>}
              {routeDetail && <div className="lv-routecard">
                <div className="lv-routecard-top"><b>{routeDetail.name}</b>
                  <span>{routeDetail.category_name} · {routeDetail.duration_days} day{routeDetail.duration_days > 1 ? "s" : ""}</span>
                  {routeDetail.packages.length > 0 && <span>Also part of: {routeDetail.packages.map(p => p.name).join(", ")}</span>}</div>
                {routeRate ? <div className="lv-trip">
                  {routeRate.drop && <button type="button" className={tripType === "drop" ? "on" : ""} onClick={() => setTripType("drop")}><small>One way</small><b>{formatINR(routeRate.drop)}</b></button>}
                  {routeRate.return && <button type="button" className={tripType === "return" ? "on" : ""} onClick={() => setTripType("return")}><small>Return</small><b>{formatINR(routeRate.return)}</b></button>}
                  <button type="button" className="lv-btn" onClick={addRoute}><Plus size={16} />Add to trip</button>
                </div> : <p className="lv-fine">Not available with {selectedVehicle?.name}. Choose another vehicle below.</p>}
              </div>}
            </div>

            {/* ---------------- step 2 */}
            <div className="lv-step">
              <div className="lv-step-head"><span>2</span><div><h3>Travellers & vehicle</h3><p>We suggest how many vehicles you need based on seats.</p></div></div>
              <div className="lv-two">
                <Stepper label="Adults" value={adults} min={1} max={50} onChange={setAdults} error={errors.adults} />
                <Stepper label="Children" value={children} min={0} max={50} onChange={setChildren} error={errors.children} />
              </div>
              <div className="lv-vehicles in-form" role="radiogroup" aria-label="Vehicle">
                {vehicles.map(v => { const on = v.code === vehicleType; const price = pkgPrice(v.code); const Icon = v.seats > 8 ? Bus : Car; return (
                  <button type="button" role="radio" aria-checked={on} key={v.code} className={"lv-vcard" + (on ? " on" : "")} onClick={() => setVehicleType(v.code)}>
                    <span className="lv-vcheck">{on && <Check size={12} strokeWidth={3} />}</span>
                    <Icon size={22} className="lv-vicon" />
                    <span className="lv-vname">{v.name}</span>
                    <span className="lv-vseats"><Users size={12} />{v.seats} seats</span>
                    {packageDetail && <b>{price != null ? formatINR(price) : "On request"}</b>}
                  </button>); })}
              </div>
              {errors.vehicle_type && <p className="lv-err">{errors.vehicle_type}</p>}
            </div>

            {/* ---------------- step 3 */}
            <div className="lv-step">
              <div className="lv-step-head"><span>3</span><div><h3>Your details</h3><p>Our travel expert will call you within 24 hours.</p></div></div>
              <div className="lv-two">
                <Field label="Full name" icon={User} htmlFor="name" error={errors.full_name}><input id="name" value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name" /></Field>
                <Field label="Phone number" icon={Phone} htmlFor="phone" error={errors.phone}><input id="phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" autoComplete="tel" /></Field>
                <Field label="Email (optional)" icon={Mail} htmlFor="email" error={errors.email}><input id="email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" /></Field>
                <Field label="Travel date" icon={CalendarDays} htmlFor="travel-date" error={errors.travel_date}><input id="travel-date" type="date" min={today} value={form.date} onChange={set("date")} /></Field>
              </div>
              <Field label="Hotel preference" icon={Hotel} htmlFor="hotel" error={errors.hotel_preference}>
                <select id="hotel" value={form.hotel} onChange={set("hotel")}>{HOTELS.map(h => <option key={h}>{h}</option>)}</select>
              </Field>
              <Field label="Anything else?" icon={MessageSquare} htmlFor="message" error={errors.message}>
                <textarea id="message" rows="3" value={form.message} onChange={set("message")} placeholder="Pickup time, special requests…" />
              </Field>
              <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex="-1" autoComplete="off" className="lv-hp" aria-hidden="true" />
            </div>
          </div>

          {/* ---------------- summary */}
          <aside className="lv-summary" aria-live="polite">
            <h3>Trip summary</h3>
            <dl>
              <div><dt><Route size={15} />Package</dt><dd>{packageDetail?.name || "Custom trip"}</dd></div>
              <div><dt><Car size={15} />Vehicle</dt><dd>{selectedVehicle?.name}{quote ? ` × ${quote.vehicles_count}` : ""}</dd></div>
              <div><dt><Users size={15} />Travellers</dt><dd>{adults} adult{adults > 1 ? "s" : ""}{children ? `, ${children} child${children > 1 ? "ren" : ""}` : ""}</dd></div>
            </dl>
            {extraRoutes.length > 0 && <div className="lv-extras"><small>Extra routes</small>
              {extraRoutes.map((r, i) => <div key={i}><span>{r.name}<em>{r.trip_type === "drop" ? "one way" : "return"}</em></span>
                <button type="button" aria-label={"Remove " + r.name} onClick={() => setExtraRoutes(l => l.filter((_, j) => j !== i))}><Trash2 size={14} /></button></div>)}
            </div>}
            <div className="lv-total" key={quote?.estimated_total}>
              {!quote && <p className="lv-fine">Choose a package or add a route to see the estimated price.</p>}
              {quote && (quote.price_available ? <>
                <small>Estimated vehicle cost</small>
                <strong>{formatINR(quote.estimated_total)}</strong>
                <span>≈ {formatINR(quote.per_person)} per person · {quote.vehicles_count} vehicle{quote.vehicles_count > 1 ? "s" : ""}</span>
              </> : <><small>Estimated vehicle cost</small><strong>On request</strong><span>{quote.notes[0]}</span></>)}
            </div>
            {errors._form && <p className="lv-alert" role="alert">{errors._form}</p>}
            <button type="submit" className="lv-btn lv-submit" disabled={submitting}>
              {submitting ? <><span className="lv-spinner light" />Sending…</> : <>Get my free quote <ArrowRight size={17} /></>}</button>
            <p className="lv-trust"><ShieldCheck size={15} />No payment needed. Hotels & permits quoted separately.</p>
          </aside>
        </form>
      </div>
    </section>
  );
}
