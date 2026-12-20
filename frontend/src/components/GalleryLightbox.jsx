import { useEffect, useRef } from 'react';

export default function GalleryLightbox({ images, selected, onChange }) {
  const dialog = useRef(null);
  const open = selected !== null && selected >= 0;
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => { if (el.open) el.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, [open]);
  if (!open) return null;
  const move = delta => onChange((selected + delta + images.length) % images.length);
  const img = images[selected];
  return <dialog ref={dialog} className="clone-gallery-dialog" aria-label="Photo gallery" onCancel={e => { e.preventDefault(); onChange(null); }} onClick={e => { if (e.target === e.currentTarget) onChange(null); }} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }}>
    <div className="relative flex flex-col items-center gap-4 p-4">
      <button type="button" autoFocus className="clone-gallery-close" aria-label="Close gallery" onClick={() => onChange(null)}>×</button>
      <img src={img.src} alt={img.alt} className="clone-lightbox-image rounded-lg" />
      <div className="flex items-center justify-center gap-4 text-white">
        <button type="button" className="clone-gallery-control" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
        <div className="text-center"><p>{img.alt}</p><p className="text-sm opacity-70">{selected + 1} / {images.length}</p></div>
        <button type="button" className="clone-gallery-control" aria-label="Next photo" onClick={() => move(1)}>›</button>
      </div>
    </div>
  </dialog>;
}
