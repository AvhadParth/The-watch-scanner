"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Pause, Play } from "lucide-react";
import { BezelRing } from "../ui/BezelRing";
import { Price } from "../commerce/Price";

export interface HeroPiece {
  handle: string;
  brand: string;
  name: string;
  short: string;
  reference: string;
  caseLine: string;
  conditionLine: string;
  price: number;
  image: StaticImageData;
  blueprint: StaticImageData;
}

const useIsoLayout = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const HOLD = 6.5; // seconds a scanned piece rests before the next one is drawn
const SPEC_AT = 70; // scan position (%) across the watch at which the readout fills in

/**
 * The Scan. Each watch arrives as a technical drawing traced from its own photograph;
 * a beam passes across it and leaves the photograph behind. The readout fills in as
 * the beam crosses it. The pointer (or a horizontal drag on touch) takes over the beam.
 */
export function Hero({ pieces, inStock, fromPrice }: { pieces: HeroPiece[]; inStock: number; fromPrice: number }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const state = useRef({ scan: 0, index: 0, busy: true, manual: false, reduce: false, visible: true });
  const tl = useRef<gsap.core.Timeline | null>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const quick = useRef<((v: number) => void) | null>(null);
  const playingRef = useRef(true);
  const goRef = useRef<(i: number) => void>(() => {});

  const apply = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const s = state.current.scan;
    el.style.setProperty("--scan", s.toFixed(3));
    el.dataset.read = s >= SPEC_AT ? "true" : "false";
  }, []);

  const scanTo = useCallback(
    (to: number, vars: gsap.TweenVars = {}) =>
      gsap.to(state.current, { scan: to, duration: 1.5, ease: "power2.inOut", onUpdate: apply, ...vars }),
    [apply]
  );

  /** Resolves once both images of a piece are decoded, so a scan never uncovers a half-loaded photograph. */
  const ready = (i: number) => {
    const imgs = Array.from(root.current?.querySelectorAll<HTMLImageElement>(`[data-piece="${i}"] img`) ?? []);
    imgs.forEach((img) => {
      img.loading = "eager";
    });
    const all = Promise.all(imgs.map((img) => (img.complete && img.naturalWidth ? Promise.resolve() : img.decode().catch(() => {}))));
    return Promise.race([all, new Promise<void>((r) => setTimeout(r, 2500))]);
  };

  const resetBars = () =>
    root.current?.querySelectorAll<HTMLElement>("[data-progress]").forEach((b) => gsap.set(b, { scaleX: 0 }));

  // Hold, then move to the next piece: only while playing, visible and untouched.
  const schedule = useCallback(() => {
    timer.current?.kill();
    timer.current = null;
    const s = state.current;
    if (s.reduce || !playingRef.current || !s.visible || s.manual || s.busy) return;
    const bar = root.current?.querySelector<HTMLElement>(`[data-progress="${s.index}"]`);
    if (!bar) return;
    timer.current = gsap.fromTo(
      bar,
      { scaleX: 0 },
      { scaleX: 1, duration: HOLD, ease: "none", onComplete: () => goRef.current((s.index + 1) % pieces.length) }
    );
  }, [pieces.length]);

  const go = useCallback(
    (i: number) => {
      const s = state.current;
      const el = root.current;
      if (!el || i === s.index) return;
      timer.current?.kill();
      timer.current = null;
      tl.current?.kill();
      resetBars();
      const from = s.index;
      s.index = i;
      setActive(i);

      if (s.reduce) {
        el.dataset.active = String(i);
        s.scan = 100;
        apply();
        return;
      }
      s.busy = true;
      s.manual = false;
      quick.current = null;
      gsap.killTweensOf(s);
      const q = gsap.utils.selector(el);
      tl.current = gsap
        .timeline({
          onComplete: () => {
            s.busy = false;
            schedule();
          },
        })
        // The beam runs back: the photograph returns to its drawing.
        .add(scanTo(0, { duration: s.scan > 5 ? 0.85 : 0.01, ease: "power2.in" }))
        .to(q(`[data-piece="${from}"]`), { opacity: 0, scale: 0.97, duration: 0.5, ease: "power2.in" }, ">-0.1")
        .to(q(`[data-word="${from}"]`), { yPercent: -16, opacity: 0, duration: 0.5, ease: "power2.in" }, "<")
        .call(() => {
          const t = tl.current;
          t?.pause();
          void ready(i).then(() => {
            if (tl.current !== t || !t) return;
            el.dataset.active = String(i);
            t.resume();
          });
        })
        .fromTo(q(`[data-piece="${i}"]`), { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" })
        .fromTo(q(`[data-word="${i}"]`), { yPercent: 16, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: "expo.out" }, "<")
        .fromTo(
          q(`[data-piece="${i}"] .hero-blueprint`),
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power2.out" },
          "<"
        )
        .add(scanTo(100, { duration: 1.6 }), ">-0.2");
    },
    [apply, scanTo, schedule]
  );

  useEffect(() => {
    goRef.current = go;
  }, [go]);

  // Opening sequence
  useIsoLayout(() => {
    const el = root.current;
    if (!el) return;
    const s = state.current;
    s.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.dataset.active = "0";
    if (s.reduce) {
      s.scan = 100;
      s.busy = false;
      apply();
      return;
    }
    apply();
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({
          delay: 0.15,
          onComplete: () => {
            s.busy = false;
            schedule();
          },
        })
        .from(".hero-line", { yPercent: 105, duration: 1.4, stagger: 0.1, ease: "expo.out" }, 0)
        .from(".hero-dial", { rotate: -40, scale: 0.9, opacity: 0, duration: 2.4, ease: "expo.out" }, 0)
        .from('[data-word="0"]', { yPercent: 20, opacity: 0, duration: 1.6, ease: "expo.out" }, 0.1)
        .fromTo(
          '[data-piece="0"] .hero-blueprint',
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power2.inOut" },
          0.2
        )
        .from(".hero-fade", { opacity: 0, y: 16, duration: 1, stagger: 0.08, ease: "power3.out" }, 0.6)
        .add(scanTo(100, { duration: 1.9 }), 1.35)
        // Hold the beam at the edge of the watch until the photograph is decoded.
        .addPause(1.3, () => {
          void ready(0).then(() => tl.current?.resume());
        });
    }, el);
    // Warm the other pieces once the first is showing, so changing watch never waits on the network.
    const warm = window.setTimeout(() => pieces.forEach((_, i) => i && void ready(i)), 2500);
    return () => {
      window.clearTimeout(warm);
      ctx.revert();
    };
  }, []);

  // Pause when off screen or the tab is hidden
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const s = state.current;
    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      if (!s.visible) timer.current?.pause();
      else if (timer.current) timer.current.resume();
      else schedule();
    });
    io.observe(el);
    const onVis = () => (document.hidden ? timer.current?.pause() : timer.current?.resume());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      timer.current?.kill();
    };
  }, [schedule]);

  // The beam under your hand
  const pointerScan = (clientX: number) => {
    const el = root.current;
    const s = state.current;
    if (!el || s.busy) return;
    if (!s.manual) {
      s.manual = true;
      timer.current?.kill();
      timer.current = null;
      resetBars();
      gsap.killTweensOf(s);
      quick.current = gsap.quickTo(s, "scan", { duration: 0.6, ease: "power3.out", onUpdate: apply });
    }
    const r = el.querySelector<HTMLElement>(".hero-watch")?.getBoundingClientRect();
    if (!r) return;
    quick.current?.(gsap.utils.clamp(0, 100, ((clientX - r.left) / r.width) * 100));
  };
  const release = () => {
    const s = state.current;
    if (!s.manual) return;
    s.manual = false;
    quick.current = null;
    gsap.killTweensOf(s);
    scanTo(100, { duration: 0.9, ease: "power3.out", onComplete: schedule });
  };

  // The beam follows the hand only over the watch itself, so reading the copy or
  // reaching for a button never turns the photograph back into a drawing.
  const onPointerMove = (e: React.PointerEvent) => {
    const dial = root.current?.querySelector<HTMLElement>(".hero-dial")?.getBoundingClientRect();
    const over = dial && e.clientX >= dial.left && e.clientX <= dial.right && e.clientY >= dial.top && e.clientY <= dial.bottom;
    if (e.pointerType === "mouse") {
      if (over) pointerScan(e.clientX);
      else release();
    } else if (e.buttons && over) pointerScan(e.clientX);
  };

  const togglePlay = () => {
    const next = !playingRef.current;
    playingRef.current = next;
    setPlaying(next);
    if (next) schedule();
    else {
      timer.current?.kill();
      timer.current = null;
      resetBars();
    }
  };

  const p = pieces[active];

  return (
    <section
      ref={root}
      data-header-theme="dark"
      aria-labelledby="hero-title"
      className="hero on-dark relative isolate overflow-hidden bg-midnight text-ivory"
      style={{ "--scan": 0 } as React.CSSProperties}
      onPointerMove={onPointerMove}
      onPointerLeave={(e) => e.pointerType === "mouse" && release()}
      onPointerUp={(e) => e.pointerType !== "mouse" && release()}
      onPointerCancel={release}
    >
      {/* Light falls on the watch from above; the rest of the room stays dark. */}
      <div className="hero-light pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      {/* House name, set as large as the frame allows */}
      <div className="hero-words pointer-events-none absolute inset-x-0 -z-10 grid place-items-center overflow-hidden" aria-hidden="true">
        {pieces.map((piece, i) => (
          <span
            key={piece.handle}
            data-word={i}
            className="hero-word col-start-1 row-start-1 whitespace-nowrap uppercase"
            style={{ fontSize: `min(calc(94vw / ${(piece.brand.length * 0.9).toFixed(2)}), 22svh)` }}
          >
            {piece.brand}
          </span>
        ))}
      </div>

      {/* Stage: the drawing below, the photograph above, cut by the beam */}
      <div className="hero-stage pointer-events-none absolute inset-x-0 top-0 select-none" aria-hidden="true">
        <div className="hero-dial absolute">
          <BezelRing numerals className="size-full opacity-50" />
          <span className="absolute inset-[9%] rounded-full border border-ivory/[0.07]" />
          <span className="absolute inset-[24%] rounded-full border border-dashed border-ivory/[0.07]" />
        </div>

        {pieces.map((piece, i) => (
          <div key={piece.handle} data-piece={i} className="hero-piece absolute inset-0">
            <div className="hero-blueprint absolute inset-0">
              <div className="hero-watch">
                <Image src={piece.blueprint} alt="" fill sizes="(min-width: 1024px) 34vw, 72vw" className="object-contain" loading={i === 0 ? "eager" : "lazy"} quality={70} />
              </div>
            </div>
            <div className="hero-photo absolute inset-0">
              <div className="hero-watch">
                <Image
                  src={piece.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 34vw, 72vw"
                  className="object-contain drop-shadow-[0_50px_60px_rgba(0,6,24,0.7)]"
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  preload={i === 0}
                  quality={88}
                />
              </div>
            </div>
          </div>
        ))}

        {/* The beam */}
        <div className="hero-beam absolute inset-y-0">
          <span className="hero-beam-wake" />
          <span className="hero-beam-line" />
          <span className="hero-beam-tag spec tnum">Ref. {p.reference}</span>
        </div>
      </div>

      {/* Copy, readout and selector */}
      <div className="hero-grid shell relative grid grid-cols-12 gap-x-[var(--gutter)]">
        <div className="hero-copy pointer-events-none col-span-12 flex flex-col justify-end lg:col-span-4">
          <h1 id="hero-title" className="display text-[clamp(3.3rem,1.2rem+5.6vw,7.4rem)] leading-[0.86]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block">Look</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block">closer.</span>
            </span>
            <span className="visually-hidden"> Pre-owned and unworn luxury watches in Dubai.</span>
          </h1>
          <p className="hero-fade mt-5 max-w-[24rem] text-[0.95rem] leading-relaxed text-ivory/70 lg:mt-8">
            Pre-owned and unworn luxury watches, each authenticated by our own watchmakers in Dubai before it is offered.{" "}
            <span className="tnum text-ivory">{inStock}</span> in stock, from <Price aed={fromPrice} className="text-ivory" />.
          </p>
          <div className="hero-fade pointer-events-auto mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link href="/collections/shop-all" className="btn btn-light">
              Shop watches
            </Link>
            <Link href="/sell-your-watch" className="btn btn-outline-light">
              Sell or trade
            </Link>
          </div>
        </div>

        {/* Readout: fills in as the beam passes it */}
        <div className="hero-readout col-span-12 grid lg:col-span-3 lg:col-start-10">
          {pieces.map((piece, i) => (
            <div key={piece.handle} data-readout={i} className="hero-readout-group col-start-1 row-start-1" aria-hidden={i !== active}>
              <p className="hero-read spec text-champagne">{piece.brand}</p>
              <p className="hero-read heading mt-1.5 text-[clamp(1.2rem,1rem+0.7vw,1.7rem)]">{piece.name}</p>
              <dl className="hero-read mt-5 grid grid-cols-[4.75rem_1fr] gap-x-2 gap-y-2.5 border-t border-ivory/15 pt-4 text-[0.8125rem] max-lg:hidden">
                <dt className="hero-read text-ivory/50">Reference</dt>
                <dd className="hero-read tnum break-all">{piece.reference}</dd>
                {piece.caseLine && (
                  <>
                    <dt className="hero-read text-ivory/50">Case</dt>
                    <dd className="hero-read">{piece.caseLine}</dd>
                  </>
                )}
                <dt className="hero-read text-ivory/50">Condition</dt>
                <dd className="hero-read">{piece.conditionLine}</dd>
                <dt className="hero-read text-ivory/50">Price</dt>
                <dd className="hero-read tnum font-semibold">
                  <Price aed={piece.price} />
                </dd>
              </dl>
              <div className="flex items-center justify-between gap-4 lg:block">
                <p className="hero-read tnum text-sm text-ivory/80 lg:hidden">
                  <Price aed={piece.price} />
                </p>
                <Link
                  href={`/products/${piece.handle}`}
                  tabIndex={i === active ? 0 : -1}
                  className="hero-read link-line text-sm font-semibold lg:mt-6 lg:inline-block"
                >
                  View this watch
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Selector */}
        <div className="hero-fade hero-selector col-span-12 flex items-start gap-4 border-t border-ivory/15 pt-4 sm:gap-6">
          <p className="spec hidden w-[calc((100%-11*var(--gutter))/12*4+3*var(--gutter))] flex-none pt-4 text-ivory/50 lg:block">
            <span className="[@media(hover:none)]:hidden">Move across the watch to scan it</span>
            <span className="hidden [@media(hover:none)]:inline">Drag across the watch to scan it</span>
          </p>
          <ol className="grid flex-1 grid-cols-4 gap-x-3 sm:gap-x-[var(--gutter)]" aria-label="Watches in the scanner">
            {pieces.map((piece, i) => (
              <li key={piece.handle} className="min-w-0">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-pressed={i === active}
                  aria-label={`${piece.brand} ${piece.short}`}
                  className={`block w-full pb-1 text-left transition-colors duration-500 ${i === active ? "text-ivory" : "text-ivory/45 hover:text-ivory/80"}`}
                >
                  <span className="relative mb-3 block h-px bg-ivory/20">
                    <span data-progress={i} className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-ivory" />
                  </span>
                  <span className="spec tnum block">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-0.5 block truncate text-[0.8125rem] max-sm:hidden">{piece.short}</span>
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={togglePlay}
            className="icon-btn mt-1 flex-none border border-ivory/25 text-ivory hover:bg-ivory/10"
            aria-label={playing ? "Pause the scanner" : "Play the scanner"}
          >
            {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
          </button>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {`${p.brand} ${p.name}, reference ${p.reference}`}
        </p>
      </div>
    </section>
  );
}
