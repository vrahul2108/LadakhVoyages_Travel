function DestinationHero() {
  return (
    <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img alt="Pangong Lake" loading="lazy" decoding="async" className="object-cover" src="/images/pangong-lake.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Explore Ladakh</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2 mb-6">Destinations</h1>
          <p className="text-white/85 text-lg leading-relaxed">From pristine high-altitude lakes to ancient monasteries perched on cliff edges, discover the most breathtaking places in the Land of High Passes.</p>
        </div>
      </div>
    </section>
  );
}

function DestinationList() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="space-y-16">
          <div id="leh" className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img alt="Leh" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 hover:scale-105" src="/images/leh-palace.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-4 w-4 text-primary" aria-hidden="true">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
                <span className="text-sm font-medium text-foreground">3,500m</span>
              </div>
            </div>
            <div className="">
              <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Where Culture Meets Adventure</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Leh</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">The heart of Ladakh, Leh is a treasure trove of ancient monasteries, bustling markets, and the iconic Leh Palace perched on a hilltop. Experience the perfect blend of Tibetan Buddhist culture and modern amenities.</p>
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Leh Palace</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Shanti Stupa</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Hall of Fame Museum</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Old Town Markets</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-4 w-4" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span>Best Time: </span>
                  <span className="font-medium text-foreground">May - September</span>
                </div>
              </div>
              <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">Plan a Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg></a>
            </div>
          </div>
          <div id="nubra-valley" className="grid lg:grid-cols-2 gap-8 items-center lg:flex-row-reverse">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl lg:order-2">
              <img alt="Nubra Valley" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 hover:scale-105" src="/images/nubra-valley.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-4 w-4 text-primary" aria-hidden="true">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
                <span className="text-sm font-medium text-foreground">3,048m</span>
              </div>
            </div>
            <div className="lg:order-1">
              <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>The Valley of Flowers</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Nubra Valley</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">Cross the mighty Khardung La to reach this stunning valley known for its sand dunes, double-humped Bactrian camels, and ancient monasteries. Don&#x27;t miss the charming villages of Hunder and Turtuk.</p>
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Diskit Monastery</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Hunder Sand Dunes</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Turtuk Village</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Bactrian Camels</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-4 w-4" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span>Best Time: </span>
                  <span className="font-medium text-foreground">June - September</span>
                </div>
              </div>
              <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">Plan a Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg></a>
            </div>
          </div>
          <div id="pangong-lake" className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img alt="Pangong Lake" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 hover:scale-105" src="/images/pangong-lake.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-4 w-4 text-primary" aria-hidden="true">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
                <span className="text-sm font-medium text-foreground">4,350m</span>
              </div>
            </div>
            <div className="">
              <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Colors That Change With Time</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Pangong Lake</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">Witness the magical Pangong Tso, a high-altitude lake that changes colors from azure to turquoise throughout the day. Spanning India and Tibet, this 134km lake is one of the most photographed spots in Ladakh.</p>
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Color-changing Waters</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Merak Village</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Camping by the Lake</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Sunrise Views</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-4 w-4" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span>Best Time: </span>
                  <span className="font-medium text-foreground">May - September</span>
                </div>
              </div>
              <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">Plan a Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg></a>
            </div>
          </div>
          <div id="khardung-la" className="grid lg:grid-cols-2 gap-8 items-center lg:flex-row-reverse">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl lg:order-2">
              <img alt="Khardung La" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 hover:scale-105" src="/images/khardung-la.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-4 w-4 text-primary" aria-hidden="true">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
                <span className="text-sm font-medium text-foreground">5,359m</span>
              </div>
            </div>
            <div className="lg:order-1">
              <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>One of the Highest Motorable Roads</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Khardung La</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">Experience the thrill of crossing one of the world&#x27;s highest motorable passes at 17,582 feet. The views from the top are absolutely breathtaking, with snow-capped peaks stretching to the horizon.</p>
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Panoramic Views</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Photo Point</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Hot Chai Stop</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Snow (Year-round)</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-4 w-4" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span>Best Time: </span>
                  <span className="font-medium text-foreground">May - October</span>
                </div>
              </div>
              <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">Plan a Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg></a>
            </div>
          </div>
          <div id="zanskar-valley" className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img alt="Zanskar Valley" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 hover:scale-105" src="/images/zanskar-valley.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-4 w-4 text-primary" aria-hidden="true">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
                <span className="text-sm font-medium text-foreground">3,500m - 4,000m</span>
              </div>
            </div>
            <div className="">
              <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>The Hidden Kingdom</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Zanskar Valley</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">One of the most remote and pristine valleys in Ladakh, Zanskar offers dramatic landscapes, ancient Buddhist monasteries, and the famous Chadar Trek on the frozen Zanskar River in winter.</p>
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Phugtal Monastery</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Zanskar River</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Chadar Trek</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Remote Villages</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-4 w-4" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span>Best Time: </span>
                  <span className="font-medium text-foreground">July - September / January (Chadar)</span>
                </div>
              </div>
              <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">Plan a Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg></a>
            </div>
          </div>
          <div id="hanle" className="grid lg:grid-cols-2 gap-8 items-center lg:flex-row-reverse">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl lg:order-2">
              <img alt="Hanle" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 hover:scale-105" src="/images/hero-ladakh.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-4 w-4 text-primary" aria-hidden="true">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
                <span className="text-sm font-medium text-foreground">4,500m</span>
              </div>
            </div>
            <div className="lg:order-1">
              <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Gateway to the Stars</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Hanle</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">Home to one of the world&#x27;s highest astronomical observatories, Hanle offers some of the clearest night skies on Earth. The remote location and minimal light pollution make it a stargazer&#x27;s paradise.</p>
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Hanle Observatory</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Stargazing</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Hanle Monastery</span>
                  <span className="px-3 py-1 bg-secondary rounded-full text-sm text-secondary-foreground">Wildlife Spotting</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-4 w-4" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span>Best Time: </span>
                  <span className="font-medium text-foreground">May - September</span>
                </div>
              </div>
              <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">Plan a Trip<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DestinationCTA() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">Can&#x27;t Decide Where to Go?</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">Let our local experts help you create the perfect itinerary that covers all your dream destinations.</p>
        <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md has-[&gt;svg]:px-4 bg-accent hover:bg-accent/90 text-accent-foreground px-8" href="/#inquiry">Get Custom Itinerary<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-5 w-5" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg></a>
      </div>
    </section>
  );
}

export default function Destinations() {

  return <>

    <DestinationHero />

    <DestinationList />

    <DestinationCTA />

  </>;
}
