"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ProductImage } from "@/lib/types";
import { ShopifyImage } from "../ui/ShopifyImage";
import { shopifyLoader } from "@/lib/shopify-image";
import { useDialog } from "../ui/useDialog";

const ZOOM = 2.4;
const hi = (src: string, w = 2000) => shopifyLoader({ src, width: w, quality: 90 });

export function Gallery({ images, alt }: { images: ProductImage[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState(false);
  const [lens, setLens] = useState<{ x: number; y: number; on: boolean }>({ x: 0, y: 0, on: false });
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [armed, setArmed] = useState(false);
  const count = images.length;
  const go = useCallback((i: number) => setActive((i + count) % count), [count]);

  // Mobile strip: keep the active index in step with swipes.
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { root: el, threshold: 0.6 }
    );
    el.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!count) {
    return <div className="grid aspect-[4/5] place-items-center rounded-[0.35rem] bg-mist text-ink-faint">Photographs coming soon</div>;
  }

  const img = images[active];

  return (
    <div className="lg:grid lg:grid-cols-[4.5rem_1fr] lg:gap-5">
      {/* Thumbnails */}
      <ul className="hidden max-h-[80vh] flex-col gap-3 overflow-y-auto lg:flex" aria-label="Choose image">
        {images.map((im, i) => (
          <li key={im.src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Image ${i + 1} of ${count}`}
              aria-current={i === active}
              className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[0.25rem] border bg-mist transition-colors ${i === active ? "border-navy" : "border-transparent hover:border-navy/30"}`}
            >
              <ShopifyImage src={im.src} alt="" fill sizes="72px" className="object-contain p-1" />
            </button>
          </li>
        ))}
      </ul>

      {/* Desktop stage with loupe */}
      <div className="relative hidden lg:block">
        <div
          ref={stage}
          className="relative h-[clamp(32rem,calc(100svh-var(--header-h)-3rem),58rem)] w-full cursor-zoom-in overflow-hidden rounded-[0.35rem] bg-mist"
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            setLens({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
          }}
          onPointerEnter={(e) => e.pointerType === "mouse" && setArmed(true)}
          onPointerLeave={() => setLens((l) => ({ ...l, on: false }))}
          onClick={() => setViewer(true)}
        >
          <ShopifyImage key={img.src} src={img.src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" loading="eager" fetchPriority="high" className="object-contain p-[8%] [animation:fade-in_.5s_ease]" />
          {/* The loupe: a magnified aperture that follows the cursor */}
          {size.w > 0 && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute size-48 overflow-hidden rounded-full border border-navy/20 bg-mist shadow-[0_20px_40px_-10px_rgb(0_16_48/0.35)] transition-opacity duration-200 ${lens.on ? "opacity-100" : "opacity-0"}`}
              style={{ left: lens.x - 96, top: lens.y - 96 }}
            >
              {armed && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={hi(img.src, 1600)}
                  alt=""
                  className="absolute max-w-none object-contain"
                  style={{
                    width: size.w * ZOOM,
                    height: size.h * ZOOM,
                    padding: `${size.w * 0.08 * ZOOM}px`,
                    left: 96 - lens.x * ZOOM,
                    top: 96 - lens.y * ZOOM,
                  }}
                />
              )}
              <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-ivory/60" />
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setViewer(true);
            }}
            className="icon-btn absolute bottom-4 right-4 bg-ivory/80 backdrop-blur"
            aria-label="Open full-screen viewer"
          >
            <Expand className="size-4" strokeWidth={1.5} />
          </button>
          {count > 1 && (
            <span className="tnum spec absolute bottom-6 left-5 text-ink-soft">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          )}
        </div>
      </div>

      {/* Mobile: swipeable strip */}
      <div className="relative lg:hidden">
        <ul ref={strip} className="-mx-[var(--gutter)] flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]" aria-label="Product images">
          {images.map((im, i) => (
            <li key={im.src} data-i={i} className="w-full flex-none snap-center px-[var(--gutter)]">
              <button type="button" onClick={() => setViewer(true)} className="relative block aspect-[4/5] w-full overflow-hidden rounded-[0.35rem] bg-mist" aria-label={`Open image ${i + 1} full screen`}>
                <ShopifyImage src={im.src} alt={i === 0 ? alt : ""} fill sizes="100vw" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : undefined} className="object-contain p-[8%]" />
              </button>
            </li>
          ))}
        </ul>
        {count > 1 && (
          <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
            {images.map((im, i) => (
              <span key={im.src} className={`h-1 rounded-full transition-all ${i === active ? "w-6 bg-navy" : "w-2 bg-navy/25"}`} />
            ))}
          </div>
        )}
      </div>

      <Viewer images={images} alt={alt} open={viewer} onClose={() => setViewer(false)} index={active} setIndex={go} />
    </div>
  );
}

function Viewer({ images, alt, open, onClose, index, setIndex }: { images: ProductImage[]; alt: string; open: boolean; onClose: () => void; index: number; setIndex: (i: number) => void }) {
  const cb = useCallback(() => onClose(), [onClose]);
  const ref = useDialog<HTMLDialogElement>(open, cb);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const img = images[index];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex(index + 1);
      if (e.key === "ArrowLeft") setIndex(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, setIndex]);

  // Changing image or reopening the viewer starts unzoomed.
  const [zoomKey, setZoomKey] = useState(`${index}-${open}`);
  if (zoomKey !== `${index}-${open}`) {
    setZoomKey(`${index}-${open}`);
    setZoom(false);
  }

  return (
    <dialog ref={ref} className="overlay-full bg-ivory" aria-label="Image viewer">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-4">
          <p className="tnum spec text-ink-soft">
            {index + 1} / {images.length}
          </p>
          <div className="flex gap-1">
            <button type="button" className="icon-btn" onClick={() => setZoom((z) => !z)} aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom}>
              {zoom ? <ZoomOut className="size-5" strokeWidth={1.4} /> : <ZoomIn className="size-5" strokeWidth={1.4} />}
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close viewer">
              <X className="size-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
        <div
          className={`relative flex-1 overflow-hidden ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
            setZoom((z) => !z);
          }}
          onPointerMove={(e) => {
            if (!zoom) return;
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
          }}
        >
          {img && (
            <div className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-out-quint)]" style={{ transform: zoom ? `scale(${ZOOM})` : "none", transformOrigin: origin }}>
              <ShopifyImage key={img.src} src={img.src} alt={alt} fill sizes="100vw" quality={90} className="object-contain p-6" />
            </div>
          )}
          {images.length > 1 && (
            <>
              <button type="button" onClick={(e) => (e.stopPropagation(), setIndex(index - 1))} className="icon-btn absolute left-4 top-1/2 -translate-y-1/2 border border-stone bg-ivory" aria-label="Previous image">
                <ChevronLeft className="size-5" strokeWidth={1.4} />
              </button>
              <button type="button" onClick={(e) => (e.stopPropagation(), setIndex(index + 1))} className="icon-btn absolute right-4 top-1/2 -translate-y-1/2 border border-stone bg-ivory" aria-label="Next image">
                <ChevronRight className="size-5" strokeWidth={1.4} />
              </button>
            </>
          )}
        </div>
        <ul className="flex justify-center gap-2 overflow-x-auto px-5 py-4" aria-label="Choose image">
          {images.map((im, i) => (
            <li key={im.src}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`Image ${i + 1}`} aria-current={i === index} className={`relative block size-14 overflow-hidden rounded border bg-mist ${i === index ? "border-navy" : "border-transparent"}`}>
                <ShopifyImage src={im.src} alt="" fill sizes="56px" className="object-contain p-1" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
