"use client";

import { useState } from "react";
import { ImageWithFallback } from "./ImageWithFallback";

export function ProjectImageViewer({ images, label }: { images: { src: string; alt: string }[]; label: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  return <>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {images.map((image, index) => <button key={`${image.src}-${index}`} type="button" className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link" onClick={() => setSelected(index)} aria-label={`${label} ${index + 1}`}>
        <ImageWithFallback src={image.src} alt={image.alt} sizes="(min-width: 768px) 33vw, 50vw" fallback={<span className="text-content-muted">{image.alt}</span>} />
      </button>)}
    </div>
    {selected !== null && <div role="dialog" aria-modal="true" aria-label={images[selected].alt} className="fixed inset-0 z-[100] flex h-dvh flex-col items-center justify-center gap-3 overflow-y-auto bg-black/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4" onKeyDown={(event) => { if (event.key === "Escape") setSelected(null); }}>
      <button type="button" autoFocus className="btn btn-secondary self-end" onClick={() => setSelected(null)}>× {label === "View image" ? "Close" : "మూసివేయి"}</button>
      <div className="relative min-h-0 w-full max-w-6xl flex-1"><ImageWithFallback src={images[selected].src} alt={images[selected].alt} sizes="100vw" fit="contain" fallback={<span className="text-white">{images[selected].alt}</span>} /></div>
      <div className="flex gap-3 text-white"><button type="button" className="btn btn-secondary" onClick={() => setSelected((selected + images.length - 1) % images.length)}>←</button><span>{selected + 1} / {images.length}</span><button type="button" className="btn btn-secondary" onClick={() => setSelected((selected + 1) % images.length)}>→</button></div>
    </div>}
  </>;
}
