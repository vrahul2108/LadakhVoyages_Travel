import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import StickyCTA from './components/StickyCTA';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import About from './pages/About';
import Contact from './pages/Contact';
import Homestay from './pages/Homestay';
import Services from './pages/Services';
import NotFound from './pages/NotFound';
import Admin from './pages/Admin';
import metadata from './pages/metadata';
const pages = {'/': [Home, 'Home'], '/destinations': [Destinations, 'Destinations'], '/services': [Services, 'Services'], '/about': [About, 'About'], '/contact': [Contact, 'Contact'], '/homestay/gonay-manor': [Homestay, 'Homestay']};
function currentLocation() { return window.location.pathname + window.location.search + window.location.hash; }
const homeMetadata = { title: 'Ladakh Voyages | Explore Ladakh Like a Local', description: 'Customized tours, cab services & adventure experiences across Leh Ladakh. Book your dream Himalayan adventure with local experts.' };
export default function App() {
  const [location, setLocation] = useState(currentLocation);
  const url = new URL(location, window.location.origin);
  const path = url.pathname.replace(/\/$/, '').toLowerCase() || '/';
  const [Page, name] = pages[path] || [NotFound, null];
  useEffect(() => {
    const update = () => setLocation(currentLocation());
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    return () => { window.removeEventListener('popstate', update); window.removeEventListener('hashchange', update); };
  }, []);
  useEffect(() => {
    if (path === '/admin') return;
    const meta = metadata[name] || (name === 'Home' ? homeMetadata : { title: 'Ladakh Voyages | Page not found', description: 'This page is unavailable.' });
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    const frame = requestAnimationFrame(() => {
      if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [location]);
  function navigate(e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.target && a.target !== '_self' || a.hasAttribute('download')) return;
    const raw = a.getAttribute('href');
    if (!raw.startsWith('/') && !raw.startsWith('#')) return;
    const next = new URL(a.href);
    if (next.origin !== window.location.origin) return;
    e.preventDefault();
    const href = next.pathname + next.search + next.hash;
    if (href === location) { if (next.hash) document.getElementById(next.hash.slice(1))?.scrollIntoView(); else window.scrollTo({top:0, behavior:'smooth'}); return; }
    history.pushState(null, '', href);
    setLocation(href);
  }
  if (path === '/admin') return <Admin/>;
  return <main onClick={navigate}><Header key={'header-' + path} path={path}/><Page key={'page-' + path} path={path}/><Footer/><FloatingWhatsApp key={'wa-' + path} home={path === '/'}/>{path === '/' && <StickyCTA/>}</main>;
}
