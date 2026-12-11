"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import drawing from "../../../public/images/products/drawing/ap-26240or.webp";

const POINTS = [
  { title: "Case and bracelet", body: "Reference, finishing and case details checked against the manufacturer’s specifications for the production year." },
  { title: "Movement", body: "Calibre, finishing, engravings and serial numbers inspected under a loupe and microscope." },
  { title: "Dial, hands and markers", body: "Checked for originality: factory, service or aftermarket. Any difference is noted." },
  { title: "Crown, pushers and crystal", body: "Originality and condition documented for every external part and seal." },
  { title: "Papers and serial numbers", body: "Box, papers and warranty card checked against the serial and reference numbers on the watch." },
  { title: "Timekeeping", body: "Rate, amplitude and beat error measured on a timegrapher in all six positions." },
];

const GUARANTEES = [
  { label: "Inspected by", value: "Our own watchmakers, in-house in Dubai" },
  { label: "Verified seller", value: "Chrono24 Trusted Seller", href: site.chrono24Url },
  { label: "Warranty", value: "Manufacturer’s international warranty or our one-year warranty, as stated on each listing" },
  { label: "Exchange", value: "Seven days for an exchange or a credit note, under our refund policy", href: site.policies[1].href },
  { label: "Delivery", value: "Fully insured, across the UAE, to the GCC and worldwide" },
  { label: "Advice", value: "A specialist on WhatsApp before and after you buy" },
];

// Where each check happens on the drawing (percent of the drawing's box).
const SPOTS = [
  { x: 50, y: 77 }, // bracelet links and case
  { x: 47, y: 54 }, // calibre, read through the chronograph register
  { x: 46, y: 30 }, // dial, hands and applied markers
  { x: 80, y: 45 }, // crown and pushers
  { x: 46, y: 15 }, // serials between the lugs
  { x: 58, y: 43 }, // timekeeping
];

export function Difference() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const show = (i: number) => {
    setActive(i);
    items.current[i]?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  };

  return (
    <section aria-labelledby="difference-title" className="bg-white py-24 lg:py-32">
      <div className="shell">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
          {/* The drawing: a real Royal Oak Chronograph from our stock, traced line by line */}
          <div className="min-w-0 lg:col-span-6">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <figure className="relative mx-auto aspect-[1000/1375] w-[min(100%,22rem)] lg:h-[min(76svh,44rem)] lg:w-auto">
                <Image src={drawing} alt="Technical drawing of an Audemars Piguet Royal Oak Chronograph" fill sizes="(min-width: 1024px) 34vw, 70vw" className="object-contain" />
                {SPOTS.map((spot, i) => (
                  <button
                    key={POINTS[i].title}
                    type="button"
                    onClick={() => show(i)}
                    aria-label={`Inspection point ${i + 1}: ${POINTS[i].title}`}
                    aria-pressed={i === active}
                    className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  >
                    <span
                      className={`spec tnum grid size-7 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-out-quint)] ${i === active ? "scale-110 border-navy bg-navy text-ivory" : i < active ? "border-navy bg-white text-navy" : "border-navy/40 bg-white/90 text-navy/60 group-hover:border-navy"}`}
                    >
                      {i + 1}
                    </span>
                    {i === active && <span className="spot-ring absolute inset-0 rounded-full border border-navy/40" aria-hidden="true" />}
                  </button>
                ))}
              </figure>
              <p className="spec mt-3 text-center text-ink-faint">Audemars Piguet Royal Oak Chronograph, from our stock</p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h2 id="difference-title" className="display text-5xl">
              Six points, every watch.
            </h2>
            <p className="mt-6 max-w-[30rem] text-ink-soft">
              Before a watch is listed, our watchmakers put it through a six-point inspection in the workshop. Ask about any piece and we&rsquo;ll tell you what we found.
            </p>
            <ol className="mt-12">
              {POINTS.map((p, i) => (
                <li
                  key={p.title}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  data-i={i}
                  className={`grid grid-cols-[3rem_1fr] border-t border-stone py-8 transition-opacity duration-500 lg:min-h-[30vh] ${i === active ? "opacity-100" : "lg:opacity-35"}`}
                >
                  <span className="tnum spec pt-1.5 text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="heading text-[clamp(1.35rem,1.1rem+0.8vw,1.9rem)]">{p.title}</h3>
                    <p className="mt-3 max-w-[28rem] text-ink-soft">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* The guarantees, set out like a certificate */}
        <div className="mt-24 rounded-[0.35rem] border border-navy/20 p-6 sm:p-10 lg:p-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-navy/20 pb-6">
            <h3 className="heading text-3xl">What comes with every watch</h3>
            <Link href="/services#authentication" className="spec link-line">
              How we authenticate
            </Link>
          </div>
          <dl className="grid md:grid-cols-2 md:gap-x-14">
            {GUARANTEES.map((g) => (
              <div key={g.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-stone py-5 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0">
                <dt className="spec pt-0.5 text-ink-faint">{g.label}</dt>
                <dd className="text-[0.975rem]">
                  {g.href ? (
                    <a href={g.href} target="_blank" rel="noopener" className="link-line">
                      {g.value}
                    </a>
                  ) : (
                    g.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
