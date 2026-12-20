// Admin console: http://localhost:5173/admin   (password = ADMIN_API_KEY in backend/.env)
// Screens: Dashboard · Inquiries · Packages · Routes & pricing · Vehicles
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle, ArrowDown, ArrowLeft, ArrowUp, Bus, CalendarDays, Car, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  Clock, Copy, Download, ExternalLink, Eye, EyeOff, Hotel, ImagePlus, IndianRupee, Inbox, Info, LayoutDashboard, Link2, Lock,
  LogOut, Mail, MapPin, MessageCircle, Mountain, Pencil, Phone, Plus, RefreshCw, Route, Save, Search, Trash2, TrendingUp, Undo2,
  Upload, Users, X, XCircle,
} from "lucide-react";
import { adminApi, adminKey, api, formatINR } from "../api";
import "../styles/admin.css";

const VEHICLES = ["fortuner", "crysta", "innova", "xylo", "eeco", "tempo"];
const VEHICLE_SHORT = { fortuner: "Fortuner", crysta: "Crysta", innova: "Innova", xylo: "Xylo", eeco: "Eeco", tempo: "Tempo" };
const errText = x => x.message + (x.fields && Object.keys(x.fields).length ? " — " + Object.entries(x.fields).map(([f, m]) => `${f}: ${m}`).join("; ") : "");
const ago = d => { const m = Math.round((Date.now() - new Date(d)) / 60000); return m < 1 ? "just now" : m < 60 ? `${m}m ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : `${Math.round(m / 1440)}d ago`; };
const fmtDate = d => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const waLink = phone => "https://wa.me/" + phone.replace(/[^0-9]/g, "").replace(/^(?=[6-9]\d{9}$)/, "91");
const initials = n => n.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

// ====================================================================== UI primitives
export function toast(text, tone = "success") { window.dispatchEvent(new CustomEvent("ad:toast", { detail: { text, tone } })); }
function confirmDialog(opts) { return new Promise(resolve => window.dispatchEvent(new CustomEvent("ad:confirm", { detail: { ...opts, resolve } }))); }

function Btn({ variant = "primary", size, icon: Icon, children, loading, className = "", ...rest }) {
  return <button type="button" className={`ad-btn ad-${variant} ${size || ""} ${className}`} disabled={loading || rest.disabled} {...rest}>
    {loading ? <span className="ad-spin" /> : Icon && <Icon size={size === "sm" ? 14 : 16} />}{children}
  </button>;
}
function IconBtn({ icon: Icon, label, tone = "", href, ...rest }) {
  const cls = `ad-iconbtn ${tone}`;
  return href ? <a className={cls} href={href} data-tip={label} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" {...rest}><Icon size={16} /></a>
    : <button type="button" className={cls} data-tip={label} aria-label={label} {...rest}><Icon size={16} /></button>;
}
const STATUS = { new: ["info", "New"], accepted: ["success", "Accepted"], rejected: ["danger", "Rejected"], contacted: ["warn", "Contacted"],
  quoted: ["warn", "Quoted"], confirmed: ["success", "Confirmed"], cancelled: ["neutral", "Cancelled"], live: ["success", "Live"], hidden: ["neutral", "Hidden"],
  sent: ["success", "Sent"], failed: ["danger", "Failed"], skipped: ["neutral", "Skipped"], pending: ["warn", "Pending"] };
function Badge({ status, children }) { const [tone, label] = STATUS[status] || ["neutral", status]; return <span className={`ad-badge ${tone}`}><i />{children || label}</span>; }
function Card({ title, sub, actions, children, className = "", flush }) {
  return <section className={`ad-card ${className}`}>
    {(title || actions) && <header className="ad-card-head"><div><h3>{title}</h3>{sub && <p>{sub}</p>}</div>{actions && <div className="ad-card-actions">{actions}</div>}</header>}
    <div className={flush ? "" : "ad-card-body"}>{children}</div>
  </section>;
}
function Field({ label, hint, children, className = "" }) { return <label className={`ad-field ${className}`}><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>; }
function Switch({ checked, onChange, label }) {
  return <button type="button" role="switch" aria-checked={checked} className={"ad-switch" + (checked ? " on" : "")} onClick={() => onChange(!checked)}><i />{label && <span>{label}</span>}</button>;
}
function Empty({ icon: Icon, title, text, action }) { return <div className="ad-empty"><span><Icon size={26} /></span><b>{title}</b>{text && <p>{text}</p>}{action}</div>; }
function PageHead({ title, sub, actions }) { return <div className="ad-pagehead"><div><h1>{title}</h1>{sub && <p>{sub}</p>}</div>{actions && <div className="ad-pagehead-actions">{actions}</div>}</div>; }
function Seg({ value, onChange, options }) {
  return <div className="ad-seg">{options.map(([k, label, count]) => <button key={k} type="button" className={value === k ? "on" : ""} onClick={() => onChange(k)}>
    {label}{count != null && <span>{count}</span>}</button>)}</div>;
}
function SearchBox({ value, onChange, placeholder }) {
  return <div className="ad-search"><Search size={16} /><input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
    {value && <button type="button" onClick={() => onChange("")} aria-label="Clear search"><X size={14} /></button>}</div>;
}
function Pager({ page, pages, total, from, to, onPage }) {
  if (total === 0) return null;
  return <div className="ad-pager"><span>{from}–{to} of {total}</span><div>
    <IconBtn icon={ChevronLeft} label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} />
    <b>{page} / {pages}</b>
    <IconBtn icon={ChevronRight} label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} />
  </div></div>;
}
function usePaged(rows, size) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil((rows?.length || 0) / size));
  useEffect(() => { if (page > pages) setPage(1); }, [pages, page]);
  const slice = (rows || []).slice((page - 1) * size, page * size);
  return { slice, pager: { page, pages, total: rows?.length || 0, from: (page - 1) * size + 1, to: Math.min(page * size, rows?.length || 0), onPage: setPage }, setPage };
}
function Drawer({ title, onClose, children, footer, wide }) {
  useEffect(() => {
    const esc = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  return <div className="ad-overlay" onMouseDown={onClose}>
    <aside className={"ad-drawer" + (wide ? " wide" : "")} onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true">
      <header className="ad-drawer-head"><div className="grow">{title}</div><IconBtn icon={X} label="Close" onClick={onClose} /></header>
      <div className="ad-drawer-body">{children}</div>
      {footer && <footer className="ad-drawer-foot">{footer}</footer>}
    </aside>
  </div>;
}
function Hosts() {   // toasts + confirm dialog, mounted once
  const [toasts, setToasts] = useState([]);
  const [dlg, setDlg] = useState(null);
  useEffect(() => {
    const onToast = e => { const id = Math.random(); setToasts(l => [...l, { id, ...e.detail }]); setTimeout(() => setToasts(l => l.filter(t => t.id !== id)), 3800); };
    const onConfirm = e => setDlg(e.detail);
    window.addEventListener("ad:toast", onToast); window.addEventListener("ad:confirm", onConfirm);
    return () => { window.removeEventListener("ad:toast", onToast); window.removeEventListener("ad:confirm", onConfirm); };
  }, []);
  const close = v => { dlg.resolve(v); setDlg(null); };
  return <>
    <div className="ad-toasts" aria-live="polite">{toasts.map(t => <div key={t.id} className={"ad-toast " + t.tone}>
      {t.tone === "error" ? <XCircle size={18} /> : t.tone === "info" ? <Info size={18} /> : <CheckCircle2 size={18} />}<span>{t.text}</span></div>)}</div>
    {dlg && <div className="ad-overlay center" onMouseDown={() => close(false)}>
      <div className="ad-dialog" onMouseDown={e => e.stopPropagation()} role="alertdialog">
        <span className={"ad-dialog-icon " + (dlg.danger ? "danger" : "")}>{dlg.danger ? <AlertCircle size={22} /> : <Info size={22} />}</span>
        <h3>{dlg.title}</h3>{dlg.text && <p>{dlg.text}</p>}
        <div className="ad-dialog-actions"><Btn variant="secondary" onClick={() => close(false)}>Cancel</Btn>
          <Btn variant={dlg.danger ? "danger" : "primary"} onClick={() => close(true)} autoFocus>{dlg.confirm || "Confirm"}</Btn></div>
      </div>
    </div>}
  </>;
}

// ====================================================================== shell
const NAV = [
  ["Overview", [["dashboard", LayoutDashboard, "Dashboard"]]],
  ["Sales", [["inquiries", Inbox, "Inquiries"]]],
  ["Catalogue", [["packages", Mountain, "Packages"], ["routes", Route, "Routes & pricing"], ["vehicles", Car, "Vehicles"]]],
];
const TITLES = { dashboard: "Dashboard", inquiries: "Inquiries", packages: "Packages", routes: "Routes & pricing", vehicles: "Vehicles" };

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checking, setChecking] = useState(!!adminKey.get());
  const [info, setInfo] = useState(null);
  const [tab, setTab] = useState(() => (TITLES[location.hash.slice(1)] ? location.hash.slice(1) : "dashboard"));
  const [focusRef, setFocusRef] = useState(null);
  const [newCount, setNewCount] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    document.title = "Admin | Ladakh Voyages";
    if (adminKey.get()) adminApi.check(adminKey.get()).then(i => { setInfo(i); setLoggedIn(true); }).catch(() => adminKey.clear()).finally(() => setChecking(false));
  }, []);
  useEffect(() => { history.replaceState(null, "", "/admin#" + tab); }, [tab]);
  useEffect(() => {
    if (!loggedIn) return;
    const load = () => adminApi.stats().then(s => setNewCount(s.new)).catch(() => {});
    load(); const t = setInterval(load, 30000); return () => clearInterval(t);
  }, [loggedIn, tab, refreshKey]);

  const go = (t, ref = null) => { setFocusRef(ref); setTab(t); };
  if (checking) return <div className="ad ad-boot"><span className="ad-spin dark" /></div>;
  if (!loggedIn) return <div className="ad"><Login onDone={i => { setInfo(i); setLoggedIn(true); }} /><Hosts /></div>;

  return (
    <div className="ad ad-app">
      <aside className="ad-side">
        <div className="ad-brand"><span><Mountain size={20} /></span><div><b>Ladakh Voyages</b><small>Admin console</small></div></div>
        <nav>{NAV.map(([group, items]) => <div key={group} className="ad-navgroup"><small>{group}</small>
          {items.map(([k, Icon, label]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => go(k)}>
            <Icon size={18} /><span>{label}</span>{k === "inquiries" && newCount > 0 && <em>{newCount}</em>}</button>)}
        </div>)}</nav>
        <div className="ad-user">
          <span className="ad-avatar">AD</span><div><b>Administrator</b><small>Signed in</small></div>
          <IconBtn icon={LogOut} label="Log out" onClick={() => { adminKey.clear(); setLoggedIn(false); }} />
        </div>
      </aside>
      <div className="ad-content">
        <header className="ad-topbar">
          <div className="ad-crumbs"><span>Admin</span><ChevronRight size={14} /><b>{TITLES[tab]}</b></div>
          <div className="ad-topbar-actions">
            <span className={"ad-chip " + (info?.email_enabled ? "ok" : "warn")} data-tip={info?.email_enabled ? "Inquiry emails are being sent" : "Set SMTP_* in backend/.env to send emails"}>
              <Mail size={14} />{info?.email_enabled ? "Email connected" : "Email not configured"}</span>
            <IconBtn icon={RefreshCw} label="Refresh data" onClick={() => setRefreshKey(k => k + 1)} />
            <a className="ad-btn ad-secondary sm" href="/" target="_blank" rel="noreferrer"><ExternalLink size={14} />View website</a>
          </div>
        </header>
        <main className="ad-main" key={tab + refreshKey}>
          {tab === "dashboard" && <Dashboard go={go} />}
          {tab === "inquiries" && <Inquiries emailOn={!!info?.email_enabled} focusRef={focusRef} onChanged={() => adminApi.stats().then(s => setNewCount(s.new))} />}
          {tab === "packages" && <Packages />}
          {tab === "routes" && <Routes />}
          {tab === "vehicles" && <Vehicles />}
        </main>
      </div>
      <Hosts />
    </div>
  );
}

function Login({ onDone }) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr("");
    try { const i = await adminApi.check(key); adminKey.set(key); onDone(i); }
    catch (x) { setErr(x.status === 401 ? "Incorrect password. Use the ADMIN_API_KEY value from backend/.env." : "Cannot reach the server. Is the backend running?"); setBusy(false); }
  }
  return <div className="ad-login">
    <div className="ad-login-art">
      <img src="/images/pangong-lake.jpg" alt="" />
      <div><span className="ad-brand-mark"><Mountain size={22} /></span><h2>Ladakh Voyages</h2>
        <p>Manage tour packages, rate-card pricing and customer inquiries from one place.</p>
        <ul><li><Check size={16} />Live package pricing from the 2025-26 rate cards</li><li><Check size={16} />Accept or reject inquiries with automatic emails</li><li><Check size={16} />Photos, itineraries and routes — no code needed</li></ul></div>
    </div>
    <div className="ad-login-side">
      <form className={"ad-login-form" + (err ? " shake" : "")} onSubmit={submit}>
        <h1>Sign in</h1><p>Admin console access</p>
        <Field label="Password">
          <div className="ad-inputwrap"><Lock size={16} />
            <input type={show ? "text" : "password"} value={key} onChange={e => setKey(e.target.value)} autoFocus placeholder="Enter admin password" autoComplete="current-password" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
        </Field>
        {err && <div className="ad-alert danger"><AlertCircle size={16} />{err}</div>}
        <Btn type="submit" className="block" loading={busy} disabled={!key}>Sign in</Btn>
        <a href="/" className="ad-back"><ArrowLeft size={14} />Back to website</a>
      </form>
    </div>
  </div>;
}

// ====================================================================== dashboard
function TrendChart({ daily }) {
  const [hover, setHover] = useState(null);
  const W = 640, H = 200, P = 24;
  const max = Math.max(4, ...daily.map(d => d.count));
  const x = i => P + (i * (W - 2 * P)) / (daily.length - 1);
  const y = v => H - P - (v / max) * (H - 2 * P);
  const line = daily.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.count)}`).join(" ");
  const area = `${line} L${x(daily.length - 1)},${H - P} L${x(0)},${H - P} Z`;
  return <div className="ad-chart" onMouseLeave={() => setHover(null)}>
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" onMouseMove={e => {
      const r = e.currentTarget.getBoundingClientRect(); const i = Math.round(((e.clientX - r.left) / r.width * W - P) / ((W - 2 * P) / (daily.length - 1)));
      setHover(Math.max(0, Math.min(daily.length - 1, i)));
    }}>
      <defs><linearGradient id="adArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#00579a" stopOpacity=".22" /><stop offset="1" stopColor="#00579a" stopOpacity="0" /></linearGradient></defs>
      {[0, .25, .5, .75, 1].map(t => <line key={t} x1={P} x2={W - P} y1={y(max * t)} y2={y(max * t)} className="grid" />)}
      <path d={area} fill="url(#adArea)" /><path d={line} className="stroke" />
      {hover != null && <line x1={x(hover)} x2={x(hover)} y1={P} y2={H - P} className="cursor" />}
      {daily.map((d, i) => <circle key={d.day} cx={x(i)} cy={y(d.count)} r={hover === i ? 5 : 3} className={hover === i ? "dot on" : "dot"} />)}
    </svg>
    <div className="ad-chart-x">{daily.map((d, i) => (daily.length - 1 - i) % 2 ? null : <span key={d.day} style={{ left: `${(x(i) / W) * 100}%` }}>{new Date(d.day).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>)}</div>
    {hover != null && <div className="ad-chart-tip" style={{ left: `${(x(hover) / W) * 100}%` }}><b>{daily[hover].count}</b> inquir{daily[hover].count === 1 ? "y" : "ies"}<small>{fmtDate(daily[hover].day)}</small></div>}
  </div>;
}

function Donut({ parts }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  let acc = 0; const R = 42, C = 2 * Math.PI * R;
  return <div className="ad-donut">
    <div className="ad-donut-ring"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r={R} className="track" />
      {total > 0 && parts.map(p => { const len = (p.value / total) * C; const el = <circle key={p.label} cx="55" cy="55" r={R} stroke={p.color} strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} className="seg" />; acc += len; return el; })}
    </svg><div className="ad-donut-mid"><b>{total}</b><small>total</small></div></div>
    <ul>{parts.map(p => <li key={p.label}><i style={{ background: p.color }} />{p.label}<b>{p.value}</b></li>)}</ul>
  </div>;
}

function Dashboard({ go }) {
  const [s, setS] = useState(null);
  useEffect(() => { adminApi.stats().then(setS).catch(x => toast(x.message, "error")); }, []);
  if (!s) return <><PageHead title="Dashboard" sub="Loading overview…" /><div className="ad-kpis">{[1, 2, 3, 4].map(i => <div key={i} className="ad-card ad-skel" style={{ height: 128 }} />)}</div></>;
  const kpis = [
    ["New inquiries", s.new, Inbox, "blue", "Waiting for a decision"],
    ["Accepted", s.accepted, CheckCircle2, "green", `${formatINR(s.accepted_value)} estimated value`],
    ["Last 7 days", s.last_7_days, TrendingUp, "orange", `${s.total} inquiries all time`],
    ["Open pipeline", formatINR(s.pending_value), IndianRupee, "violet", "Estimated value of new inquiries"],
  ];
  return <>
    <PageHead title="Dashboard" sub="Inquiries, pipeline and catalogue at a glance." actions={<Btn icon={Inbox} onClick={() => go("inquiries")}>Review inquiries</Btn>} />
    <div className="ad-kpis">{kpis.map(([label, value, Icon, tone, sub]) =>
      <button key={label} className={"ad-card ad-kpi " + tone} onClick={() => go("inquiries")}>
        <div className="ad-kpi-top"><span className="ad-kpi-icon"><Icon size={18} /></span><small>{label}</small></div><b>{value}</b><p>{sub}</p></button>)}
    </div>
    <div className="ad-grid-2-1">
      <Card title="Inquiry trend" sub="Daily inquiries, last 14 days"><TrendChart daily={s.daily} /></Card>
      <Card title="Status breakdown" sub="All inquiries">
        <Donut parts={[{ label: "New", value: s.new, color: "#2563eb" }, { label: "Accepted", value: s.accepted, color: "#16a34a" }, { label: "Rejected", value: s.rejected, color: "#dc2626" },
          { label: "Other", value: Math.max(0, s.total - s.new - s.accepted - s.rejected), color: "#94a3b8" }]} />
      </Card>
    </div>
    <div className="ad-grid-2-1">
      <Card title="Latest inquiries" actions={<Btn variant="ghost" size="sm" onClick={() => go("inquiries")}>View all<ChevronRight size={14} /></Btn>} flush>
        {s.recent.length === 0 ? <Empty icon={Inbox} title="No inquiries yet" text="They appear here as soon as a customer submits the website form." />
          : <table className="ad-table"><tbody>{s.recent.map(r => <tr key={r.reference} className="click" onClick={() => go("inquiries", r.reference)}>
            <td><div className="ad-who"><span className="ad-avatar sm">{initials(r.full_name)}</span><div><b>{r.full_name}</b><small className="ad-trunc">{r.package_name}</small></div></div></td>
            <td className="num">{r.estimated_total != null ? formatINR(r.estimated_total) : "—"}</td>
            <td><Badge status={r.status} /></td><td className="muted right">{ago(r.created_at)}</td></tr>)}</tbody></table>}
      </Card>
      <Card title="Popular packages" sub="By number of inquiries">
        {s.top_packages.length === 0 ? <p className="ad-muted">No data yet.</p> : s.top_packages.map(t =>
          <div key={t.name} className="ad-bar"><div><span>{t.name}</span><b>{t.count}</b></div><i><em style={{ width: `${(t.count / s.top_packages[0].count) * 100}%` }} /></i></div>)}
        <div className="ad-mini-stats">
          <button onClick={() => go("packages")}><Mountain size={16} /><b>{s.catalog.packages}</b><small>Packages</small></button>
          <button onClick={() => go("routes")}><Route size={16} /><b>{s.catalog.routes}</b><small>Routes</small></button>
          <button onClick={() => go("vehicles")}><Car size={16} /><b>{s.catalog.vehicles}</b><small>Vehicles</small></button>
        </div>
      </Card>
    </div>
    {!s.email_enabled && <div className="ad-alert info"><Info size={16} /><span>Email notifications are off. Add the SMTP settings in <code>backend/.env</code> to receive every inquiry by email.</span></div>}
    {s.email_failed > 0 && <div className="ad-alert danger"><AlertCircle size={16} />{s.email_failed} email(s) failed to send. Open the inquiry to see the error.</div>}
  </>;
}

// ====================================================================== inquiries
const SORTS = { newest: ["Newest first", (a, b) => new Date(b.created_at) - new Date(a.created_at)],
  travel: ["Travel date", (a, b) => new Date(a.travel_date) - new Date(b.travel_date)],
  value: ["Highest value", (a, b) => (b.estimated_total || 0) - (a.estimated_total || 0)] };

function exportCsv(rows) {
  const cols = ["reference", "status", "created_at", "full_name", "phone", "email", "travel_date", "adults", "children", "package_name", "vehicle_name", "vehicles_count", "estimated_total", "hotel_preference", "message"];
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...rows.map(r => cols.map(c => esc(r[c])).join(","))].join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = `inquiries-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
}

function Inquiries({ onChanged, emailOn, focusRef }) {
  const [rows, setRows] = useState(null);
  const [status, setStatus] = useState(focusRef ? "" : "new");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [counts, setCounts] = useState({});
  const [open, setOpen] = useState(null);
  const focused = useRef(false);

  const load = () => adminApi.inquiries({ ...(status && { status }), ...(search && { search }), limit: 500 })
    .then(r => { setRows(r); if (focusRef && !focused.current) { focused.current = true; const f = r.find(x => x.reference === focusRef); if (f) setOpen(f); } })
    .catch(x => toast(x.message, "error"));
  const loadCounts = () => adminApi.stats().then(s => setCounts({ new: s.new, accepted: s.accepted, rejected: s.rejected, "": s.total }));
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [status, search]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { loadCounts(); }, []);
  const sorted = useMemo(() => rows && [...rows].sort(SORTS[sort][1]), [rows, sort]);
  const { slice, pager } = usePaged(sorted, 12);

  async function decide(r, newStatus, note) {
    if (newStatus === "rejected" && !(await confirmDialog({ title: `Reject ${r.full_name}'s inquiry?`, text: emailOn && r.email ? "The customer will receive a rejection email." : "The inquiry will be marked as rejected.", confirm: "Reject inquiry", danger: true }))) return;
    try {
      await adminApi.updateInquiry(r.reference, { status: newStatus, admin_note: note || null, notify_customer: true });
      toast(`${r.reference} marked ${STATUS[newStatus][1].toLowerCase()}${emailOn && r.email && newStatus !== "new" ? " · customer emailed" : ""}`);
      setOpen(null); load(); loadCounts(); onChanged();
    } catch (x) { toast(errText(x), "error"); }
  }

  return <>
    <PageHead title="Inquiries" sub="Every website inquiry with its price breakdown. Accepting or rejecting emails the customer."
      actions={<Btn variant="secondary" icon={Download} disabled={!rows?.length} onClick={() => exportCsv(sorted)}>Export CSV</Btn>} />
    <Card flush>
      <div className="ad-toolbar">
        <Seg value={status} onChange={setStatus} options={[["new", "New", counts.new], ["accepted", "Accepted", counts.accepted], ["rejected", "Rejected", counts.rejected], ["", "All", counts[""]]]} />
        <div className="ad-toolbar-right">
          <SearchBox value={search} onChange={setSearch} placeholder="Search name, phone or reference" />
          <select className="ad-select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort">{Object.entries(SORTS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select>
        </div>
      </div>
      {!rows ? <div className="ad-skel-rows">{[1, 2, 3, 4].map(i => <div key={i} className="ad-skel" />)}</div>
        : rows.length === 0 ? <Empty icon={Inbox} title={search ? "No matching inquiries" : `No ${status ? STATUS[status][1].toLowerCase() : ""} inquiries`} text={search ? `Nothing matches “${search}”.` : "New website inquiries will show up here."} />
        : <>
          <div className="ad-tablewrap"><table className="ad-table">
            <thead><tr><th>Customer</th><th>Trip</th><th>Travel date</th><th className="num">Estimate</th><th>Status</th><th className="right">Actions</th></tr></thead>
            <tbody>{slice.map(r => <tr key={r.reference} className={"click" + (open?.reference === r.reference ? " selected" : "")} onClick={() => setOpen(r)}>
              <td><div className="ad-who"><span className="ad-avatar sm">{initials(r.full_name)}</span><div><b>{r.full_name}</b><small>{r.phone}</small></div></div></td>
              <td><b className="ad-trunc">{r.package_name || "Custom trip"}</b><small>{r.vehicle_name || "No vehicle"}{r.vehicles_count ? ` × ${r.vehicles_count}` : ""} · {r.adults + r.children} pax</small></td>
              <td className="nowrap">{fmtDate(r.travel_date)}</td>
              <td className="num"><b>{r.estimated_total != null ? formatINR(r.estimated_total) : "—"}</b></td>
              <td><Badge status={r.status} /><small>{ago(r.created_at)}</small></td>
              <td className="right nowrap" onClick={e => e.stopPropagation()}>
                <IconBtn icon={Phone} label="Call" href={"tel:" + r.phone} />
                <IconBtn icon={MessageCircle} label="WhatsApp" href={waLink(r.phone)} />
                {r.status === "new" && <><IconBtn icon={Check} label="Accept" tone="success" onClick={() => decide(r, "accepted")} />
                  <IconBtn icon={X} label="Reject" tone="danger" onClick={() => decide(r, "rejected")} /></>}
              </td>
            </tr>)}</tbody>
          </table></div>
          <Pager {...pager} />
        </>}
    </Card>
    {open && <InquiryDrawer r={open} emailOn={emailOn} onClose={() => setOpen(null)} onDecide={decide} />}
  </>;
}

const REPLIES = ["Confirmed! Our driver will call you a day before pickup.", "Please call us to finalise hotels and permits.", "Sorry, roads are closed on these dates. Please choose another date."];

function InquiryDrawer({ r, emailOn, onClose, onDecide }) {
  const [note, setNote] = useState(r.admin_note || "");
  const item = (Icon, label, value) => value ? <div className="ad-kv"><Icon size={16} /><div><small>{label}</small><b>{value}</b></div></div> : null;
  return <Drawer onClose={onClose}
    title={<div className="ad-who lg"><span className="ad-avatar">{initials(r.full_name)}</span><div><h2>{r.full_name}</h2>
      <div className="ad-inline"><button type="button" className="ad-ref" onClick={() => { navigator.clipboard?.writeText(r.reference); toast("Reference copied", "info"); }}>{r.reference}<Copy size={12} /></button><Badge status={r.status} /></div></div></div>}
    footer={<>
      <div className="ad-replies">{REPLIES.map(t => <button key={t} type="button" onClick={() => setNote(t)} className={note === t ? "on" : ""}>{t}</button>)}</div>
      <textarea className="ad-input" rows="2" value={note} onChange={e => setNote(e.target.value)} placeholder={emailOn && r.email ? "Message to the customer (included in the email)" : "Internal note / message to the customer"} />
      <div className="ad-foot-actions">
        {r.status !== "new" && <Btn variant="ghost" icon={Undo2} onClick={() => onDecide(r, "new", note)}>Move back to new</Btn>}
        <span className="grow" />
        <Btn variant="danger-outline" icon={X} onClick={() => onDecide(r, "rejected", note)}>Reject</Btn>
        <Btn variant="success" icon={Check} onClick={() => onDecide(r, "accepted", note)}>Accept</Btn>
      </div>
    </>}>
    <div className="ad-contact">
      <a href={"tel:" + r.phone}><Phone size={15} />{r.phone}</a>
      <a href={waLink(r.phone)} target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp</a>
      {r.email && <a href={"mailto:" + r.email}><Mail size={15} />Email</a>}
    </div>
    <h4 className="ad-sec">Trip details</h4>
    <div className="ad-kvgrid">
      {item(Mountain, "Package", r.package_name || "Custom trip")}
      {item(CalendarDays, "Travel date", fmtDate(r.travel_date))}
      {item(Users, "Travellers", `${r.adults} adult${r.adults > 1 ? "s" : ""}, ${r.children} child${r.children === 1 ? "" : "ren"}`)}
      {item(Car, "Vehicle", r.vehicle_name && `${r.vehicle_name}${r.vehicles_count ? ` × ${r.vehicles_count}` : ""}`)}
      {item(Hotel, "Hotel preference", r.hotel_preference)}
      {item(MapPin, "Pickup", r.pickup_location)}
      {item(Mail, "Email", r.email)}
    </div>
    {r.message && <><h4 className="ad-sec">Customer message</h4><blockquote className="ad-quote">{r.message}</blockquote></>}
    {r.routes.length > 0 && <><h4 className="ad-sec">Extra routes</h4><div className="ad-tags">{r.routes.map(x => <span key={x.route_code}>{x.route_name} · {x.trip_type}</span>)}</div></>}
    {r.quote?.lines?.length > 0 && <>
      <h4 className="ad-sec">Price breakdown <small>per vehicle</small></h4>
      <table className="ad-table compact"><tbody>
        {r.quote.lines.map((l, i) => <tr key={i}><td>{l.day && <span className="ad-day">D{l.day}</span>}{l.route_name} <small className="muted">{l.trip_type === "drop" ? "one way" : "return"}</small></td>
          <td className={"num" + (l.sign < 0 ? " neg" : "")}>{l.amount != null ? formatINR(l.amount) : "on request"}</td></tr>)}
        <tr className="sub"><td>Per vehicle</td><td className="num">{formatINR(r.quote.per_vehicle_total)}</td></tr>
        <tr className="total"><td>Total · {r.quote.vehicles_count} vehicle{r.quote.vehicles_count > 1 ? "s" : ""}</td><td className="num">{formatINR(r.quote.estimated_total)}</td></tr>
      </tbody></table></>}
    <h4 className="ad-sec">Activity</h4>
    <ol className="ad-activity">
      <li><i className="info" /><div><b>Inquiry received</b><small>{new Date(r.created_at).toLocaleString("en-IN")} · from {r.source_page || "website"}</small></div></li>
      <li><i className={r.email_status === "sent" ? "ok" : r.email_status === "failed" ? "bad" : ""} /><div><b>Email {STATUS[r.email_status]?.[1].toLowerCase() || r.email_status}</b>
        <small>{r.email_status === "sent" && r.email_sent_at ? new Date(r.email_sent_at).toLocaleString("en-IN") : r.email_error || "—"}</small></div></li>
      {r.decided_at && <li><i className={r.status === "accepted" ? "ok" : "bad"} /><div><b>{STATUS[r.status]?.[1]}</b><small>{new Date(r.decided_at).toLocaleString("en-IN")}{r.admin_note && ` · “${r.admin_note}”`}</small></div></li>}
    </ol>
  </Drawer>;
}

// ====================================================================== packages
const emptyPackage = { name: "", nights: 3, days: 4, tagline: "", start_point: "Leh", end_point: "Leh", highlights: [], notes: [], images: [], is_active: true, itinerary: [], transport: [] };
const toPackageBody = p => ({
  name: p.name, nights: Number(p.nights), days: Number(p.days), tagline: p.tagline || null, start_point: p.start_point, end_point: p.end_point,
  is_active: p.is_active, images: p.images, highlights: p.highlights.map(s => s.trim()).filter(Boolean), notes: p.notes.map(s => s.trim()).filter(Boolean),
  itinerary: p.itinerary.map((d, i) => ({ day: i + 1, title: d.title, overnight_at: d.overnight_at || null, activities: (d.activities || []).map(s => s.trim()).filter(Boolean) })),
  transport: p.transport.map(t => ({ route_code: t.route_code, trip_type: t.trip_type, day: t.day ? Number(t.day) : null, quantity: Number(t.quantity || 1), sign: Number(t.sign), note: t.note || null })),
});

function Packages() {
  const [rows, setRows] = useState(null);
  const [editing, setEditing] = useState(null);
  const load = () => adminApi.packages().then(setRows).catch(x => toast(x.message, "error"));
  useEffect(() => { load(); }, []);

  async function edit(code) { try { setEditing({ code, data: await adminApi.package(code) }); } catch (x) { toast(x.message, "error"); } }
  async function toggle(p) {
    try { const full = await adminApi.package(p.code); await adminApi.updatePackage(p.code, toPackageBody({ ...full, is_active: !p.is_active }));
      toast(`${p.name} is now ${p.is_active ? "hidden from" : "live on"} the website`); load(); } catch (x) { toast(errText(x), "error"); }
  }
  async function remove(p) {
    if (!(await confirmDialog({ title: `Delete “${p.name}”?`, text: "If customers already enquired about it, it is hidden instead of deleted.", confirm: "Delete package", danger: true }))) return;
    const r = await adminApi.deletePackage(p.code); toast(`Package ${r.result}`); load();
  }

  if (editing) return <PackageEditor initial={editing.data} code={editing.code} onClose={msg => { setEditing(null); if (msg) toast(msg); load(); }} />;
  return <>
    <PageHead title="Packages" sub="Tour packages shown on the website. Price per vehicle = sum of the package's rate-card lines."
      actions={<Btn icon={Plus} onClick={() => setEditing({ code: null, data: emptyPackage })}>New package</Btn>} />
    {!rows ? <div className="ad-pkggrid">{[1, 2, 3].map(i => <div key={i} className="ad-card ad-skel" style={{ height: 340 }} />)}</div>
      : rows.length === 0 ? <Card><Empty icon={Mountain} title="No packages yet" action={<Btn icon={Plus} onClick={() => setEditing({ code: null, data: emptyPackage })}>Create package</Btn>} /></Card>
      : <div className="ad-pkggrid">{rows.map(p => { const avail = p.prices.filter(x => x.per_vehicle_price != null); const from = avail.length ? Math.min(...avail.map(x => x.per_vehicle_price)) : null; return (
        <article key={p.code} className={"ad-card ad-pkg" + (p.is_active ? "" : " off")}>
          <div className="ad-pkg-cover" onClick={() => edit(p.code)}><img src={p.images?.[0] || "/images/hero-ladakh.jpg"} alt="" /><Badge status={p.is_active ? "live" : "hidden"} /><span className="ad-pkg-count"><ImagePlus size={12} />{p.images?.length || 0}</span></div>
          <div className="ad-pkg-body">
            <h3 onClick={() => edit(p.code)}>{p.name}</h3>
            <div className="ad-meta"><span><Clock size={13} />{p.nights}N / {p.days}D</span><span><MapPin size={13} />{p.start_point} → {p.end_point}</span></div>
            <div className="ad-pricegrid">{p.prices.map(x => <div key={x.vehicle_type}><small>{VEHICLE_SHORT[x.vehicle_type] || x.vehicle_type}</small><b>{x.per_vehicle_price != null ? formatINR(x.per_vehicle_price) : "—"}</b></div>)}</div>
          </div>
          <footer className="ad-pkg-foot">
            <Switch checked={p.is_active} onChange={() => toggle(p)} label={p.is_active ? "Live" : "Hidden"} />
            <div className="ad-inline"><IconBtn icon={Trash2} label="Delete" tone="danger" onClick={() => remove(p)} /><Btn variant="secondary" size="sm" icon={Pencil} onClick={() => edit(p.code)}>Edit</Btn></div>
          </footer>
        </article>); })}</div>}
  </>;
}

function PackageEditor({ initial, code, onClose }) {
  const start = useMemo(() => ({ ...emptyPackage, ...initial, itinerary: (initial.itinerary || []).map(d => ({ ...d, activities: d.activities || [] })) }), [initial]);
  const [p, setP] = useState(start);
  const [routes, setRoutes] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [openDay, setOpenDay] = useState(0);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const dirty = JSON.stringify(p) !== JSON.stringify(start);
  useEffect(() => { adminApi.routes({ include_inactive: false }).then(setRoutes); adminApi.vehicles().then(setVehicles); }, []);

  const set = (k, v) => setP(x => ({ ...x, [k]: v }));
  const setDay = (i, k, v) => set("itinerary", p.itinerary.map((d, j) => j === i ? { ...d, [k]: v } : d));
  const moveDay = (i, d) => { const a = [...p.itinerary]; [a[i], a[i + d]] = [a[i + d], a[i]]; set("itinerary", a); setOpenDay(i + d); };
  const setLine = (i, k, v) => set("transport", p.transport.map((t, j) => j === i ? { ...t, [k]: v } : t));
  const byCode = useMemo(() => Object.fromEntries(routes.map(r => [r.code, r])), [routes]);
  const grouped = useMemo(() => routes.reduce((g, r) => ((g[r.category_name] ||= []).push(r), g), {}), [routes]);
  const preview = vehicles.map(v => {
    let sum = 0, ok = p.transport.length > 0;
    for (const t of p.transport) { const price = byCode[t.route_code]?.rates?.[v.code]?.[t.trip_type === "drop" ? "drop" : "return"];
      if (price == null) { ok = false; break; } sum += Number(t.sign) * Number(t.quantity || 1) * price; }
    return { ...v, price: ok ? sum : null };
  });

  async function save() {
    setSaving(true); setErr("");
    try { if (code) await adminApi.updatePackage(code, toPackageBody(p)); else await adminApi.createPackage(toPackageBody(p)); onClose(`Package “${p.name}” saved`); }
    catch (x) { setErr(errText(x)); setSaving(false); }
  }
  async function back() { if (!dirty || await confirmDialog({ title: "Discard unsaved changes?", confirm: "Discard", danger: true })) onClose(); }
  async function remove() {
    if (!(await confirmDialog({ title: `Delete “${p.name}”?`, text: "If customers already enquired about it, it is hidden instead.", confirm: "Delete package", danger: true }))) return;
    const r = await adminApi.deletePackage(code); onClose(`Package ${r.result}`);
  }

  return <div className="ad-editor">
    <div className="ad-editor-bar">
      <IconBtn icon={ArrowLeft} label="Back to packages" onClick={back} />
      <div className="grow"><small>{code ? "Edit package" : "New package"}</small><h2>{p.name || "Untitled package"}</h2></div>
      {dirty && <span className="ad-chip warn">Unsaved changes</span>}
      <Switch checked={p.is_active} onChange={v => set("is_active", v)} label={p.is_active ? "Live on website" : "Hidden"} />
      {code && <Btn variant="danger-outline" icon={Trash2} onClick={remove}>Delete</Btn>}
      <Btn icon={Save} loading={saving} disabled={!p.name} onClick={save}>Save package</Btn>
    </div>
    {err && <div className="ad-alert danger"><AlertCircle size={16} />{err}</div>}
    <div className="ad-grid-2-1 top">
      <div className="ad-stack">
        <Card title="Details">
          <div className="ad-form">
            <Field label="Package name" className="span2"><input className="ad-input" value={p.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Classic Leh – Nubra – Pangong" /></Field>
            <Field label="Tagline" className="span2"><input className="ad-input" value={p.tagline || ""} onChange={e => set("tagline", e.target.value)} placeholder="Short line shown on the card" /></Field>
            <Field label="Nights"><input className="ad-input" type="number" min="0" value={p.nights} onChange={e => set("nights", e.target.value)} /></Field>
            <Field label="Days"><input className="ad-input" type="number" min="1" value={p.days} onChange={e => set("days", e.target.value)} /></Field>
            <Field label="Starts in"><input className="ad-input" value={p.start_point} onChange={e => set("start_point", e.target.value)} /></Field>
            <Field label="Ends in"><input className="ad-input" value={p.end_point} onChange={e => set("end_point", e.target.value)} /></Field>
            <Field label="Highlights" hint="One per line" className="span2"><textarea className="ad-input" rows="4" value={p.highlights.join("\n")} onChange={e => set("highlights", e.target.value.split("\n"))} /></Field>
            <Field label="Notes for customers" hint="One per line — shown in the itinerary" className="span2"><textarea className="ad-input" rows="2" value={p.notes.join("\n")} onChange={e => set("notes", e.target.value.split("\n"))} /></Field>
          </div>
        </Card>
        <PhotoManager images={p.images} onChange={v => set("images", v)} />
        <Card title="Itinerary" sub={`${p.itinerary.length} day${p.itinerary.length === 1 ? "" : "s"}`}
          actions={<Btn variant="secondary" size="sm" icon={Plus} onClick={() => { set("itinerary", [...p.itinerary, { title: "", activities: [], overnight_at: "" }]); setOpenDay(p.itinerary.length); }}>Add day</Btn>}>
          {p.itinerary.length === 0 && <p className="ad-muted">No days yet.</p>}
          <div className="ad-days">{p.itinerary.map((d, i) => <div key={i} className={"ad-day-item" + (openDay === i ? " open" : "")}>
            <div className="ad-day-head" onClick={() => setOpenDay(openDay === i ? -1 : i)}>
              <span className="ad-day">Day {i + 1}</span><b>{d.title || "Untitled day"}</b>{d.overnight_at && <small><MapPin size={12} />{d.overnight_at}</small>}
              <span className="grow" />
              <span onClick={e => e.stopPropagation()} className="ad-inline">
                <IconBtn icon={ArrowUp} label="Move up" disabled={i === 0} onClick={() => moveDay(i, -1)} />
                <IconBtn icon={ArrowDown} label="Move down" disabled={i === p.itinerary.length - 1} onClick={() => moveDay(i, 1)} />
                <IconBtn icon={Trash2} label="Remove day" tone="danger" onClick={() => set("itinerary", p.itinerary.filter((_, j) => j !== i))} />
              </span>
              <ChevronDown size={16} className="chev" />
            </div>
            {openDay === i && <div className="ad-form ad-day-body">
              <Field label="Title" className="span2"><input className="ad-input" value={d.title} onChange={e => setDay(i, "title", e.target.value)} /></Field>
              <Field label="Activities" hint="One per line" className="span2"><textarea className="ad-input" rows="3" value={d.activities.join("\n")} onChange={e => setDay(i, "activities", e.target.value.split("\n"))} /></Field>
              <Field label="Overnight at"><input className="ad-input" value={d.overnight_at || ""} onChange={e => setDay(i, "overnight_at", e.target.value)} /></Field>
            </div>}
          </div>)}</div>
        </Card>
        <Card title="Pricing lines" sub="Rate-card routes that make up the vehicle price"
          actions={<Btn variant="secondary" size="sm" icon={Plus} onClick={() => set("transport", [...p.transport, { route_code: "", trip_type: "return", sign: 1, quantity: 1, day: "", note: "" }])}>Add line</Btn>} flush>
          {p.transport.length === 0 ? <Empty icon={Route} title="No pricing lines" text="Add the routes this package uses (airport transfer, sightseeing, multi-day circuits…)." />
            : <div className="ad-tablewrap"><table className="ad-table lines">
              <thead><tr><th>Route</th><th>Trip</th><th>Effect</th><th>Day</th><th>Qty</th><th className="num">Innova</th><th /></tr></thead>
              <tbody>{p.transport.map((t, i) => { const rate = byCode[t.route_code]?.rates?.innova?.[t.trip_type === "drop" ? "drop" : "return"]; return <tr key={i}>
                <td className="routecell"><select className="ad-input" value={t.route_code} onChange={e => setLine(i, "route_code", e.target.value)}>
                  <option value="">Choose a route…</option>
                  {Object.entries(grouped).map(([cat, list]) => <optgroup key={cat} label={cat}>{list.map(r => <option key={r.code} value={r.code}>{r.name}</option>)}</optgroup>)}
                </select><input className="ad-input note" value={t.note || ""} onChange={e => setLine(i, "note", e.target.value)} placeholder="Note (optional)" /></td>
                <td><Seg value={t.trip_type} onChange={v => setLine(i, "trip_type", v)} options={[["drop", "One way"], ["return", "Return"]]} /></td>
                <td><select className="ad-input" value={t.sign} onChange={e => setLine(i, "sign", Number(e.target.value))}><option value={1}>Add</option><option value={-1}>Deduct</option></select></td>
                <td><input className="ad-input xs" type="number" min="1" value={t.day || ""} onChange={e => setLine(i, "day", e.target.value)} /></td>
                <td><input className="ad-input xs" type="number" min="1" value={t.quantity || 1} onChange={e => setLine(i, "quantity", e.target.value)} /></td>
                <td className={"num" + (t.sign < 0 ? " neg" : "")}>{rate != null ? formatINR(t.sign * (t.quantity || 1) * rate) : "—"}</td>
                <td><IconBtn icon={Trash2} label="Remove line" tone="danger" onClick={() => set("transport", p.transport.filter((_, j) => j !== i))} /></td>
              </tr>; })}</tbody>
            </table></div>}
        </Card>
      </div>
      <div className="ad-sticky">
        <Card title="Live price preview" sub="Per vehicle, recalculated as you edit">
          <div className="ad-preview">{preview.map(v => { const Icon = v.seats > 8 ? Bus : Car; return <div key={v.code}>
            <span><Icon size={16} /><span>{v.name}<small>{v.seats} seats</small></span></span><b className={v.price == null ? "muted" : ""}>{v.price != null ? formatINR(v.price) : "On request"}</b></div>; })}</div>
          <p className="ad-muted small">“On request” means a pricing line has no rate-card price for that vehicle.</p>
        </Card>
      </div>
    </div>
  </div>;
}

const SITE_IMAGES = ["hero-ladakh", "pangong-lake", "nubra-valley", "khardung-la", "leh-palace", "zanskar-valley"].map(n => `/images/${n}.jpg`);
function PhotoManager({ images, onChange }) {
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState("");
  const [drag, setDrag] = useState(false);
  const fileRef = useRef(null);
  const add = u => u && !images.includes(u) && onChange([...images, u]);
  const move = (i, d) => { const a = [...images]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
  async function upload(files) {
    files = [...files].filter(f => f.type.startsWith("image/")); if (!files.length) return;
    setBusy(true);
    try { const urls = []; for (const f of files) urls.push(await adminApi.uploadImage(f)); onChange([...images, ...urls]); toast(`${urls.length} photo${urls.length > 1 ? "s" : ""} uploaded — save the package to keep them`, "info"); }
    catch (x) { toast(x.message, "error"); } finally { setBusy(false); }
  }
  return <Card title="Photos" sub="The first photo is the cover on the website">
    <div className="ad-photos">
      {images.map((src, i) => <figure key={src} className="ad-photo">
        <img src={src} alt="" />{i === 0 && <span className="ad-cover">Cover</span>}
        <figcaption>
          <IconBtn icon={ChevronLeft} label="Move left" disabled={i === 0} onClick={() => move(i, -1)} />
          <IconBtn icon={ChevronRight} label="Move right" disabled={i === images.length - 1} onClick={() => move(i, 1)} />
          <IconBtn icon={Trash2} label="Remove" tone="danger" onClick={() => onChange(images.filter((_, j) => j !== i))} />
        </figcaption>
      </figure>)}
      <button type="button" className={"ad-drop" + (drag ? " drag" : "")} onClick={() => fileRef.current.click()}
        onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}>
        {busy ? <span className="ad-spin dark" /> : <Upload size={22} />}<b>{busy ? "Uploading…" : "Upload photos"}</b><small>Drag & drop or click<br />JPG, PNG, WEBP · max 5 MB</small>
      </button>
      <input ref={fileRef} type="file" hidden accept="image/jpeg,image/png,image/webp" multiple onChange={e => { upload(e.target.files); e.target.value = ""; }} />
    </div>
    <div className="ad-photo-add">
      <div className="ad-inputwrap"><ImagePlus size={16} /><select value="" onChange={e => add(e.target.value)}><option value="">Add a site photo…</option>
        {SITE_IMAGES.filter(s => !images.includes(s)).map(s => <option key={s} value={s}>{s.split("/").pop().replace(".jpg", "").replace(/-/g, " ")}</option>)}</select></div>
      <div className="ad-inputwrap grow"><Link2 size={16} /><input value={url} onChange={e => setUrl(e.target.value)} placeholder="…or paste an image URL" onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); add(url.trim()); setUrl(""); } }} /></div>
      <Btn variant="secondary" disabled={!url.trim()} onClick={() => { add(url.trim()); setUrl(""); }}>Add URL</Btn>
    </div>
  </Card>;
}

// ====================================================================== routes & pricing
function Routes() {
  const [cats, setCats] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [showHidden, setShowHidden] = useState(false);
  const [vcol, setVcol] = useState("all");
  const [rows, setRows] = useState(null);
  const [editing, setEditing] = useState(null);
  useEffect(() => { api.routeCategories().then(setCats); }, []);
  const cols = vcol === "all" ? VEHICLES : [vcol];
  const load = () => adminApi.routes({ ...(category && { category }), ...(search && { search }) }).then(setRows).catch(x => toast(x.message, "error"));
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [category, search]); // eslint-disable-line react-hooks/exhaustive-deps
  const visible = useMemo(() => rows && rows.filter(r => showHidden || r.is_active), [rows, showHidden]);
  const { slice, pager } = usePaged(visible, 20);
  const fresh = () => ({ code: null, name: "", category_code: category || cats[0]?.code, duration_days: 1, adjustment: null, is_active: true, rates: {} });

  return <>
    <PageHead title="Routes & pricing" sub="Every priced line of the taxi and tempo rate cards. Changing a price updates every package that uses it."
      actions={<Btn icon={Plus} onClick={() => setEditing(fresh())}>New route</Btn>} />
    <Card flush>
      <div className="ad-toolbar">
        <div className="ad-toolbar-left">
          <SearchBox value={search} onChange={setSearch} placeholder="Search routes, e.g. Pangong" />
          <select className="ad-select" value={category} onChange={e => setCategory(e.target.value)} aria-label="Region"><option value="">All regions</option>{cats.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}</select>
        </div>
        <div className="ad-toolbar-right"><Switch checked={showHidden} onChange={setShowHidden} label="Show hidden" /><span className="ad-muted">{visible?.length ?? "…"} routes</span></div>
      </div>
      <div className="ad-toolbar sub"><span className="ad-muted small">Price columns</span>
        <Seg value={vcol} onChange={setVcol} options={[["all", "All vehicles"], ...VEHICLES.map(v => [v, VEHICLE_SHORT[v]])]} /></div>
      {!rows ? <div className="ad-skel-rows">{[1, 2, 3, 4, 5].map(i => <div key={i} className="ad-skel" />)}</div>
        : visible.length === 0 ? <Empty icon={Route} title="No routes found" text="Try another search or region." />
        : <><div className="ad-tablewrap"><table className="ad-table">
          <thead><tr><th>Route</th>{!category && <th>Region</th>}<th className="num">Days</th>
            {vcol === "all" ? cols.map(v => <th key={v} className="num">{VEHICLE_SHORT[v]}<small>one way / return</small></th>)
              : <><th className="num">{VEHICLE_SHORT[vcol]}<small>one way (drop)</small></th><th className="num">{VEHICLE_SHORT[vcol]}<small>return</small></th></>}
            <th className="right" /></tr></thead>
          <tbody>{slice.map(r => <tr key={r.code} className={"click" + (r.is_active ? "" : " dim")} onClick={() => setEditing(r)}>
            <td><b className="ad-trunc wide">{r.name}</b>{(r.adjustment || !r.is_active) && <span className="ad-inline">{r.adjustment && <Badge status={r.adjustment === "deduct" ? "rejected" : "pending"}>{r.adjustment === "deduct" ? "Deduction" : "Add-on"}</Badge>}{!r.is_active && <Badge status="hidden" />}</span>}</td>
            {!category && <td className="muted"><span className="ad-trunc narrow">{r.category_name}</span></td>}<td className="num">{r.duration_days}</td>
            {vcol === "all" ? cols.map(v => <td key={v} className="num price">{r.rates[v] ? <><span>{r.rates[v].drop != null ? formatINR(r.rates[v].drop) : "—"}</span><span>{r.rates[v].return != null ? formatINR(r.rates[v].return) : "—"}</span></> : <span className="muted">—</span>}</td>)
              : <><td className="num"><b>{r.rates[vcol]?.drop != null ? formatINR(r.rates[vcol].drop) : <span className="muted">—</span>}</b></td><td className="num"><b>{r.rates[vcol]?.return != null ? formatINR(r.rates[vcol].return) : <span className="muted">—</span>}</b></td></>}
            <td className="right"><IconBtn icon={Pencil} label="Edit route" onClick={e => { e.stopPropagation(); setEditing(r); }} /></td>
          </tr>)}</tbody></table></div><Pager {...pager} /></>}
    </Card>
    {editing && <RouteDrawer initial={editing} cats={cats} onClose={msg => { setEditing(null); if (msg) { toast(msg); load(); } }} />}
  </>;
}

function RouteDrawer({ initial, cats, onClose }) {
  const [r, setR] = useState(() => ({ ...initial, rates: { ...initial.rates } }));
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const set = (k, v) => setR(x => ({ ...x, [k]: v }));
  const setRate = (v, k, val) => setR(x => ({ ...x, rates: { ...x.rates, [v]: { ...(x.rates[v] || {}), [k]: val === "" ? null : Number(val) } } }));
  async function save() {
    setSaving(true); setErr("");
    const body = { name: r.name, category_code: r.category_code, duration_days: Number(r.duration_days), adjustment: r.adjustment || null, is_active: r.is_active, rates: r.rates };
    try { if (r.code) await adminApi.updateRoute(r.code, body); else await adminApi.createRoute(body); onClose(`Route “${r.name}” saved — package prices updated`); }
    catch (x) { setErr(errText(x)); setSaving(false); }
  }
  async function remove() {
    if (!(await confirmDialog({ title: `Delete “${r.name}”?`, text: "If a package or inquiry uses this route, it is hidden instead of deleted.", confirm: "Delete route", danger: true }))) return;
    const res = await adminApi.deleteRoute(r.code); onClose(`Route ${res.result}`);
  }
  return <Drawer onClose={() => onClose()} title={<div><small className="ad-muted">{r.code ? "Edit route" : "New route"}</small><h2>{r.name || "Untitled route"}</h2></div>}
    footer={<div className="ad-foot-actions">{r.code && <Btn variant="danger-outline" icon={Trash2} onClick={remove}>Delete</Btn>}<span className="grow" />
      <Btn variant="secondary" onClick={() => onClose()}>Cancel</Btn><Btn icon={Save} loading={saving} disabled={!r.name} onClick={save}>Save route</Btn></div>}>
    {err && <div className="ad-alert danger"><AlertCircle size={16} />{err}</div>}
    <div className="ad-form">
      <Field label="Route name" className="span2"><input className="ad-input" value={r.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Diskit-Hunder-Pangong via Shyok in 3 days" /></Field>
      <Field label="Region"><select className="ad-input" value={r.category_code} onChange={e => set("category_code", e.target.value)}>{cats.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}</select></Field>
      <Field label="Duration (days)"><input className="ad-input" type="number" min="1" value={r.duration_days} onChange={e => set("duration_days", e.target.value)} /></Field>
      <Field label="Line type"><select className="ad-input" value={r.adjustment || ""} onChange={e => set("adjustment", e.target.value || null)}><option value="">Normal trip</option><option value="add">Add-on</option><option value="deduct">Deduction</option></select></Field>
      <Field label="Visibility"><Switch checked={r.is_active} onChange={v => set("is_active", v)} label={r.is_active ? "Visible on website" : "Hidden"} /></Field>
    </div>
    <h4 className="ad-sec">Prices per vehicle <small>leave empty if not offered</small></h4>
    <table className="ad-table compact rates"><thead><tr><th>Vehicle</th><th>One way (drop)</th><th>Return</th></tr></thead>
      <tbody>{VEHICLES.map(v => { const Icon = v === "tempo" ? Bus : Car; return <tr key={v}><td><span className="ad-inline"><Icon size={16} className="muted" />{VEHICLE_SHORT[v]}</span></td>
        <td><div className="ad-inputwrap money"><IndianRupee size={14} /><input type="number" min="1" value={r.rates[v]?.drop ?? ""} onChange={e => setRate(v, "drop", e.target.value)} placeholder="—" /></div></td>
        <td><div className="ad-inputwrap money"><IndianRupee size={14} /><input type="number" min="1" value={r.rates[v]?.return ?? ""} onChange={e => setRate(v, "return", e.target.value)} placeholder="—" /></div></td></tr>; })}</tbody></table>
  </Drawer>;
}

// ====================================================================== vehicles
function Vehicles() {
  const [rows, setRows] = useState(null);
  const [orig, setOrig] = useState({});
  const [charges, setCharges] = useState({});
  const [saving, setSaving] = useState(null);
  useEffect(() => {
    adminApi.vehicles().then(r => { setRows(r); setOrig(Object.fromEntries(r.map(v => [v.code, JSON.stringify(v)]))); });
    api.vehicleTypes().then(v => setCharges(Object.fromEntries(v.map(x => [x.code, x.extra_charges]))));
  }, []);
  const set = (i, k, v) => setRows(rs => rs.map((r, j) => j === i ? { ...r, [k]: v } : r));
  async function save(r) {
    setSaving(r.code);
    try { await adminApi.updateVehicle(r.code, { name: r.name, seats: Number(r.seats) }); setOrig(o => ({ ...o, [r.code]: JSON.stringify(r) })); toast(`${r.name} saved`); }
    catch (x) { toast(errText(x), "error"); } finally { setSaving(null); }
  }
  return <>
    <PageHead title="Vehicles" sub="Seats decide how many vehicles a group needs (travellers ÷ seats, rounded up). Prices are set per route." />
    {!rows ? <div className="ad-vgrid">{[1, 2, 3].map(i => <div key={i} className="ad-card ad-skel" style={{ height: 300 }} />)}</div>
      : <div className="ad-vgrid">{rows.map((r, i) => { const Icon = r.seats > 8 ? Bus : Car; const dirty = orig[r.code] !== JSON.stringify(r); return (
        <Card key={r.code} className="ad-vehicle">
          <div className="ad-vehicle-head"><span><Icon size={22} /></span><div><small>{r.code}</small><b>{r.name}</b></div></div>
          <div className="ad-form">
            <Field label="Display name" className="span2"><input className="ad-input" value={r.name} onChange={e => set(i, "name", e.target.value)} /></Field>
            <Field label="Passenger seats"><div className="ad-stepper">
              <button type="button" onClick={() => set(i, "seats", Math.max(1, Number(r.seats) - 1))} aria-label="Fewer seats">−</button><span>{r.seats}</span>
              <button type="button" onClick={() => set(i, "seats", Number(r.seats) + 1)} aria-label="More seats">+</button></div></Field>
            <Field label="Rate card"><span className="ad-muted small">{r.rate_card}</span></Field>
          </div>
          {charges[r.code]?.length > 0 && <><h4 className="ad-sec">Extra charges</h4><ul className="ad-charges">{charges[r.code].map(c => <li key={c.code}><span>{c.label}</span><b>{formatINR(c.amount)}<small> {c.unit}</small></b></li>)}</ul></>}
          <div className="ad-foot-actions"><span className="grow" /><Btn size="sm" icon={dirty ? Save : Check} variant={dirty ? "primary" : "secondary"} disabled={!dirty} loading={saving === r.code} onClick={() => save(r)}>{dirty ? "Save changes" : "Saved"}</Btn></div>
        </Card>); })}</div>}
  </>;
}
