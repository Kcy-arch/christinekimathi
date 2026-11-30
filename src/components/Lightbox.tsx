import { useRef, useState, type RefObject } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Lightbox({ images, title, index, onChange, onClose, returnFocus }: {
  images: string[]; title: string; index: number | null; onChange: (index: number) => void;
  onClose: () => void; returnFocus: RefObject<HTMLButtonElement | null>;
}) {
  const startX = useRef<number | null>(null);
  const move = (delta: number) => { if (index !== null && images.length) onChange((index + delta + images.length) % images.length); };
  const image = index === null ? undefined : images[index];
  return <Dialog.Root open={index !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="lightbox-overlay grain" />
      <Dialog.Content aria-describedby={undefined} className="lightbox-content" onCloseAutoFocus={(e) => { e.preventDefault(); returnFocus.current?.focus(); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1); } }}
        onTouchStart={(e) => { startX.current = e.touches[0]?.clientX ?? null; }}
        onTouchEnd={(e) => { const end = e.changedTouches[0]?.clientX; if (startX.current !== null && end !== undefined && Math.abs(end - startX.current) > 45) move(end < startX.current ? 1 : -1); startX.current = null; }}>
        <Dialog.Title className="sr-only">{title} image gallery</Dialog.Title>
        <Button variant="ghost" size="icon" className="lightbox-close" aria-label="Close image" onClick={onClose}><X /></Button>
        <div className="lightbox-stage" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
          {image && <img key={image} src={image} alt={`${title} — visual ${(index ?? 0) + 1}`} className="lightbox-image" />}
        </div>
        <div className="lightbox-toolbar">
          <Button variant="ghost" size="icon" aria-label="Previous image" disabled={images.length < 2} onClick={() => move(-1)}><ArrowLeft /></Button>
          <p className="font-display text-xl italic">{title} <span className="ml-4 font-sans text-sm not-italic">{(index ?? 0) + 1} / {images.length}</span></p>
          <Button variant="ghost" size="icon" aria-label="Next image" disabled={images.length < 2} onClick={() => move(1)}><ArrowRight /></Button>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

export function ProjectImages({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  return <>
    <div className="project-images">
      {images.map((src, i) => <Button key={src} variant="ghost" className={`image-trigger group ${i === 0 ? "project-cover" : ""}`} aria-label={`Expand ${title} visual ${i + 1}`} onClick={(e) => { returnFocus.current = e.currentTarget; setIndex(i); }}>
        <img src={src} alt={`${title} — ${i === 0 ? "project cover" : `visual ${i + 1}`}`} loading={i === 0 ? "eager" : "lazy"} />
        <span className="expand-badge"><Maximize2 /></span>
      </Button>)}
    </div>
    <Lightbox images={images} title={title} index={index} onChange={setIndex} onClose={() => setIndex(null)} returnFocus={returnFocus} />
  </>;
}