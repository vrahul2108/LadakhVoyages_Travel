import DemoForm from "../components/DemoForm";

import { useState } from "react";

import GalleryLightbox from "../components/GalleryLightbox";

const galleryImages = [{"src": "/images/gonay-manor/exterior.jpg", "alt": "Gonay Manor Exterior View"}, {"src": "/images/gonay-manor/room.jpg", "alt": "Comfortable Room Interior"}, {"src": "/images/gonay-manor/deluxe-room.jpg", "alt": "Deluxe Balcony Room"}, {"src": "/images/gonay-manor/dining.jpg", "alt": "Dining Area"}, {"src": "/images/gonay-manor/common-area.jpg", "alt": "Common Seating Area"}, {"src": "/images/gonay-manor/mountain-view.jpg", "alt": "Mountain View from Property"}, {"src": "/images/gonay-manor/parking.jpg", "alt": "Parking Area"}, {"src": "/images/gonay-manor/balcony.jpg", "alt": "Balcony View"}];

function HomestayHero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img alt="Gonay Manor Homestay Exterior" decoding="async" className="object-cover" src="/images/gonay-manor/exterior.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house h-4 w-4" aria-hidden="true">
            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
            <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
          <span className="text-sm font-medium">Homestay &amp; Guesthouse</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Gonay Manor Homestay in Leh</h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 text-pretty">A warm and comfortable homestay on Karzu Road, located close to Leh Main Market and major attractions.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/homestay/gonay-manor#booking" data-slot="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[&gt;svg]:px-4 bg-accent hover:bg-accent/90 text-accent-foreground gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar h-5 w-5" aria-hidden="true">
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
            </svg>Book Your Stay</a>
          <a href="https://wa.me/919876543210?text=Hi!%20I%20would%20like%20to%20inquire%20about%20booking%20a%20stay%20at%20Gonay%20Manor%20Homestay%20in%20Leh." target="_blank" rel="noopener noreferrer" data-slot="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-10 rounded-md px-6 has-[&gt;svg]:px-4 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle h-5 w-5" aria-hidden="true">
              <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
            </svg>Send Inquiry</a>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/80">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-sm">Karzu Road, Leh</span>
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-4 w-4 fill-accent text-accent" aria-hidden="true">
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
            </svg>
            <span className="text-sm">Highly Rated</span>
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-4 w-4" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <path d="M16 3.128a4 4 0 0 1 0 7.744" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <circle cx="9" cy="7" r="4" />
            </svg>
            <span className="text-sm">Family-Run</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}

function Breadcrumb() {
  return (
    <div className="bg-muted py-3">
      <div className="container mx-auto px-4">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <a className="hover:text-primary transition-colors" href="/">Home</a>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-4 w-4" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
          <span className="text-foreground font-medium">Gonay Manor Homestay</span>
        </nav>
      </div>
    </div>
  );
}

function Welcome() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">Welcome to Gonay Manor</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">Gonay Manor is a popular homestay and guesthouse located on Karzu Road in Leh, Ladakh. Situated approximately 1.2 km from the city centre, it is within walking distance of Leh Main Market and other major attractions in Leh.</p>
            <p className="text-muted-foreground leading-relaxed mb-8">It is ideal for solo travelers, bikers, families, couples, and guests looking for a peaceful stay with local hospitality. With around 10 comfortable rooms across different categories, we ensure every guest finds their perfect accommodation.</p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bed h-5 w-5 text-primary" aria-hidden="true">
                  <path d="M2 4v16" />
                  <path d="M2 8h18a2 2 0 0 1 2 2v10" />
                  <path d="M2 17h20" />
                  <path d="M6 8v9" />
                </svg>
                <span className="text-sm font-medium">~10 Rooms</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-5 w-5 text-primary" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-sm font-medium">1.2 km from Center</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-5 w-5 text-primary" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
                <span className="text-sm font-medium">Family Run</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <img alt="Gonay Manor Common Area" loading="lazy" decoding="async" className="object-cover" src="/images/gonay-manor/common-area.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Accommodations() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Our Accommodations</h2>
          <p className="text-muted-foreground">Choose from our range of comfortable rooms to suit every budget and preference</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative aspect-[4/3]">
              <img alt="Economy Rooms" loading="lazy" decoding="async" className="object-cover" src="/images/gonay-manor/room.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            </div>
            <div data-slot="card-content" className="p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bed h-6 w-6 text-primary" aria-hidden="true">
                  <path d="M2 4v16" />
                  <path d="M2 8h18a2 2 0 0 1 2 2v10" />
                  <path d="M2 17h20" />
                  <path d="M6 8v9" />
                </svg>
              </div>
              <h3 className="font-semibold text-xl text-foreground mb-3">Economy Rooms</h3>
              <p className="text-muted-foreground text-sm mb-4">For solo travelers, backpackers, and bikers looking for a comfortable and budget-friendly stay.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Clean &amp; Comfortable</li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Budget-Friendly</li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Essential Amenities</li>
              </ul>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative aspect-[4/3]">
              <img alt="Standard Rooms" loading="lazy" decoding="async" className="object-cover" src="/images/gonay-manor/room.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            </div>
            <div data-slot="card-content" className="p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house h-6 w-6 text-primary" aria-hidden="true">
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-xl text-foreground mb-3">Standard Rooms</h3>
              <p className="text-muted-foreground text-sm mb-4">Ideal for small groups and travelers who want a clean, simple, and peaceful room.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Spacious Layout</li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Peaceful Environment</li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Daily Housekeeping</li>
              </ul>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative aspect-[4/3]">
              <img alt="Deluxe Rooms with Balcony" loading="lazy" decoding="async" className="object-cover" src="/images/gonay-manor/deluxe-room.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            </div>
            <div data-slot="card-content" className="p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-6 w-6 text-primary" aria-hidden="true">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
              </div>
              <h3 className="font-semibold text-xl text-foreground mb-3">Deluxe Rooms with Balcony</h3>
              <p className="text-muted-foreground text-sm mb-4">Perfect for families and couples looking for extra comfort, seating space, and scenic views.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Private Balcony</li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Mountain Views</li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Seating Area</li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full bg-accent" />Premium Bedding</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Amenities &amp; Services</h2>
          <p className="text-muted-foreground">Everything you need for a comfortable and memorable stay</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wifi h-7 w-7 text-primary" aria-hidden="true">
                <path d="M12 20h.01" />
                <path d="M2 8.82a15 15 0 0 1 20 0" />
                <path d="M5 12.859a10 10 0 0 1 14 0" />
                <path d="M8.5 16.429a5 5 0 0 1 7 0" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">Free Wi-Fi</span>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-car h-7 w-7 text-primary" aria-hidden="true">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">Free Parking</span>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-7 w-7 text-primary" aria-hidden="true">
                <path d="M12 6v6l4 2" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">24-Hour Room Service</span>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap h-7 w-7 text-primary" aria-hidden="true">
                <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">Power Backup</span>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils-crossed h-7 w-7 text-primary" aria-hidden="true">
                <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
                <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" />
                <path d="m2.1 21.8 6.4-6.3" />
                <path d="m19 5-7 7" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">Kitchenette in Selected Rooms</span>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sofa h-7 w-7 text-primary" aria-hidden="true">
                <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
                <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />
                <path d="M4 18v2" />
                <path d="M20 18v2" />
                <path d="M12 4v9" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">Seating Area in Selected Rooms</span>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils-crossed h-7 w-7 text-primary" aria-hidden="true">
                <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
                <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" />
                <path d="m2.1 21.8 6.4-6.3" />
                <path d="m19 5-7 7" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">Fresh Home-Style Meals</span>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-7 w-7 text-primary" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <span className="text-sm font-medium text-foreground">Local Travel Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dining() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl order-2 lg:order-1">
            <img alt="Fresh Home-Style Meals at Gonay Manor" loading="lazy" decoding="async" className="object-cover" src="/images/gonay-manor/dining.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-accent text-sm font-medium mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils-crossed h-4 w-4" aria-hidden="true">
                <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
                <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" />
                <path d="m2.1 21.8 6.4-6.3" />
                <path d="m19 5-7 7" />
              </svg>Dining</div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">Fresh Customised Meals</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">Guests can enjoy freshly prepared customised meals made by the on-site cook. The food is simple, homely, and prepared as per guest preferences.</p>
            <p className="text-muted-foreground leading-relaxed">Guests often appreciate the warm hospitality of the owner, fondly known as<span className="text-primary font-semibold"> Kaka</span>, along with the quality of food and personal care.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>Location</div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Located on Karzu Road, Leh</h2>
          <p className="text-muted-foreground">Gonay Manor is located around 1.2 km from Leh city centre, making it convenient for guests to visit Leh Main Market, cafes, monasteries, local attractions, and transport points.</p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13025.547474795387!2d77.57!3d34.16!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38fdfef1c8c6a0e5%3A0x21e17d6ef49e2ad7!2sLeh%2C%20Ladakh!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin" width="100%" height="400" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Gonay Manor Location Map" style={{"border": "0px"}} sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" />
        </div>
      </div>
    </section>
  );
}

function PhotoGallery({ onOpen }) {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Photo Gallery</h2>
          <p className="text-muted-foreground">Take a visual tour of Gonay Manor and its surroundings</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Gonay Manor Exterior View" onClick={() => onOpen("/images/gonay-manor/exterior.jpg")}>
            <img alt="Gonay Manor Exterior View" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/exterior.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Comfortable Room Interior" onClick={() => onOpen("/images/gonay-manor/room.jpg")}>
            <img alt="Comfortable Room Interior" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/room.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Deluxe Balcony Room" onClick={() => onOpen("/images/gonay-manor/deluxe-room.jpg")}>
            <img alt="Deluxe Balcony Room" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/deluxe-room.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Dining Area" onClick={() => onOpen("/images/gonay-manor/dining.jpg")}>
            <img alt="Dining Area" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/dining.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Common Seating Area" onClick={() => onOpen("/images/gonay-manor/common-area.jpg")}>
            <img alt="Common Seating Area" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/common-area.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Mountain View from Property" onClick={() => onOpen("/images/gonay-manor/mountain-view.jpg")}>
            <img alt="Mountain View from Property" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/mountain-view.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Parking Area" onClick={() => onOpen("/images/gonay-manor/parking.jpg")}>
            <img alt="Parking Area" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/parking.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
          <button className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer" type="button" aria-label="View Balcony View" onClick={() => onOpen("/images/gonay-manor/balcony.jpg")}>
            <img alt="Balcony View" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" src="/images/gonay-manor/balcony.jpg" style={{"position": "absolute", "height": "100%", "width": "100%", "inset": "0px", "color": "transparent"}} />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

function WhyStay() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Why Stay at Gonay Manor</h2>
          <p className="text-muted-foreground">Experience the best of Ladakhi hospitality</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
            <div data-slot="card-content" className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 text-accent" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <span className="text-foreground font-medium">Peaceful location in Leh</span>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
            <div data-slot="card-content" className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 text-accent" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <span className="text-foreground font-medium">Walking distance to Leh Main Market</span>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
            <div data-slot="card-content" className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 text-accent" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <span className="text-foreground font-medium">Suitable for solo travelers, bikers, couples, and families</span>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
            <div data-slot="card-content" className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 text-accent" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <span className="text-foreground font-medium">Warm local hospitality</span>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
            <div data-slot="card-content" className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 text-accent" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <span className="text-foreground font-medium">Fresh home-style food</span>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
            <div data-slot="card-content" className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 text-accent" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <span className="text-foreground font-medium">Comfortable rooms across budget categories</span>
            </div>
          </div>
          <div data-slot="card" className="text-card-foreground flex flex-col gap-6 rounded-xl py-6 bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
            <div data-slot="card-content" className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 text-accent" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <span className="text-foreground font-medium">Travel and permit support available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="booking" className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Book Your Stay at Gonay Manor</h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-8">Ready to experience authentic Ladakhi hospitality? Fill out the form and we will get back to you with availability and rates.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-5 w-5" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                <a href="tel:+919876543210" className="hover:underline">+91 98765 43210</a>
              </div>
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-5 w-5" aria-hidden="true">
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
                <a href="mailto:gonaymanor@ladakhvoyages.com" className="hover:underline">gonaymanor@ladakhvoyages.com</a>
              </div>
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-5 w-5" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Karzu Road, Leh, Ladakh 194101</span>
              </div>
            </div>
            <div className="mt-8">
              <a href="https://wa.me/919876543210?text=Hi!%20I%20would%20like%20to%20inquire%20about%20booking%20a%20stay%20at%20Gonay%20Manor%20Homestay%20in%20Leh." target="_blank" rel="noopener noreferrer" data-slot="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[&gt;svg]:px-4 bg-white text-primary hover:bg-white/90 gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle h-5 w-5" aria-hidden="true">
                  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                </svg>Chat on WhatsApp for Booking</a>
            </div>
          </div>
          <div data-slot="card" className="flex flex-col gap-6 rounded-xl border py-6 bg-white text-foreground shadow-2xl">
            <div data-slot="card-content" className="p-8">
              <DemoForm className="space-y-5" kind="stay">
                <h3 className="font-semibold text-xl mb-4">Send Stay Inquiry</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-fullname">Full Name *</label>
                    <input data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive" id="gm-fullname" placeholder="Your full name" required name="fullname" />
                  </div>
                  <div className="space-y-2">
                    <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-mobile">Mobile Number *</label>
                    <input data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive" id="gm-mobile" placeholder="+91 98765 43210" required type="tel" name="mobile" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-email">Email</label>
                  <input data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive" id="gm-email" placeholder="your@email.com" type="email" name="email" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-checkin">Check-in Date *</label>
                    <input data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive" id="gm-checkin" required type="date" name="checkin" />
                  </div>
                  <div className="space-y-2">
                    <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-checkout">Check-out Date *</label>
                    <input data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive" id="gm-checkout" required type="date" name="checkout" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-guests">Number of Guests *</label>
                    <select required name="guests" id="gm-guests" className="border-input h-9 rounded-md border px-3 py-1 text-sm bg-background shadow-xs w-full clone-select" defaultValue="">
                      <option value="">Select guests</option>
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6+">6+ Guests</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-roomtype">Room Type Preference</label>
                    <select name="roomtype" id="gm-roomtype" className="border-input h-9 rounded-md border px-3 py-1 text-sm bg-background shadow-xs w-full clone-select" defaultValue="">
                      <option value="">Select room type</option>
                      <option value="economy">Economy Room</option>
                      <option value="standard">Standard Room</option>
                      <option value="deluxe">Deluxe Room with Balcony</option>
                      <option value="any">No Preference</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="gm-requests">Special Request / Meal Preference</label>
                  <textarea data-slot="textarea" className="border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm" id="gm-requests" name="requests" placeholder="Any dietary requirements, special requests, or questions..." rows="3" />
                </div>
                <button data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[&gt;svg]:px-3 w-full bg-accent hover:bg-accent/90 text-accent-foreground" type="submit">Send Stay Inquiry</button>
              </DemoForm>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Homestay() {

  const [selected, setSelected] = useState(null);

  return <>

    <HomestayHero />

    <Breadcrumb />

    <Welcome />

    <Accommodations />

    <Amenities />

    <Dining />

    <Location />

    <PhotoGallery onOpen={src => setSelected(galleryImages.findIndex(image => image.src === src))} />

    <WhyStay />

    <Booking />

    <GalleryLightbox images={galleryImages} selected={selected} onChange={setSelected} />

  </>;
}
