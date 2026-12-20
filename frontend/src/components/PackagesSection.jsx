// Tour packages loaded from the backend (managed in the admin panel → Packages).
// Interactive: duration / start filters, price per vehicle toggle, photo slider, itinerary popup.
import { useEffect, useMemo, useState } from "react";
import { api, formatINR, selectPackageInForm } from "../api";

const FALLBACK = "/images/hero-ladakh.jpg";
const DURATIONS = [["all", "All trips"], ["short", "Up to 5 days"], ["week", "6 – 8 days"], ["long", "9+ days"]];
const inDuration = (p, d) => d === "all" || (d === "short" ? p.days <= 5 : d === "week" ? p.days >= 6 && p.days <= 8 : p.days >= 9);
const priceFor = (p, vehicle) => p.prices.find(x => x.vehicle_type === vehicle)?.per_vehicle_price;

function Slider({ images, alt }) {
  const list = images.length ? images : [FALLBACK];
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {                       // auto-advance while the mouse is over the card
    if (!hover || list.length < 2) return;
    const t = setInterval(() => setI(x => (x + 1) % list.length), 1600);
    return () => clearInterval(t);
  }, [hover, list.length]);
  const go = (e, d) => { e.stopPropagation(); setI(x => (x + d + list.length) % list.length); };
  return (
    <div className="lv-slider" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {list.map((src, j) => <img key={src + j} src={src} alt={alt} loading="lazy" className={j === i ? "on" : ""}
        onError={e => { e.currentTarget.src = FALLBACK; }} />)}
      {list.length > 1 && <>
        <button type="button" className="lv-arrow l" onClick={e => go(e, -1)} aria-label="Previous photo">‹</button>
        <button type="button" className="lv-arrow r" onClick={e => go(e, 1)} aria-label="Next photo">›</button>
        <div className="lv-dots">{list.map((_, j) => <span key={j} className={j === i ? "on" : ""} />)}</div>
      </>}
    </div>
  );
}

function ItineraryModal({ code, vehicle, vehicles, onClose, onEnquire, onVehicle }) {
  const [p, setP] = useState(null);
  useEffect(() => { api.package(code).then(setP); }, [code]);
  useEffect(() => {
    const esc = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="lv-modal-bg" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lv-modal" onClick={e => e.stopPropagation()}>
        <button type="button" className="lv-close" onClick={onClose} aria-label="Close">×</button>
        {!p ? <p className="lv-muted" style={{ padding: "3rem", textAlign: "center" }}>Loading itinerary…</p> : <>
          <Slider images={p.images} alt={p.name} />
          <div className="lv-modal-body">
            <span className="lv-badge">{p.nights} Nights / {p.days} Days · {p.start_point} → {p.end_point}</span>
            <h3 className="lv-modal-title">{p.name}</h3>
            <p className="lv-muted">{p.tagline}</p>
            <div className="lv-tags" style={{ margin: ".75rem 0" }}>{p.highlights.map(h => <span key={h}>{h}</span>)}</div>

            <h4>Day-wise itinerary</h4>
            <ol className="lv-timeline">
              {p.itinerary.map(d => <li key={d.day}>
                <span className="lv-daynum">Day {d.day}</span>
                <div><b>{d.title}</b>
                  <ul>{d.activities.map(a => <li key={a}>{a}</li>)}</ul>
                  {d.overnight_at && <span className="lv-muted">🌙 Overnight: {d.overnight_at}</span>}
                </div>
              </li>)}
            </ol>
            {p.notes.map(n => <p key={n} className="lv-note">ℹ️ {n}</p>)}

            <h4>Choose your vehicle</h4>
            <div className="lv-pricegrid" role="radiogroup" aria-label="Vehicle">
              {vehicles.map(v => { const price = priceFor(p, v.code); const on = v.code === vehicle; return (
                <button type="button" role="radio" aria-checked={on} key={v.code} className={"lv-pricecell" + (on ? " on" : "")} onClick={() => onVehicle(v.code)}>
                  {on && <span className="lv-check">✓</span>}
                  <span>{v.name}</span><small>{v.seats} seats</small>
                  <b>{price != null ? formatINR(price) : "On request"}</b>
                </button>); })}
            </div>
            <p className="lv-muted" style={{ fontSize: ".8rem" }}>Price is per vehicle for the whole trip. Hotels, permits and entry fees are quoted separately.</p>
            <button type="button" className="lv-btn" style={{ width: "100%", marginTop: "1rem" }} onClick={() => onEnquire(p.code)}>
              Enquire with {vehicles.find(v => v.code === vehicle)?.name}{priceFor(p, vehicle) != null ? ` · ${formatINR(priceFor(p, vehicle))}` : ""}</button>
          </div>
        </>}
      </div>
    </div>
  );
}

export default function PackagesSection() {
  const [packages, setPackages] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [error, setError] = useState("");
  const [duration, setDuration] = useState("all");
  const [start, setStart] = useState("all");
  const [vehicle, setVehicle] = useState("innova");
  const [open, setOpen] = useState(null);

  useEffect(() => {
    Promise.all([api.packages(), api.vehicleTypes()])
      .then(([p, v]) => { setPackages(p); setVehicles(v); })
      .catch(() => setError("Packages could not be loaded right now."));
  }, []);

  const starts = useMemo(() => [...new Set((packages || []).map(p => p.start_point))], [packages]);
  const shown = (packages || []).filter(p => inDuration(p, duration) && (start === "all" || p.start_point === start));
  const enquire = code => { setOpen(null); selectPackageInForm(code, vehicle); };

  return (
    <section id="packages" className="lv-packages">
      <div className="lv-wrap">
        <div className="lv-head">
          <span className="lv-kicker">Curated with Gonay Travels</span>
          <h2>Ladakh Tour Packages</h2>
          <p>Pick a trip, compare vehicle prices and see the day-wise plan. Prices are the vehicle cost for the whole trip.</p>
        </div>

        {packages && <div className="lv-filters">
          <div className="lv-chips">{DURATIONS.map(([k, label]) =>
            <button key={k} type="button" className={"lv-chip" + (duration === k ? " on" : "")} onClick={() => setDuration(k)}>{label}</button>)}
            {starts.length > 1 && <>
              <span className="lv-sep" />
              {["all", ...starts].map(s => <button key={s} type="button" className={"lv-chip" + (start === s ? " on" : "")} onClick={() => setStart(s)}>
                {s === "all" ? "Any start" : `From ${s}`}</button>)}
            </>}
          </div>
          <label className="lv-vehicle">Show price for
            <select value={vehicle} onChange={e => setVehicle(e.target.value)}>
              {vehicles.map(v => <option key={v.code} value={v.code}>{v.name} ({v.seats} seats)</option>)}
            </select>
          </label>
        </div>}

        {error && <p className="lv-muted lv-center">{error}</p>}
        {!packages && !error && <div className="lv-grid">{[1, 2, 3].map(i => <div key={i} className="lv-card lv-skeleton" />)}</div>}
        {packages && shown.length === 0 && <p className="lv-muted lv-center">No packages match these filters.</p>}

        <div className="lv-grid">
          {shown.map(p => { const price = priceFor(p, vehicle); return (
            <article key={p.code} className="lv-card" onClick={() => setOpen(p.code)}>
              <div className="lv-media">
                <Slider images={p.images || []} alt={p.name} />
                <span className="lv-badge lv-float">{p.nights}N / {p.days}D</span>
              </div>
              <div className="lv-card-body">
                <h3>{p.name}</h3>
                <p className="lv-muted">{p.tagline} · 📍 {p.start_point} → {p.end_point}</p>
                <div className="lv-tags">{p.highlights.slice(0, 5).map(h => <span key={h}>{h}</span>)}
                  {p.highlights.length > 5 && <span>+{p.highlights.length - 5} more</span>}</div>
                <div className="lv-price">
                  <div>
                    <div className="lv-muted">{vehicles.find(v => v.code === vehicle)?.name || "Vehicle"}</div>
                    <strong>{price != null ? formatINR(price) : "On request"}</strong>
                  </div>
                  <div className="lv-actions">
                    <button type="button" className="lv-btn ghost" onClick={e => { e.stopPropagation(); setOpen(p.code); }}>Itinerary</button>
                    <button type="button" className="lv-btn" onClick={e => { e.stopPropagation(); enquire(p.code); }}>Enquire</button>
                  </div>
                </div>
              </div>
            </article>); })}
        </div>
      </div>
      {open && <ItineraryModal code={open} vehicle={vehicle} vehicles={vehicles} onClose={() => setOpen(null)} onEnquire={enquire} onVehicle={setVehicle} />}
    </section>
  );
}
