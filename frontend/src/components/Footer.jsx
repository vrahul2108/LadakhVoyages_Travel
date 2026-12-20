export default function Footer() {

  return (
    <footer className="bg-foreground text-background">
  <div className="container mx-auto px-4 py-16">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      <div className="lg:col-span-1">
        <a className="flex items-center gap-2 mb-5" href="/">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mountain h-8 w-8 text-accent" aria-hidden="true">
            <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
          </svg>
          <span className="font-serif text-xl font-bold">Ladakh Voyages</span>
        </a>
        <p className="text-background/70 text-sm leading-relaxed mb-6">Your trusted local partner for authentic Ladakh experiences. Based in Leh, we bring you closer to the heart of the Himalayas.</p>
        <div className="flex gap-4">
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram h-5 w-5" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="Facebook">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook h-5 w-5" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="YouTube">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube h-5 w-5" aria-hidden="true">
              <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
              <path d="m10 15 5-3-5-3z" />
            </svg>
          </a>
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-lg mb-5">Quick Links</h4>
        <ul className="space-y-3">
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/">Home</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/destinations">Destinations</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/services">Services</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/about">About Us</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/contact">Contact</a>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-lg mb-5">Destinations</h4>
        <ul className="space-y-3">
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/destinations#leh">Leh</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/destinations#nubra-valley">Nubra Valley</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/destinations#pangong-lake">Pangong Lake</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/destinations#khardung-la">Khardung La</a>
          </li>
          <li>
            <a className="text-background/70 hover:text-accent transition-colors text-sm" href="/destinations#zanskar-valley">Zanskar Valley</a>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-lg mb-5">Contact Us</h4>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-background/70 text-sm">Fort Road, Near Leh Market<br />Leh, Ladakh 194101</span>
          </li>
          <li>
            <a href="tel:+919876543210" className="flex items-center gap-3 text-background/70 hover:text-accent transition-colors text-sm"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-5 w-5 text-accent shrink-0" aria-hidden="true">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>+91 98765 43210</a>
          </li>
          <li>
            <a href="mailto:info@ladakhvoyages.com" className="flex items-center gap-3 text-background/70 hover:text-accent transition-colors text-sm"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-5 w-5 text-accent shrink-0" aria-hidden="true">
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>info@ladakhvoyages.com</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
  <div className="border-t border-background/10">
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/60">
        <p>{"© "}2026{" Ladakh Voyages. All rights reserved."}</p>
        <div className="flex gap-6">
          <a className="hover:text-accent transition-colors" href="/privacy">Privacy Policy</a>
          <a className="hover:text-accent transition-colors" href="/terms">Terms of Service</a>
        </div>
      </div>
    </div>
  </div>
</footer>
  );
}
