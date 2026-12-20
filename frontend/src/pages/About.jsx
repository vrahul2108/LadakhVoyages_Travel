function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img alt="Ladakh landscape" loading="lazy" decoding="async" className="object-cover" src="/images/hero-ladakh.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Story</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2 mb-6">Born in Ladakh,<span className="text-accent block">Made for Travelers</span></h1>
          <p className="text-white/85 text-lg leading-relaxed">Ladakh Voyages was founded by locals who grew up in the shadows of these majestic mountains. We don&#x27;t just show you Ladakh — we share our home with you.</p>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 text-center border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar h-8 w-8 text-accent mx-auto mb-4" aria-hidden="true">
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
              </svg>
              <p className="text-3xl font-bold text-foreground mb-1">15+</p>
              <p className="text-sm text-muted-foreground">Years of Experience</p>
            </div>
          </div>
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 text-center border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-8 w-8 text-accent mx-auto mb-4" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              <p className="text-3xl font-bold text-foreground mb-1">10,000+</p>
              <p className="text-sm text-muted-foreground">Happy Travelers</p>
            </div>
          </div>
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 text-center border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-8 w-8 text-accent mx-auto mb-4" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <p className="text-3xl font-bold text-foreground mb-1">50+</p>
              <p className="text-sm text-muted-foreground">Unique Destinations</p>
            </div>
          </div>
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 text-center border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award h-8 w-8 text-accent mx-auto mb-4" aria-hidden="true">
                <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                <circle cx="12" cy="8" r="6" />
              </svg>
              <p className="text-3xl font-bold text-foreground mb-1">500+</p>
              <p className="text-sm text-muted-foreground">5-Star Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <img alt="Team at Leh Palace" loading="lazy" decoding="async" className="object-cover" src="/images/leh-palace.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
          </div>
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Since 2010</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">A Journey That Started From Home</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Our story began with a simple idea: to share the Ladakh we know and love with travelers from around the world. As locals who grew up in Leh, we saw many visitors miss out on the real magic of our homeland.</p>
              <p>Founded by Tashi Dorje in 2010, Ladakh Voyages started as a small family operation with just two vehicles. Today, we&#x27;ve grown into a trusted travel partner while staying true to our roots — personal service, local expertise, and genuine hospitality.</p>
              <p>Every member of our team is from Ladakh. We speak the language, understand the culture, and know the roads like the back of our hands. When you travel with us, you&#x27;re not just a tourist — you&#x27;re our guest.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">What We Stand For</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">Our Values</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart h-8 w-8 text-primary" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Authentic Experiences</h3>
            <p className="text-muted-foreground leading-relaxed">We connect you with real Ladakh - its people, culture, and hidden treasures that only locals know.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield h-8 w-8 text-primary" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Safety First</h3>
            <p className="text-muted-foreground leading-relaxed">Your safety is paramount. Well-maintained vehicles, experienced drivers, and 24/7 support.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-8 w-8 text-primary" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Sustainable Tourism</h3>
            <p className="text-muted-foreground leading-relaxed">We promote responsible travel that preserves Ladakh&#x27;s fragile ecosystem for future generations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">The People Behind Your Trip</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">Meet Our Team</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-8 w-8 text-primary" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground text-lg">Tashi Dorje</h3>
              <p className="text-accent text-sm font-medium mb-3">Founder &amp; Lead Guide</p>
              <p className="text-muted-foreground text-sm leading-relaxed">Born and raised in Leh, Tashi has been exploring Ladakh&#x27;s hidden gems for over 25 years.</p>
            </div>
          </div>
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-8 w-8 text-primary" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground text-lg">Rigzin Angmo</h3>
              <p className="text-accent text-sm font-medium mb-3">Operations Manager</p>
              <p className="text-muted-foreground text-sm leading-relaxed">Rigzin ensures every trip runs smoothly, from permits to accommodations.</p>
            </div>
          </div>
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-8 w-8 text-primary" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground text-lg">Stanzin Namgyal</h3>
              <p className="text-accent text-sm font-medium mb-3">Senior Driver &amp; Guide</p>
              <p className="text-muted-foreground text-sm leading-relaxed">With 15 years on Ladakh&#x27;s roads, Stanzin knows every pass and viewpoint.</p>
            </div>
          </div>
          <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 border-0 shadow-md">
            <div data-slot="card-content" className="px-6 pt-8 pb-6 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-8 w-8 text-primary" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground text-lg">Dolma Tsering</h3>
              <p className="text-accent text-sm font-medium mb-3">Customer Experience</p>
              <p className="text-muted-foreground text-sm leading-relaxed">Dolma handles all inquiries and ensures every traveler feels at home.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutCTA() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Ready to Experience Ladakh With Us?</h2>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">Let our local experts create the perfect itinerary for your dream Ladakh adventure.</p>
        <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md has-[&gt;svg]:px-4 bg-accent hover:bg-accent/90 text-accent-foreground px-8" href="/#inquiry">Start Planning<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-5 w-5" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg></a>
      </div>
    </section>
  );
}

export default function About() {

  return <>

    <AboutHero />

    <Stats />

    <Story />

    <Values />

    <Team />

    <AboutCTA />

  </>;
}
