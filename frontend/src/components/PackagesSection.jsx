// Tour packages loaded from the backend (managed in Admin → Packages).
// Filters, price per vehicle, photo slider and an itinerary dialog.
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Car, Check, ChevronLeft, ChevronRight, Clock, Info, MapPin, Moon, Route, Users, X } from "lucide-react";
import { api, formatINR, selectPackageInForm } from "../api";

const FALLBACK = "/images/hero-ladakh.jpg";
const DURATIONS = [["all", "All durations"], ["short", "Up to 5 days"], ["week", "6–8 days"], ["long", "9+ days"]];
const inDuration = (p, d) => d === "all" || (d === "short" ? p.days <= 5 : d === "week" ? p.days >= 6 && p.days <= 8 : p.days >= 9);
const priceFor = (p, vehicle) => p.prices.find(x => x.vehicle_type === vehicle)?.per_vehicle_price;

export function Slider({ images, alt, className = "" }) {
  const list = images?.length ? images : [FALLBACK];
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!hover || list.length < 2) return;
    const t = setInterval(() => setI(x => (x + 1) % list.length), 1800);
    return () => clearInterval(t);
  }, [hover, list.length]);
  const go = (e, d) => { e.stopPropagation(); setI(x => (x + d + list.length) % list.length); };
  return (
    <div className={"lv-slider " + className} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {list.map((src, j) => <img key={src + j} src={src} alt={j === i ? alt : ""} loading="lazy" className={j === i ? "on" : ""}
        onError={e => { e.currentTarget.src = FALLBACK; }} />)}
      {list.length > 1 && <>
        <button type="button" className="lv-arrow l" onClick={e => go(e, -1)} aria-label="Previous photo"><ChevronLeft size={18} /></button>
        <button type="button" className="lv-arrow r" onClick={e => go(e, 1)} aria-label="Next photo"><ChevronRight size={18} /></button>
        <div className="lv-dots">{list.map((_, j) => <span key={j} className={j === i ? "on" : ""} />)}</div>
      </>}
    </div>
  );
}

function ItineraryDialog({ code, vehicle, vehicles, onClose, onEnquire, onVehicle }) {
  const [p, setP] = useState(null);
  useEffect(() => { api.package(code).then(setP); }, [code]);
  useEffect(() => {
    const esc = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [onClose]);
  const selected = vehicles.find(v => v.code === vehicle);
  return (
    <div className="lv-modal-bg" onClick={onClose} role="dialog" aria-modal="true" aria-label="Package itinerary">
      <div className="lv-modal" onClick={e => e.stopPropagation()}>
        <button type="button" className="lv-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        {!p ? <div className="lv-modal-loading"><span className="lv-spinner" /> Loading itinerary…</div> : <>
          <div className="lv-modal-hero">
            <Slider images={p.images} alt={p.name} />
            <div className="lv-modal-hero-text">
              <div className="lv-meta light"><span><Clock size={14} />{p.nights} nights · {p.days} days</span><span><MapPin size={14} />{p.start_point} → {p.end_point}</span></div>
              <h3>{p.name}</h3>
              <p>{p.tagline}</p>
            </div>
          </div>
          <div className="lv-modal-body">
            <div className="lv-highlights">{p.highlights.map(h => <span key={h}><Check size={13} />{h}</span>)}</div>

            <h4 className="lv-h4"><Route size={18} />Day-wise itinerary</h4>
            <ol className="lv-timeline">
              {p.itinerary.map(d => <li key={d.day}>
                <span className="lv-daynum">Day {d.day}</span>
                <b>{d.title}</b>
                <ul>{d.activities.map(a => <li key={a}>{a}</li>)}</ul>
                {d.overnight_at && <span className="lv-overnight"><Moon size={13} />Overnight in {d.overnight_at}</span>}
              </li>)}
            </ol>
            {p.notes.map(n => <p key={n} className="lv-note"><Info size={16} />{n}</p>)}

            <h4 className="lv-h4"><Car size={18} />Choose your vehicle</h4>
            <div className="lv-vehicles" role="radiogroup" aria-label="Vehicle">
              {vehicles.map(v => { const price = priceFor(p, v.code); const on = v.code === vehicle; return (
                <button type="button" role="radio" aria-checked={on} key={v.code} className={"lv-vcard" + (on ? " on" : "")} onClick={() => onVehicle(v.code)}>
                  <span className="lv-vcheck">{on && <Check size={12} strokeWidth={3} />}</span>
                  <span className="lv-vname">{v.name}</span>
                  <span className="lv-vseats"><Users size={12} />{v.seats} seats</span>
                  <b>{price != null ? formatINR(price) : "On request"}</b>
                </button>); })}
            </div>
            <p className="lv-fine">Price is per vehicle for the whole trip. Hotels, permits and entry fees are quoted separately.</p>
          </div>
          <div className="lv-modal-foot">
            <div><small>{selected?.name}</small><b>{priceFor(p, vehicle) != null ? formatINR(priceFor(p, vehicle)) : "Price on request"}</b></div>
            <button type="button" className="lv-btn" onClick={() => onEnquire(p.code)}>Enquire now <ArrowRight size={16} /></button>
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
      .catch(() => setError("Packages could not be loaded right now. Please try again shortly."));
  }, []);

  const starts = useMemo(() => [...new Set((packages || []).map(p => p.start_point))], [packages]);
  const shown = (packages || []).filter(p => inDuration(p, duration) && (start === "all" || p.start_point === start));
  const enquire = code => { setOpen(null); selectPackageInForm(code, vehicle); };
  const vehicleName = vehicles.find(v => v.code === vehicle)?.name;

  return (
    <section id="packages" className="lv-packages">
      <div className="lv-wrap">
        <div className="lv-head">
          <span className="lv-kicker">Curated with Gonay Travels</span>
          <h2>Ladakh Tour Packages</h2>
          <p>Compare itineraries and vehicle prices, then send an inquiry in one click.</p>
        </div>

        {packages && <div className="lv-toolbar">
          <div className="lv-seg" role="tablist" aria-label="Duration">
            {DURATIONS.map(([k, label]) => <button key={k} type="button" role="tab" aria-selected={duration === k} className={duration === k ? "on" : ""} onClick={() => setDuration(k)}>{label}</button>)}
          </div>
          {starts.length > 1 && <div className="lv-seg" role="tablist" aria-label="Starting point">
            {["all", ...starts].map(s => <button key={s} type="button" role="tab" aria-selected={start === s} className={start === s ? "on" : ""} onClick={() => setStart(s)}>{s === "all" ? "Any start" : s}</button>)}
          </div>}
          <label className="lv-select"><Car size={16} />
            <select value={vehicle} onChange={e => setVehicle(e.target.value)} aria-label="Show prices for vehicle">
              {vehicles.map(v => <option key={v.code} value={v.code}>{v.name} · {v.seats} seats</option>)}
            </select>
          </label>
        </div>}

        {error && <p className="lv-empty">{error}</p>}
        {!packages && !error && <div className="lv-grid">{[1, 2, 3].map(i => <div key={i} className="lv-card lv-skeleton" />)}</div>}
        {packages && shown.length === 0 && <p className="lv-empty">No packages match these filters.</p>}

        <div className="lv-grid">
          {shown.map(p => { const price = priceFor(p, vehicle); return (
            <article key={p.code} className="lv-card" onClick={() => setOpen(p.code)} tabIndex={0} onKeyDown={e => e.key === "Enter" && setOpen(p.code)}>
              <div className="lv-media">
                <Slider images={p.images} alt={p.name} />
                <span className="lv-pill-dark"><Clock size={13} />{p.nights}N / {p.days}D</span>
              </div>
              <div className="lv-card-body">
                <div className="lv-meta"><span><MapPin size={14} />{p.start_point} → {p.end_point}</span></div>
                <h3>{p.name}</h3>
                <p className="lv-muted">{p.tagline}</p>
                <p className="lv-hl">{p.highlights.slice(0, 4).join(" · ")}{p.highlights.length > 4 && ` +${p.highlights.length - 4}`}</p>
                <div className="lv-card-foot">
                  <div className="lv-price"><small>{vehicleName}</small><strong>{price != null ? formatINR(price) : "On request"}</strong>{price != null && <small>per vehicle</small>}</div>
                  <div className="lv-actions">
                    <button type="button" className="lv-btn ghost" onClick={e => { e.stopPropagation(); setOpen(p.code); }}>Itinerary</button>
                    <button type="button" className="lv-btn" onClick={e => { e.stopPropagation(); enquire(p.code); }}>Enquire <ArrowRight size={15} /></button>
                  </div>
                </div>
              </div>
            </article>); })}
        </div>
      </div>
      {open && <ItineraryDialog code={open} vehicle={vehicle} vehicles={vehicles} onClose={() => setOpen(null)} onEnquire={enquire} onVehicle={setVehicle} />}
    </section>
  );
}
