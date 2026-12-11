"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BezelRing } from "../ui/BezelRing";
import { Price } from "../commerce/Price";
import movement from "../../../public/images/brand/movement.webp";

export interface VaultPiece {
  handle: string;
  brand: string;
  name: string;
  reference: string;
  condition: string;
  price: number;
  image: StaticImageData;
}

export function Vault({ pieces, count }: { pieces: VaultPiece[]; count: number }) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference) and (hover: hover)", () => {
      const vp = viewport.current!;
      const tr = track.current!;
      vp.style.overflow = "hidden";
      vp.style.scrollSnapType = "none";
      const distance = () => tr.scrollWidth - vp.clientWidth;
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            if (counter.current) {
              const n = Math.min(pieces.length, Math.max(1, Math.round(self.progress * (pieces.length - 1)) + 1));
              counter.current.textContent = String(n).padStart(2, "0");
            }
          },
        },
      });
      // The movement behind drifts at a fraction of the track's speed.
      gsap.to(backdrop.current, {
        xPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
      });
      // Each piece's bezel turns a little as it crosses the frame.
      gsap.utils.toArray<HTMLElement>(".vault-ring").forEach((ring) => {
        gsap.fromTo(ring, { rotate: -30 }, { rotate: 30, ease: "none", scrollTrigger: { trigger: ring, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".vault-copy").forEach((el) => {
        gsap.from(el, { x: 80, opacity: 0, ease: "power2.out", scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 98%", end: "left 60%", scrub: true } });
      });
      // Layout settles once fonts and images are in; measure again then.
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
      return () => {
        vp.style.overflow = "";
        vp.style.scrollSnapType = "";
        window.removeEventListener("load", refresh);
      };
    });
    return () => mm.revert();
  }, [pieces.length]);

  return (
    <section ref={root} aria-labelledby="vault-title" data-header-theme="dark" className="on-dark relative overflow-hidden bg-midnight text-ivory">
      <div ref={backdrop} className="absolute inset-y-0 left-0 w-[115%]" aria-hidden="true">
        <Image src={movement} alt="" fill sizes="115vw" className="object-cover opacity-[0.14] mix-blend-luminosity" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_62%_50%,transparent_0%,rgb(0_16_48/0.92)_70%)]" aria-hidden="true" />

      <div ref={viewport} className="relative snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:min-h-svh">
        <div ref={track} className="flex min-h-[46rem] w-max items-stretch lg:min-h-svh">
          {/* Intro */}
          <div className="flex w-[88vw] flex-none snap-start flex-col justify-center px-[var(--gutter)] py-24 sm:w-[70vw] lg:w-[44vw] lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))]">
            <h2 id="vault-title" className="display text-[clamp(2.9rem,1.4rem+4.4vw,6rem)]">
              The Collector&rsquo;s Vault
            </h2>
            <p className="mt-8 max-w-[26rem] text-ivory/70">
              Rare and hard-to-find references, from independent watchmaking to the most sought-after sports models.{" "}
              <span className="tnum text-ivory">{count}</span> pieces, each examined in our workshop before it is offered.
            </p>
            <Link href="/collections/collector-s-vault" className="btn btn-light mt-10 self-start">
              Enter the Vault
            </Link>
          </div>

          {pieces.map((p, i) => (
            <article key={p.handle} className="relative flex w-[88vw] flex-none snap-start items-center overflow-hidden px-[var(--gutter)] py-20 sm:w-[70vw] lg:w-[62vw] lg:px-[4vw]">
              {/* House name, fitted to its own panel */}
              <span
                aria-hidden="true"
                className="vault-word pointer-events-none absolute bottom-[7%] left-[var(--gutter)] whitespace-nowrap uppercase leading-none lg:left-[4vw]"
                style={{ fontSize: `min(calc(52vw / ${(p.brand.length * 0.9).toFixed(2)}), 9rem)` }}
              >
                {p.brand}
              </span>
              <div className="relative grid w-full items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
                <Link href={`/products/${p.handle}`} className="group relative mx-auto block aspect-square w-[min(100%,36rem)]" aria-label={`${p.brand} ${p.name}`}>
                  <span className="absolute inset-[6%] rounded-full border border-ivory/10" aria-hidden="true" />
                  <BezelRing numerals tone="light" className="vault-ring absolute inset-0 size-full" />
                  <span className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(0_52_140/0.75),transparent_70%)]" aria-hidden="true" />
                  <span className="absolute left-1/2 top-1/2 block h-[112%] w-[74%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-[1.04]">
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 24vw, 60vw" className="object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.6)]" />
                  </span>
                </Link>
                <div className="vault-copy relative">
                  <p className="spec tnum text-ivory/45">
                    {String(i + 1).padStart(2, "0")} / {String(pieces.length).padStart(2, "0")}
                  </p>
                  <p className="spec mt-6 text-champagne">{p.brand}</p>
                  <h3 className="heading mt-2 max-w-[16ch] text-[clamp(1.7rem,1.1rem+1.4vw,2.6rem)]">{p.name}</h3>
                  <dl className="mt-8 grid max-w-sm grid-cols-[6rem_1fr] gap-y-2 border-t border-ivory/15 pt-5 text-sm">
                    <dt className="text-ivory/50">Reference</dt>
                    <dd className="tnum">{p.reference}</dd>
                    <dt className="text-ivory/50">Condition</dt>
                    <dd>{p.condition}</dd>
                    <dt className="text-ivory/50">Price</dt>
                    <dd className="tnum font-semibold">
                      <Price aed={p.price} />
                    </dd>
                  </dl>
                  <Link href={`/products/${p.handle}`} className="btn btn-outline-light btn-sm mt-8">
                    View this watch
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <div className="w-[var(--gutter)] flex-none lg:w-[6vw]" aria-hidden="true" />
        </div>
      </div>

      {/* Progress through the vault (desktop, where the section is pinned) */}
      <div className="shell pointer-events-none absolute inset-x-0 bottom-6 hidden items-center gap-5 lg:flex" aria-hidden="true">
        <span className="spec tnum text-ivory/70">
          <span ref={counter}>01</span> / {String(pieces.length).padStart(2, "0")}
        </span>
        <span className="relative h-px flex-1 bg-ivory/15">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-ivory/80" />
        </span>
      </div>
    </section>
  );
}
