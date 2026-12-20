import { useState } from "react";
import { useScrollY } from "../useScrollY";
import { XIcon } from "./Icons";
const links = [["Home", "/"], ["Destinations", "/destinations"], ["Services", "/services"], ["Homestay", "/homestay/gonay-manor"], ["About Us", "/about"], ["Contact", "/contact"]];
export default function Header({ path = "/" }) {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  const solid = y > 50 || !["/", "/destinations", "/services"].includes(path);
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${solid ? "bg-background/95 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"}`}>
  <div className="container mx-auto px-4">
    <div className="flex items-center justify-between">
      <a className="flex items-center gap-2 group" href="/">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`lucide lucide-mountain h-8 w-8 transition-colors ${solid ? "text-primary" : "text-white"}`}>
          <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
        <span className={`font-serif text-xl font-bold tracking-tight transition-colors ${solid ? "text-foreground" : "text-white"}`}>Ladakh Voyages</span>
      </a>
      <nav className="hidden lg:flex items-center gap-8">
        <a href="/" className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-white"}`}>Home</a>
        <a href="/destinations" className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-white"}`}>Destinations</a>
        <a href="/services" className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-white"}`}>Services</a>
        <a href="/homestay/gonay-manor" className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-white"}`}>Homestay</a>
        <a href="/about" className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-white"}`}>About Us</a>
        <a href="/contact" className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-white"}`}>Contact</a>
      </nav>
      <div className="hidden lg:flex items-center gap-3">
        <a href="tel:+91807732610" data-slot="button" className={`inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:text-accent-foreground dark:hover:bg-accent/50 h-8 rounded-md px-3 has-[>svg]:px-2.5 gap-2 ${solid ? "text-foreground hover:text-primary" : "text-white hover:bg-white/10"}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-4 w-4" aria-hidden="true">
            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
          </svg>
          <span>+91 8077326013</span>
        </a>
        <a data-slot="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">Get Quote</a>
      </div>
      <button className="lg:hidden p-2" aria-label="Toggle menu" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-navigation">
        {open ? <XIcon className={solid ? "h-6 w-6 text-foreground" : "h-6 w-6 text-white"} /> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={solid ? "h-6 w-6 text-foreground" : "h-6 w-6 text-white"} aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16" /></svg>}
      </button>
    </div>
    {open && <div id="mobile-navigation" className="lg:hidden absolute top-full left-0 right-0 bg-background shadow-lg border-t"><nav className="container mx-auto px-4 py-4 flex flex-col gap-2" aria-label="Mobile navigation">{links.map(([label, href]) => <a key={href} href={href} className="px-4 py-3 text-foreground hover:bg-muted rounded-lg transition-colors" onClick={() => setOpen(false)}>{label}</a>)}<div className="pt-4 border-t mt-2 flex flex-col gap-2"><a href="tel:+919876543210" className="border rounded-md px-4 py-2 text-center">+91 98765 43210</a><a href="/#inquiry" onClick={() => setOpen(false)} className="bg-accent text-accent-foreground rounded-md px-4 py-2 text-center">Get Quote</a></div></nav></div>}
  </div>
</header>
  );
}
