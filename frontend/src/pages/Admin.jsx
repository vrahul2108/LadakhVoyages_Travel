// Admin panel: http://localhost:5173/admin
// Login with the ADMIN_API_KEY from backend/.env. Manage inquiries, packages, routes & prices, vehicles.
import { useEffect, useState } from "react";
import { adminApi, adminKey, api, formatINR } from "../api";

const VEHICLES = ["fortuner", "crysta", "innova", "xylo", "eeco", "tempo"];

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [info, setInfo] = useState(null);
  const [tab, setTab] = useState(() => location.hash.slice(1) || "dashboard");
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    document.title = "Admin | Ladakh Voyages";
    if (adminKey.get()) adminApi.check(adminKey.get()).then(i => { setInfo(i); setLoggedIn(true); }).catch(() => adminKey.clear());
  }, []);
  useEffect(() => { history.replaceState(null, "", "/admin#" + tab); }, [tab]);
  useEffect(() => {                               // badge with the number of new inquiries, refreshed every 30 s
    if (!loggedIn) return;
    const load = () => adminApi.stats().then(s => setNewCount(s.new)).catch(() => {});
    load(); const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, [loggedIn, tab]);

  if (!loggedIn) return <Login onDone={i => { setInfo(i); setLoggedIn(true); }} />;
  const tabs = [["dashboard", "📊", "Dashboard"], ["inquiries", "📩", "Inquiries"], ["packages", "🏔️", "Packages"], ["routes", "🛣️", "Routes & Prices"], ["vehicles", "🚙", "Vehicles"]];
  return (
    <div className="adm adm-layout">
      <aside className="adm-side">
        <div className="adm-brand"><span>⛰️</span><div><b>Ladakh Voyages</b><small>Admin panel</small></div></div>
        <nav>{tabs.map(([k, icon, label]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
          <span className="ico">{icon}</span>{label}{k === "inquiries" && newCount > 0 && <span className="adm-badge">{newCount}</span>}
        </button>)}</nav>
        <div className="adm-side-foot">
          <span><span className={"adm-dot " + (info?.email_enabled ? "ok" : "")} />Email {info?.email_enabled ? "connected" : "off"}</span>
          <a href="/" target="_blank" rel="noreferrer">↗ View website</a>
          <button onClick={() => { adminKey.clear(); setLoggedIn(false); }}>⎋ Logout</button>
        </div>
      </aside>
      <main className="adm-main">
        {tab === "dashboard" && <Dashboard go={setTab} />}
        {tab === "inquiries" && <Inquiries emailOn={!!info?.email_enabled} onChanged={() => adminApi.stats().then(s => setNewCount(s.new))} />}
        {tab === "packages" && <Packages />}
        {tab === "routes" && <Routes />}
        {tab === "vehicles" && <Vehicles />}
      </main>
      <Toasts />
    </div>
  );
}

// ---------------------------------------------------------------- toasts
export function toast(text, ok = true) { window.dispatchEvent(new CustomEvent("lv:toast", { detail: { text, ok } })); }
function Toasts() {
  const [list, setList] = useState([]);
  useEffect(() => {
    const on = e => { const id = Math.random(); setList(l => [...l, { id, ...e.detail }]); setTimeout(() => setList(l => l.filter(x => x.id !== id)), 3500); };
    window.addEventListener("lv:toast", on); return () => window.removeEventListener("lv:toast", on);
  }, []);
  return <div className="adm-toasts">{list.map(t => <div key={t.id} className={"adm-toast " + (t.ok ? "ok" : "err")}>{t.ok ? "✓" : "!"} {t.text}</div>)}</div>;
}

function Login({ onDone }) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr("");
    try { const i = await adminApi.check(key); adminKey.set(key); onDone(i); }
    catch (x) { setErr(x.status === 401 ? "Wrong password. Use ADMIN_API_KEY from backend/.env" : x.message); setBusy(false); }
  }
  return <div className="adm adm-login">
    <div className="adm-login-art" style={{ backgroundImage: "url(/images/pangong-lake.jpg)" }}>
      <div><h1>Ladakh Voyages</h1><p>Manage packages, routes, prices and customer inquiries in one place.</p></div>
    </div>
    <form className={"adm-login-form" + (err ? " shake" : "")} onSubmit={submit}>
      <div className="adm-brand dark"><span>⛰️</span><div><b>Admin panel</b><small>Sign in to continue</small></div></div>
      <label>Password
        <div className="adm-pass">
          <input type={show ? "text" : "password"} value={key} onChange={e => setKey(e.target.value)} autoFocus placeholder="Enter admin password" />
          <button type="button" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
        </div>
      </label>
      {err && <div className="msg err">{err}</div>}
      <button className="lv-btn adm-wide" disabled={busy || !key}>{busy ? "Signing in…" : "Login →"}</button>
      <a href="/" className="muted">← Back to website</a>
    </form>
  </div>;
}

function Msg({ msg }) {
  useEffect(() => { if (msg) toast(msg.text, !!msg.ok); }, [msg]);
  if (!msg || msg.ok) return null;
  return <div className="msg err">{msg.text}</div>;
}
const errText = x => x.message + (x.fields && Object.keys(x.fields).length ? " " + Object.entries(x.fields).map(([f, m]) => `${f}: ${m}`).join("; ") : "");
const ago = d => { const m = Math.round((Date.now() - new Date(d)) / 60000); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };
const waLink = phone => "https://wa.me/" + phone.replace(/[^0-9]/g, "").replace(/^(?=[6-9]\d{9}$)/, "91");

// ============================================================== dashboard
function Dashboard({ go }) {
  const [s, setS] = useState(null);
  useEffect(() => { adminApi.stats().then(setS); }, []);
  if (!s) return <div className="adm-grid4">{[1, 2, 3, 4].map(i => <div key={i} className="adm-card adm-skel" />)}</div>;
  const max = Math.max(1, ...s.daily.map(d => d.count));
  const cards = [["New inquiries", s.new, "📩", "blue", "inquiries"], ["Accepted", s.accepted, "✅", "green", "inquiries"],
    ["Last 7 days", s.last_7_days, "📈", "orange", "inquiries"], ["Accepted value", formatINR(s.accepted_value), "💰", "purple", "inquiries"]];
  return <>
    <div className="adm-head"><div><h1>Dashboard</h1><p className="muted">Overview of inquiries and catalogue</p></div></div>
    <div className="adm-grid4">{cards.map(([label, value, icon, color, to]) =>
      <button key={label} className={"adm-card adm-stat " + color} onClick={() => go(to)}><span className="ico">{icon}</span><div><small>{label}</small><b>{value}</b></div></button>)}
    </div>
    <div className="adm-grid2">
      <div className="adm-box">
        <h2>Inquiries — last 14 days</h2>
        <div className="adm-bars">{s.daily.map(d => <div key={d.day} className="adm-bar" title={`${d.day}: ${d.count}`}>
          <span style={{ height: `${(d.count / max) * 100}%` }}>{d.count > 0 && <em>{d.count}</em>}</span><small>{d.day.slice(8)}</small></div>)}</div>
      </div>
      <div className="adm-box">
        <h2>Popular packages</h2>
        {s.top_packages.length === 0 && <p className="muted">No inquiries yet.</p>}
        {s.top_packages.map(t => <div key={t.name} className="adm-meter"><span>{t.name}</span><b>{t.count}</b>
          <i style={{ width: `${(t.count / s.top_packages[0].count) * 100}%` }} /></div>)}
        <div className="adm-catalog">
          <button onClick={() => go("packages")}><b>{s.catalog.packages}</b>packages</button>
          <button onClick={() => go("routes")}><b>{s.catalog.routes}</b>routes</button>
          <button onClick={() => go("vehicles")}><b>{s.catalog.vehicles}</b>vehicles</button>
        </div>
      </div>
    </div>
    <div className="adm-box">
      <div className="adm-row" style={{ justifyContent: "space-between" }}><h2>Latest inquiries</h2><button className="lv-btn ghost sm" onClick={() => go("inquiries")}>View all →</button></div>
      {s.recent.length === 0 && <p className="muted">No inquiries yet. They appear here as soon as a customer submits the website form.</p>}
      {s.recent.map(r => <div key={r.reference} className="adm-recent" onClick={() => go("inquiries")}>
        <div className="adm-avatar">{r.full_name[0]}</div>
        <div><b>{r.full_name}</b><div className="muted">{r.package_name} · {ago(r.created_at)}</div></div>
        <b>{r.estimated_total != null ? formatINR(r.estimated_total) : "-"}</b><span className={"pill " + r.status}>{r.status}</span>
      </div>)}
      {!s.email_enabled && <p className="muted" style={{ marginTop: ".75rem" }}>💡 Email is off. Add SMTP settings in backend/.env to get every inquiry by email.</p>}
      {s.email_failed > 0 && <p className="msg err" style={{ marginTop: ".75rem" }}>{s.email_failed} email(s) failed. Open the inquiry to see the error.</p>}
    </div>
  </>;
}

// ============================================================== inquiries
const STATUS_TABS = [["new", "New"], ["accepted", "Accepted"], ["rejected", "Rejected"], ["", "All"]];

function Inquiries({ onChanged, emailOn }) {
  const [rows, setRows] = useState(null);
  const [status, setStatus] = useState("new");
  const [search, setSearch] = useState("");
  const [counts, setCounts] = useState({});
  const [open, setOpen] = useState(null);

  const load = () => adminApi.inquiries({ ...(status && { status }), ...(search && { search }) }).then(setRows).catch(x => toast(x.message, false));
  const loadCounts = () => adminApi.stats().then(s => setCounts({ new: s.new, accepted: s.accepted, rejected: s.rejected, "": s.total }));
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [status, search]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { loadCounts(); }, []);

  async function decide(r, newStatus, note) {
    try {
      await adminApi.updateInquiry(r.reference, { status: newStatus, admin_note: note || null, notify_customer: true });
      toast(`${r.reference} ${newStatus}${emailOn && r.email && newStatus !== "new" ? " · customer emailed" : ""}`);
      setOpen(null); load(); loadCounts(); onChanged();
    } catch (x) { toast(errText(x), false); }
  }

  return <>
    <div className="adm-head"><div><h1>Inquiries</h1><p className="muted">Click a row for full details. Accept / reject emails the customer.</p></div>
      <input className="adm-search" placeholder="🔍 Search name, phone or reference…" value={search} onChange={e => setSearch(e.target.value)} /></div>
    <div className="adm-tabs">{STATUS_TABS.map(([k, label]) => <button key={k} className={status === k ? "on" : ""} onClick={() => setStatus(k)}>
      {label}{counts[k] != null && <span>{counts[k]}</span>}</button>)}</div>
    <div className="adm-box" style={{ padding: 0 }}>
      {!rows && <p className="muted" style={{ padding: "1.5rem" }}>Loading…</p>}
      {rows && rows.length === 0 && <div className="adm-empty">📭<p>No {status || ""} inquiries{search && ` matching “${search}”`}.</p></div>}
      {rows && rows.length > 0 && <table><thead><tr><th>Customer</th><th>Trip</th><th>Travel date</th><th>Estimate</th><th>Status</th><th style={{ textAlign: "right" }}>Quick actions</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.reference} className={"click" + (open?.reference === r.reference ? " sel" : "")} onClick={() => setOpen(r)}>
          <td><div className="adm-who"><div className="adm-avatar">{r.full_name[0]}</div><div><b>{r.full_name}</b><div className="muted">{r.reference} · {ago(r.created_at)}</div></div></div></td>
          <td>{r.package_name || "Custom trip"}<div className="muted">{r.vehicle_name || "-"}{r.vehicles_count ? ` × ${r.vehicles_count}` : ""} · {r.adults + r.children} pax</div></td>
          <td>{new Date(r.travel_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
          <td><b>{r.estimated_total != null ? formatINR(r.estimated_total) : "-"}</b></td>
          <td><span className={"pill " + r.status}>{r.status}</span></td>
          <td style={{ textAlign: "right", whiteSpace: "nowrap" }} onClick={e => e.stopPropagation()}>
            <a className="adm-icon" href={"tel:" + r.phone} title="Call">📞</a>
            <a className="adm-icon" href={waLink(r.phone)} target="_blank" rel="noreferrer" title="WhatsApp">💬</a>
            {r.status === "new" && <><button className="adm-icon ok" title="Accept" onClick={() => decide(r, "accepted")}>✓</button>
              <button className="adm-icon no" title="Reject" onClick={() => decide(r, "rejected")}>✕</button></>}
          </td>
        </tr>)}</tbody></table>}
    </div>
    {open && <InquiryDrawer r={open} onClose={() => setOpen(null)} onDecide={decide} />}
  </>;
}

function InquiryDrawer({ r, onClose, onDecide }) {
  const [note, setNote] = useState(r.admin_note || "");
  useEffect(() => { const esc = e => e.key === "Escape" && onClose(); window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc); }, [onClose]);
  const field = (k, v) => v ? <div className="adm-kv"><small>{k}</small><span>{v}</span></div> : null;
  return <div className="adm-drawer-bg" onClick={onClose}>
    <aside className="adm-drawer" onClick={e => e.stopPropagation()}>
      <div className="adm-drawer-head">
        <div><small className="muted">{r.reference}</small><h2>{r.full_name}</h2><span className={"pill " + r.status}>{r.status}</span></div>
        <button className="adm-x" onClick={onClose}>×</button>
      </div>
      <div className="adm-contact">
        <a href={"tel:" + r.phone}>📞 {r.phone}</a>
        <a href={waLink(r.phone)} target="_blank" rel="noreferrer">💬 WhatsApp</a>
        {r.email && <a href={"mailto:" + r.email}>✉️ {r.email}</a>}
        <button onClick={() => { navigator.clipboard?.writeText(r.phone); toast("Phone copied"); }}>📋 Copy phone</button>
      </div>
      <div className="adm-kvs">
        {field("Package", r.package_name || "Custom trip")}
        {field("Travel date", new Date(r.travel_date).toDateString())}
        {field("Travellers", `${r.adults} adults, ${r.children} children`)}
        {field("Vehicle", r.vehicle_name && `${r.vehicle_name}${r.vehicles_count ? ` × ${r.vehicles_count}` : ""}`)}
        {field("Hotel", r.hotel_preference)}
        {field("Pickup", r.pickup_location)}
        {field("Received", new Date(r.created_at).toLocaleString("en-IN"))}
        {field("Email status", r.email_status + (r.email_error ? ` — ${r.email_error}` : ""))}
      </div>
      {r.message && <div className="adm-quote">“{r.message}”</div>}
      {r.routes.length > 0 && <p><b>Extra routes:</b> {r.routes.map(x => `${x.route_name} (${x.trip_type})`).join(", ")}</p>}
      {r.quote?.lines?.length > 0 && <>
        <h3>Price breakdown (per vehicle)</h3>
        <div className="adm-lines">{r.quote.lines.map((l, i) => <div key={i}><span>{l.day && <em>D{l.day}</em>}{l.route_name} <small>({l.trip_type})</small></span><b>{l.amount != null ? formatINR(l.amount) : "on request"}</b></div>)}
          <div className="total"><span>Per vehicle</span><b>{formatINR(r.quote.per_vehicle_total)}</b></div>
          <div className="total"><span>Total ({r.quote.vehicles_count} vehicle{r.quote.vehicles_count > 1 ? "s" : ""})</span><b>{formatINR(r.quote.estimated_total)}</b></div>
        </div></>}
      <h3>Decision</h3>
      <div className="adm-chips">{["Confirmed! Our driver will call you a day before.", "Please call us to finalise hotels.", "Sorry, roads are closed on these dates."].map(t =>
        <button key={t} onClick={() => setNote(t)}>{t}</button>)}</div>
      <textarea rows="3" value={note} onChange={e => setNote(e.target.value)} placeholder="Message to the customer (included in the email)" />
      <div className="adm-row" style={{ marginTop: ".75rem" }}>
        <button className="lv-btn ok" onClick={() => onDecide(r, "accepted", note)}>✓ Accept</button>
        <button className="lv-btn danger" onClick={() => onDecide(r, "rejected", note)}>✕ Reject</button>
        {r.status !== "new" && <button className="lv-btn ghost" onClick={() => onDecide(r, "new", note)}>↺ Back to new</button>}
      </div>
      {r.decided_at && <p className="muted">Decided {new Date(r.decided_at).toLocaleString("en-IN")}{r.admin_note && ` · note: “${r.admin_note}”`}</p>}
    </aside>
  </div>;
}

// ============================================================== packages
const emptyPackage = { name: "", nights: 1, days: 2, tagline: "", start_point: "Leh", end_point: "Leh", highlights: [], notes: [], images: [], is_active: true, itinerary: [], transport: [] };

function Packages() {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null); // {code|null, data}
  const [msg, setMsg] = useState(null);
  const load = () => adminApi.packages().then(setRows);
  useEffect(() => { load(); }, []);

  async function edit(code) { setMsg(null); setEditing({ code, data: await adminApi.package(code) }); }

  if (editing) return <PackageEditor initial={editing.data} code={editing.code}
    onClose={text => { setEditing(null); if (text) setMsg({ ok: true, text }); load(); }} />;

  return <div className="adm-box">
    <div className="adm-row" style={{ justifyContent: "space-between" }}><h2>Packages</h2>
      <button className="lv-btn" onClick={() => setEditing({ code: null, data: emptyPackage })}>+ New package</button></div>
    <Msg msg={msg} />
    <table><thead><tr><th>Name</th><th>Duration</th><th>Start → End</th>{VEHICLES.map(v => <th key={v}>{v}</th>)}<th>Status</th></tr></thead>
      <tbody>{rows.map(p => <tr key={p.code} className="click" onClick={() => edit(p.code)}>
        <td><div className="adm-who"><img className="adm-thumb" src={p.images?.[0] || "/images/hero-ladakh.jpg"} alt="" /><b>{p.name}</b></div></td><td>{p.nights}N/{p.days}D</td><td>{p.start_point} → {p.end_point}</td>
        {VEHICLES.map(v => { const x = p.prices.find(q => q.vehicle_type === v); return <td key={v}>{x?.per_vehicle_price != null ? formatINR(x.per_vehicle_price) : "-"}</td>; })}
        <td><span className={"pill " + (p.is_active ? "accepted" : "off")}>{p.is_active ? "live" : "hidden"}</span></td>
      </tr>)}</tbody></table>
    <p className="muted">Package price per vehicle = sum of its route lines (edit a package to change them). Route prices are edited under “Routes &amp; Prices”.</p>
  </div>;
}

function PackageEditor({ initial, code, onClose }) {
  const [p, setP] = useState({ ...initial, highlights: initial.highlights || [], notes: initial.notes || [], images: initial.images || [] });
  const [routes, setRoutes] = useState([]);
  const [msg, setMsg] = useState(null);
  useEffect(() => { adminApi.routes({ include_inactive: false }).then(setRoutes); }, []);

  const set = (k, v) => setP(x => ({ ...x, [k]: v }));
  const setDay = (i, k, v) => set("itinerary", p.itinerary.map((d, j) => j === i ? { ...d, [k]: v } : d));
  const setLine = (i, k, v) => set("transport", p.transport.map((t, j) => j === i ? { ...t, [k]: v } : t));

  async function save() {
    const body = {
      name: p.name, nights: Number(p.nights), days: Number(p.days), tagline: p.tagline || null,
      start_point: p.start_point, end_point: p.end_point, is_active: p.is_active,
      images: p.images, highlights: p.highlights.map(s => s.trim()).filter(Boolean), notes: p.notes.map(s => s.trim()).filter(Boolean),
      itinerary: p.itinerary.map(d => ({ day: Number(d.day), title: d.title, overnight_at: d.overnight_at || null,
        activities: (Array.isArray(d.activities) ? d.activities : String(d.activities).split("\n")).map(s => s.trim()).filter(Boolean) })),
      transport: p.transport.map(t => ({ route_code: t.route_code, trip_type: t.trip_type, day: t.day ? Number(t.day) : null,
        quantity: Number(t.quantity || 1), sign: Number(t.sign), note: t.note || null })),
    };
    try {
      if (code) await adminApi.updatePackage(code, body); else await adminApi.createPackage(body);
      onClose(`Package “${p.name}” saved.`);
    } catch (x) { setMsg({ text: errText(x) }); }
  }
  async function remove() {
    if (!confirm(`Delete package “${p.name}”? (If inquiries use it, it is only hidden.)`)) return;
    const r = await adminApi.deletePackage(code); onClose(`Package ${r.result}.`);
  }

  return <div className="adm-box">
    <div className="adm-row" style={{ justifyContent: "space-between" }}>
      <h2>{code ? "Edit package" : "New package"}</h2>
      <div className="adm-row"><button className="lv-btn ghost" onClick={() => onClose()}>Cancel</button>
        {code && <button className="lv-btn danger" onClick={remove}>Delete</button>}
        <button className="lv-btn" onClick={save}>Save</button></div>
    </div>
    <Msg msg={msg} />
    <div className="adm-row">
      <label className="wide">Name<input value={p.name} onChange={e => set("name", e.target.value)} /></label>
      <label>Nights<input className="num" type="number" value={p.nights} onChange={e => set("nights", e.target.value)} /></label>
      <label>Days<input className="num" type="number" value={p.days} onChange={e => set("days", e.target.value)} /></label>
      <label>Start<input value={p.start_point} onChange={e => set("start_point", e.target.value)} /></label>
      <label>End<input value={p.end_point} onChange={e => set("end_point", e.target.value)} /></label>
      <label>Visible on website<select value={p.is_active ? "1" : "0"} onChange={e => set("is_active", e.target.value === "1")}><option value="1">Yes</option><option value="0">No</option></select></label>
    </div>
    <div className="adm-row"><label className="wide">Tagline<input value={p.tagline || ""} onChange={e => set("tagline", e.target.value)} /></label></div>
    <div className="grid2">
      <label>Highlights (one per line)<textarea rows="4" value={p.highlights.join("\n")} onChange={e => set("highlights", e.target.value.split("\n"))} /></label>
      <label>Notes (one per line)<textarea rows="4" value={p.notes.join("\n")} onChange={e => set("notes", e.target.value.split("\n"))} /></label>
    </div>

    <PhotoManager images={p.images} onChange={v => set("images", v)} onError={text => setMsg({ text })} />

    <h3>Itinerary</h3>
    {p.itinerary.map((d, i) => <div key={i} className="adm-row" style={{ alignItems: "start" }}>
      <label>Day<input className="num" type="number" value={d.day} onChange={e => setDay(i, "day", e.target.value)} /></label>
      <label className="wide">Title<input value={d.title} onChange={e => setDay(i, "title", e.target.value)} />
        <textarea rows="2" placeholder="Activities (one per line)" value={Array.isArray(d.activities) ? d.activities.join("\n") : d.activities}
          onChange={e => setDay(i, "activities", e.target.value.split("\n"))} /></label>
      <label>Overnight<input value={d.overnight_at || ""} onChange={e => setDay(i, "overnight_at", e.target.value)} /></label>
      <button className="lv-btn ghost sm" onClick={() => set("itinerary", p.itinerary.filter((_, j) => j !== i))}>Remove</button>
    </div>)}
    <button className="lv-btn ghost sm" onClick={() => set("itinerary", [...p.itinerary, { day: p.itinerary.length + 1, title: "", activities: [], overnight_at: "" }])}>+ Add day</button>

    <h3>Pricing lines (routes from the rate card)</h3>
    <p className="muted">Package price per vehicle = sum of these lines. “Deduct” subtracts the line.</p>
    {p.transport.map((t, i) => <div key={i} className="adm-row">
      <label className="wide">Route<select value={t.route_code} onChange={e => setLine(i, "route_code", e.target.value)}>
        <option value="">Choose…</option>
        {routes.map(r => <option key={r.code} value={r.code}>{r.category_name} — {r.name}</option>)}
      </select></label>
      <label>Type<select value={t.trip_type} onChange={e => setLine(i, "trip_type", e.target.value)}><option value="drop">One way (drop)</option><option value="return">Return</option></select></label>
      <label>Add / deduct<select value={t.sign} onChange={e => setLine(i, "sign", e.target.value)}><option value="1">Add</option><option value="-1">Deduct</option></select></label>
      <label>Day<input className="num" type="number" value={t.day || ""} onChange={e => setLine(i, "day", e.target.value)} /></label>
      <label>Qty<input className="num" type="number" value={t.quantity || 1} onChange={e => setLine(i, "quantity", e.target.value)} /></label>
      <label>Note<input value={t.note || ""} onChange={e => setLine(i, "note", e.target.value)} /></label>
      <button className="lv-btn ghost sm" onClick={() => set("transport", p.transport.filter((_, j) => j !== i))}>Remove</button>
    </div>)}
    <button className="lv-btn ghost sm" onClick={() => set("transport", [...p.transport, { route_code: "", trip_type: "return", sign: 1, quantity: 1, day: "", note: "" }])}>+ Add route line</button>

    {code && p.prices && <><h3>Current price per vehicle (after last save)</h3>
      <p>{p.prices.map(x => `${x.vehicle_type}: ${x.per_vehicle_price != null ? formatINR(x.per_vehicle_price) : "on request"}`).join(" · ")}</p></>}
  </div>;
}

// ============================================================== routes & prices
function Routes() {
  const [cats, setCats] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => { api.routeCategories().then(setCats); }, []);
  const load = () => adminApi.routes({ ...(category && { category }), ...(search && { search }) }).then(setRows);
  useEffect(() => { load(); }, [category]); // eslint-disable-line react-hooks/exhaustive-deps

  if (editing) return <RouteEditor initial={editing} cats={cats} onClose={text => { setEditing(null); if (text) setMsg({ ok: true, text }); load(); }} />;

  return <div className="adm-box">
    <div className="adm-row" style={{ justifyContent: "space-between" }}><h2>Routes &amp; Prices</h2>
      <button className="lv-btn" onClick={() => setEditing({ code: null, name: "", category_code: category || cats[0]?.code, duration_days: 1, adjustment: null, is_active: true, rates: {} })}>+ New route</button></div>
    <Msg msg={msg} />
    <div className="adm-row">
      <label>Region<select value={category} onChange={e => setCategory(e.target.value)}><option value="">All</option>{cats.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}</select></label>
      <label className="wide">Search<input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === "Enter" && load()} placeholder="e.g. pangong" /></label>
      <button className="lv-btn ghost" onClick={load}>Search</button>
    </div>
    <p className="muted">{rows.length} routes. Prices shown as one way / return. Click a row to edit.</p>
    <table><thead><tr><th>Route</th><th>Region</th><th>Days</th>{VEHICLES.map(v => <th key={v}>{v}</th>)}</tr></thead>
      <tbody>{rows.map(r => <tr key={r.code} className="click" onClick={() => setEditing(r)} style={r.is_active ? null : { opacity: .5 }}>
        <td><b>{r.name}</b>{r.adjustment && <span className="pill off"> {r.adjustment}</span>}{!r.is_active && <span className="pill off"> hidden</span>}</td>
        <td className="muted">{r.category_name}</td><td>{r.duration_days}</td>
        {VEHICLES.map(v => <td key={v} className="muted">{r.rates[v] ? `${r.rates[v].drop ?? "-"} / ${r.rates[v].return ?? "-"}` : ""}</td>)}
      </tr>)}</tbody></table>
  </div>;
}

function RouteEditor({ initial, cats, onClose }) {
  const [r, setR] = useState(initial);
  const [msg, setMsg] = useState(null);
  const set = (k, v) => setR(x => ({ ...x, [k]: v }));
  const setRate = (v, k, val) => setR(x => ({ ...x, rates: { ...x.rates, [v]: { ...(x.rates[v] || {}), [k]: val === "" ? null : Number(val) } } }));

  async function save() {
    const body = { name: r.name, category_code: r.category_code, duration_days: Number(r.duration_days), adjustment: r.adjustment || null, is_active: r.is_active, rates: r.rates };
    try {
      if (r.code) await adminApi.updateRoute(r.code, body); else await adminApi.createRoute(body);
      onClose(`Route “${r.name}” saved. Package prices using it update automatically.`);
    } catch (x) { setMsg({ text: errText(x) }); }
  }
  async function remove() {
    if (!confirm(`Delete route “${r.name}”? (If a package or inquiry uses it, it is only hidden.)`)) return;
    const res = await adminApi.deleteRoute(r.code); onClose(`Route ${res.result}.`);
  }

  return <div className="adm-box">
    <div className="adm-row" style={{ justifyContent: "space-between" }}><h2>{r.code ? "Edit route" : "New route"}</h2>
      <div className="adm-row"><button className="lv-btn ghost" onClick={() => onClose()}>Cancel</button>
        {r.code && <button className="lv-btn danger" onClick={remove}>Delete</button>}
        <button className="lv-btn" onClick={save}>Save</button></div></div>
    <Msg msg={msg} />
    <div className="adm-row">
      <label className="wide">Name<input value={r.name} onChange={e => set("name", e.target.value)} /></label>
      <label>Region<select value={r.category_code} onChange={e => set("category_code", e.target.value)}>{cats.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}</select></label>
      <label>Days<input className="num" type="number" value={r.duration_days} onChange={e => set("duration_days", e.target.value)} /></label>
      <label>Type<select value={r.adjustment || ""} onChange={e => set("adjustment", e.target.value || null)}><option value="">Normal trip</option><option value="add">Add-on</option><option value="deduct">Deduction</option></select></label>
      <label>Visible<select value={r.is_active ? "1" : "0"} onChange={e => set("is_active", e.target.value === "1")}><option value="1">Yes</option><option value="0">No</option></select></label>
    </div>
    <h3>Prices (₹) — leave empty if not offered</h3>
    <table style={{ maxWidth: 520 }}><thead><tr><th>Vehicle</th><th>One way (drop)</th><th>Return</th></tr></thead>
      <tbody>{VEHICLES.map(v => <tr key={v}><td>{v}</td>
        <td><input className="num" type="number" value={r.rates[v]?.drop ?? ""} onChange={e => setRate(v, "drop", e.target.value)} /></td>
        <td><input className="num" type="number" value={r.rates[v]?.return ?? ""} onChange={e => setRate(v, "return", e.target.value)} /></td>
      </tr>)}</tbody></table>
  </div>;
}

// ============================================================== vehicles
function Vehicles() {
  const [rows, setRows] = useState([]);
  const [msg, setMsg] = useState(null);
  useEffect(() => { adminApi.vehicles().then(setRows); }, []);
  const set = (i, k, v) => setRows(rs => rs.map((r, j) => j === i ? { ...r, [k]: v } : r));
  async function save(r) {
    try { await adminApi.updateVehicle(r.code, { name: r.name, seats: Number(r.seats) }); setMsg({ ok: true, text: `${r.name} saved.` }); }
    catch (x) { setMsg({ text: errText(x) }); }
  }
  return <div className="adm-box"><h2>Vehicles</h2><Msg msg={msg} />
    <p className="muted">Seats decide how many vehicles a group needs (travellers ÷ seats, rounded up).</p>
    <table style={{ maxWidth: 700 }}><thead><tr><th>Code</th><th>Name</th><th>Seats</th><th /></tr></thead>
      <tbody>{rows.map((r, i) => <tr key={r.code}><td>{r.code}</td>
        <td><input value={r.name} onChange={e => set(i, "name", e.target.value)} style={{ width: "100%" }} /></td>
        <td><input className="num" type="number" value={r.seats} onChange={e => set(i, "seats", e.target.value)} /></td>
        <td><button className="lv-btn sm" onClick={() => save(r)}>Save</button></td></tr>)}</tbody></table>
  </div>;
}

// ============================================================== package photos
const SITE_IMAGES = ["hero-ladakh", "pangong-lake", "nubra-valley", "khardung-la", "leh-palace", "zanskar-valley"].map(n => `/images/${n}.jpg`);

function PhotoManager({ images, onChange, onError }) {
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState("");
  const add = u => u && !images.includes(u) && onChange([...images, u]);
  const move = (i, d) => { const a = [...images]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
  async function upload(e) {
    const files = [...e.target.files]; e.target.value = "";
    setBusy(true);
    try { const urls = []; for (const f of files) urls.push(await adminApi.uploadImage(f)); onChange([...images, ...urls]); }
    catch (x) { onError(x.message); } finally { setBusy(false); }
  }
  return <>
    <h3>Photos <span className="muted">(first photo = cover on the website; save the package after changes)</span></h3>
    <div className="adm-photos">
      {images.map((src, i) => <div key={src} className="adm-photo">
        <img src={src} alt="" />
        {i === 0 && <span className="cover">Cover</span>}
        <div>
          <button disabled={i === 0} onClick={() => move(i, -1)} title="Move left">‹</button>
          <button disabled={i === images.length - 1} onClick={() => move(i, 1)} title="Move right">›</button>
          <button onClick={() => onChange(images.filter((_, j) => j !== i))} title="Remove">×</button>
        </div>
      </div>)}
      {images.length === 0 && <p className="muted">No photos yet.</p>}
    </div>
    <div className="adm-row" style={{ marginTop: ".75rem" }}>
      <label>Upload photos (JPG/PNG/WEBP, max 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={upload} disabled={busy} /></label>
      <label>Or pick a site photo<select value="" onChange={e => add(e.target.value)}>
        <option value="">Choose…</option>{SITE_IMAGES.filter(s => !images.includes(s)).map(s => <option key={s} value={s}>{s.split("/").pop()}</option>)}
      </select></label>
      <label className="wide">Or paste an image URL<input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://…" /></label>
      <button className="lv-btn ghost sm" onClick={() => { add(url.trim()); setUrl(""); }}>Add URL</button>
      {busy && <span className="muted">Uploading…</span>}
    </div>
  </>;
}
