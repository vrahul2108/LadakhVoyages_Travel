export default function DestinationsSection() {

  return (
    <section id="destinations" className="py-20 bg-secondary">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <span className="text-accent font-semibold text-sm uppercase tracking-wider">Explore Ladakh</span>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Popular Destinations</h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">From pristine lakes to ancient monasteries, discover the most breathtaking places in the Land of High Passes</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <a className="group relative overflow-hidden rounded-xl aspect-[4/5] block" href="/destinations#leh">
        <img alt="Leh" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/leh-palace.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Where Culture Meets Adventure</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Leh</h3>
          <p className="text-white/80 text-sm line-clamp-2 mb-4">Explore ancient monasteries, bustling markets, and the historic Leh Palace in the heart of Ladakh.</p>
          <div className="flex items-center text-accent font-semibold text-sm group-hover:underline">Explore Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg></div>
        </div>
      </a>
      <a className="group relative overflow-hidden rounded-xl aspect-[4/5] block" href="/destinations#nubra-valley">
        <img alt="Nubra Valley" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/nubra-valley.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>The Valley of Flowers</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Nubra Valley</h3>
          <p className="text-white/80 text-sm line-clamp-2 mb-4">Discover Diskit Monastery, double-humped camels at Hunder sand dunes, and the remote village of Turtuk.</p>
          <div className="flex items-center text-accent font-semibold text-sm group-hover:underline">Explore Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg></div>
        </div>
      </a>
      <a className="group relative overflow-hidden rounded-xl aspect-[4/5] block" href="/destinations#pangong-lake">
        <img alt="Pangong Lake" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/pangong-lake.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Colors That Change With Time</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Pangong Lake</h3>
          <p className="text-white/80 text-sm line-clamp-2 mb-4">Witness the magical color-changing lake that spans India and Tibet, set against dramatic mountain backdrops.</p>
          <div className="flex items-center text-accent font-semibold text-sm group-hover:underline">Explore Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg></div>
        </div>
      </a>
      <a className="group relative overflow-hidden rounded-xl aspect-[4/5] block" href="/destinations#khardung-la">
        <img alt="Khardung La" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/khardung-la.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>World's Highest Motorable Pass</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Khardung La</h3>
          <p className="text-white/80 text-sm line-clamp-2 mb-4">Conquer one of the world's highest motorable roads at 17,582 ft with breathtaking panoramic views.</p>
          <div className="flex items-center text-accent font-semibold text-sm group-hover:underline">Explore Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg></div>
        </div>
      </a>
      <a className="group relative overflow-hidden rounded-xl aspect-[4/5] block" href="/destinations#zanskar-valley">
        <img alt="Zanskar Valley" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/zanskar-valley.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>The Hidden Kingdom</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Zanskar Valley</h3>
          <p className="text-white/80 text-sm line-clamp-2 mb-4">Experience the remote wilderness, ancient monasteries, and the famous frozen river trek in winter.</p>
          <div className="flex items-center text-accent font-semibold text-sm group-hover:underline">Explore Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg></div>
        </div>
      </a>
      <a className="group relative overflow-hidden rounded-xl aspect-[4/5] block" href="/destinations#hanle">
        <img alt="Hanle" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/hero-ladakh.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Gateway to the Stars</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Hanle</h3>
          <p className="text-white/80 text-sm line-clamp-2 mb-4">Visit one of the world's highest astronomical observatories and experience pristine night skies.</p>
          <div className="flex items-center text-accent font-semibold text-sm group-hover:underline">Explore Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg></div>
        </div>
      </a>
    </div>
    <div className="text-center mt-12">
      <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-10 rounded-md px-6 has-[>svg]:px-4" href="/destinations">View All Destinations<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-5 w-5" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg></a>
    </div>
  </div>
</section>
  );
}
