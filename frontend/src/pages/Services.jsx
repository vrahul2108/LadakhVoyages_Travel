import { services } from './servicesData';

function ServiceIcon({ id, className }) {
  switch (id) {
    case "tours": return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-map-pin ${className}`} aria-hidden="true">
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>;
    case "rentals": return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-car ${className}`} aria-hidden="true">
  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
  <circle cx="7" cy="17" r="2" />
  <path d="M9 17h6" />
  <circle cx="17" cy="17" r="2" />
</svg>;
    case "bike-tours": return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-bike ${className}`} aria-hidden="true">
  <circle cx="18.5" cy="17.5" r="3.5" />
  <circle cx="5.5" cy="17.5" r="3.5" />
  <circle cx="15" cy="5" r="1" />
  <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
</svg>;
    case "hotels": return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-hotel ${className}`} aria-hidden="true">
  <path d="M10 22v-6.57" />
  <path d="M12 11h.01" />
  <path d="M12 7h.01" />
  <path d="M14 15.43V22" />
  <path d="M15 16a5 5 0 0 0-6 0" />
  <path d="M16 11h.01" />
  <path d="M16 7h.01" />
  <path d="M8 11h.01" />
  <path d="M8 7h.01" />
  <rect x="4" y="2" width="16" height="20" rx="2" />
</svg>;
    case "transfers": return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-plane ${className}`} aria-hidden="true">
  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
</svg>;
    case "permits": return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-file-text ${className}`} aria-hidden="true">
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>;
    default: return null;
  }
}

function ServicesHero() {
  return (<section className="relative pt-32 pb-20 bg-primary overflow-hidden">
  <div className="absolute inset-0 opacity-20">
    <img alt="Ladakh roads" loading="lazy" decoding="async" className="object-cover" src="/images/hero-ladakh.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
  </div>
  <div className="container mx-auto px-4 relative z-10">
    <div className="max-w-3xl">
      <span className="text-accent font-semibold text-sm uppercase tracking-wider">What We Offer</span>
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2 mb-6">Our Services</h1>
      <p className="text-white/85 text-lg leading-relaxed">From planning your perfect itinerary to ensuring you have the right permits, we handle everything so you can focus on creating memories.</p>
    </div>
  </div>
</section>);
}

function ServiceNavigation() {
  return <section className="py-8 bg-secondary sticky top-0 z-30 shadow-sm service-navigation">
    <div className="container mx-auto px-4">
      <nav aria-label="Service categories" className="flex flex-wrap items-center justify-center gap-4">
        {services.map(service => <a key={service.id} href={`/services#${service.id}`} aria-label={service.title} className="flex items-center gap-2 px-4 py-2 rounded-full bg-background hover:bg-accent hover:text-accent-foreground transition-colors text-sm font-medium">
          <ServiceIcon id={service.id} className="h-4 w-4"/><span className="hidden sm:inline">{service.label}</span>
        </a>)}
      </nav>
    </div>
  </section>;
}

function ServiceDetail({ service, reverse }) {
  return <div id={service.id} className="scroll-mt-32 service-anchor">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ${reverse ? 'lg:order-2' : ''}`}>
        <img alt={service.title} loading="lazy" decoding="async" className="object-cover" src={service.image} style={{position:'absolute',height:'100%',width:'100%',inset:0,color:'transparent'}}/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"/>
        <div className="absolute bottom-6 left-6"><div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center"><ServiceIcon id={service.id} className="h-7 w-7 text-accent-foreground"/></div></div>
      </div>
      <div className={reverse ? 'lg:order-1' : ''}>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">{service.title}</h2>
        <p className="text-lg text-accent font-medium mb-4">{service.subtitle}</p>
        <p className="text-muted-foreground leading-relaxed mb-8">{service.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {service.features.map(feature => <div className="flex items-center gap-3" key={feature}><div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-3 w-3 text-accent" aria-hidden="true">
  <path d="M20 6 9 17l-5-5" />
</svg></div><span className="text-sm text-foreground">{feature}</span></div>)}
        </div>
        <div className="flex flex-wrap gap-4"><a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 bg-accent hover:bg-accent/90 text-accent-foreground" href="/#inquiry">
  Enquire Now
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
</a><a href="tel:+919876543210" data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 px-4 py-2 has-[&gt;svg]:px-3">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone mr-2 h-4 w-4" aria-hidden="true">
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </svg>
  Call Us
</a></div>
      </div>
    </div>
  </div>;
}

function ServiceList() {
  return <section className="py-20 bg-background"><div className="container mx-auto px-4"><div className="space-y-24">
    {services.map((service,index) => <ServiceDetail key={service.id} service={service} reverse={index % 2 === 1}/>)}
  </div></div></section>;
}

function ServicesCTA() {
  return (<section className="py-20 bg-primary text-primary-foreground">
  <div className="container mx-auto px-4 text-center">
    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Need a Custom Package?</h2>
    <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">Can&#x27;t find exactly what you&#x27;re looking for? Let us create a bespoke travel package tailored to your specific needs.</p>
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md has-[&gt;svg]:px-4 bg-accent hover:bg-accent/90 text-accent-foreground px-8" href="/#inquiry">
        Get Custom Quote
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-5 w-5" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </a>
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-10 rounded-md px-6 has-[&gt;svg]:px-4 bg-white/10 border-white/30 text-white hover:bg-white/20">Chat on WhatsApp</a>
    </div>
  </div>
</section>);
}

export default function Services() {
  return <><ServicesHero/><ServiceNavigation/><ServiceList/><ServicesCTA/></>;
}
