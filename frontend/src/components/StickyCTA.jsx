import { useScrollY } from "../useScrollY";
export default function StickyCTA() {
  const y = useScrollY();
  return (
    <>
<div className={`fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t shadow-lg z-40 transform transition-transform duration-300 lg:hidden ${y > 500 ? "translate-y-0" : "translate-y-full"}`} aria-hidden={y <= 500}>
  <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
    <div className="flex-1">
      <p className="text-sm font-medium text-foreground">Plan your Ladakh trip</p>
      <p className="text-xs text-muted-foreground">Get personalized quotes</p>
    </div>
    <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[>svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground shrink-0" href="/#inquiry" tabIndex={y > 500 ? 0 : -1}>Get Quote</a>
  </div>
</div>
<button aria-label="Back to top" className={`clone-back-top fixed bottom-24 right-6 w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-40 lg:bottom-6 ${y > 1500 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`} aria-hidden={y <= 1500} type="button" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})} tabIndex={y > 1500 ? 0 : -1}>
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up h-5 w-5" aria-hidden="true">
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </svg>
</button>
</>
  );
}
