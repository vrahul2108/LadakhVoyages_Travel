import { useEffect, useRef, useState } from "react";
import { XIcon } from "./Icons";
export default function GallerySection() {
  const [selected, setSelected] = useState(null);
  const closeRef = useRef(null);
  useEffect(() => {
    if (!selected) return;
    const previous = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handler = e => { if (e.key === "Escape") setSelected(null); if (e.key === "Tab") { e.preventDefault(); closeRef.current?.focus(); } };
    window.addEventListener("keydown", handler);
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", handler); previous?.focus(); };
  }, [selected]);
  return (
    <section className="py-20 bg-background">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <span className="text-accent font-semibold text-sm uppercase tracking-wider">Captured Moments</span>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Gallery</h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">A glimpse into the magical landscapes, adventures, and experiences that await you in Ladakh</p>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
      <button className="relative overflow-hidden rounded-xl group cursor-pointer col-span-2 row-span-2" aria-label="View Mountain roads of Ladakh" type="button" onClick={() => setSelected({src: "/images/hero-ladakh.jpg", alt: "Mountain roads of Ladakh"})}>
        <img alt="Mountain roads of Ladakh" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/hero-ladakh.jpg" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full">View</span>
        </div>
      </button>
      <button className="relative overflow-hidden rounded-xl group cursor-pointer col-span-1 row-span-1" aria-label="View Pangong Lake crystal blue waters" type="button" onClick={() => setSelected({src: "/images/pangong-lake.jpg", alt: "Pangong Lake crystal blue waters"})}>
        <img alt="Pangong Lake crystal blue waters" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/pangong-lake.jpg" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full">View</span>
        </div>
      </button>
      <button className="relative overflow-hidden rounded-xl group cursor-pointer col-span-1 row-span-1" aria-label="View Nubra Valley sand dunes" type="button" onClick={() => setSelected({src: "/images/nubra-valley.jpg", alt: "Nubra Valley sand dunes"})}>
        <img alt="Nubra Valley sand dunes" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/nubra-valley.jpg" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full">View</span>
        </div>
      </button>
      <button className="relative overflow-hidden rounded-xl group cursor-pointer col-span-1 row-span-1" aria-label="View Historic Leh Palace" type="button" onClick={() => setSelected({src: "/images/leh-palace.jpg", alt: "Historic Leh Palace"})}>
        <img alt="Historic Leh Palace" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/leh-palace.jpg" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full">View</span>
        </div>
      </button>
      <button className="relative overflow-hidden rounded-xl group cursor-pointer col-span-1 row-span-1" aria-label="View Khardung La Pass" type="button" onClick={() => setSelected({src: "/images/khardung-la.jpg", alt: "Khardung La Pass"})}>
        <img alt="Khardung La Pass" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/khardung-la.jpg" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full">View</span>
        </div>
      </button>
      <button className="relative overflow-hidden rounded-xl group cursor-pointer col-span-2 row-span-1" aria-label="View Zanskar Valley landscape" type="button" onClick={() => setSelected({src: "/images/zanskar-valley.jpg", alt: "Zanskar Valley landscape"})}>
        <img alt="Zanskar Valley landscape" loading="lazy" decoding="async" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/images/zanskar-valley.jpg" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full">View</span>
        </div>
      </button>
    </div>
  </div>
  {selected && <div className="clone-lightbox fixed inset-0 bg-black/90 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={selected.alt} onClick={() => setSelected(null)}><button ref={closeRef} type="button" className="absolute top-6 right-6 text-white hover:text-accent transition-colors" onClick={() => setSelected(null)} aria-label="Close lightbox"><XIcon className="h-8 w-8" /></button><img src={selected.src} alt={selected.alt} className="clone-lightbox-image" onClick={e => e.stopPropagation()} /></div>}
</section>
  );
}
