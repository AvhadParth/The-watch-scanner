"use client";

import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProductImage } from "@/lib/types";

export interface CollectionTile {
  handle: string;
  title: string;
  short: string;
  count: number;
  images: ProductImage[];
}

/* Each collection lights the room differently: the whole section takes its ground as you move down the list. */
const TONE: Record<string, { ground: string; dark: boolean }> = {
  "new-arrivals": { ground: "#f0f4fa", dark: false },
  unworn: { ground: "#dfe7f3", dark: false },
  worn: { ground: "#e6e9ee", dark: false },
  "special-deals": { ground: "#002366", dark: true },
  "collector-s-vault": { ground: "#001030", dark: true },
};
const toneOf = (handle: string) => TONE[handle] ?? TONE["new-arrivals"];

function Piece({ img, className, sizes }: { img?: ProductImage; className: string; sizes: string }) {
  if (!img) return null;
  return (
    <div className={`absolute bottom-[24%] aspect-[2/3] ${className}`}>
      <ShopifyImage src={img.src} alt="" fill sizes={sizes} className="object-contain object-bottom" />
      {/* its reflection in the glass */}
      <div className="shelf-reflection absolute inset-x-0 top-[87%] h-full" aria-hidden="true">
        <ShopifyImage src={img.src} alt="" fill sizes={sizes} className="-scale-y-100 object-contain object-bottom" />
      </div>
    </div>
  );
}

/** Three pieces standing on a glass shelf, lit from above. */
function Shelf({ tile, sizes, compact = false }: { tile: CollectionTile; sizes: string; compact?: boolean }) {
  const [a, b, c] = tile.images;
  return (
    <div className={`relative w-full overflow-hidden ${compact ? "aspect-[5/6]" : "aspect-[6/5]"}`}>
      <span aria-hidden="true" className="shelf-count tnum pointer-events-none absolute inset-x-0 top-0 text-center">
        {tile.count}
      </span>
      <span className="shelf-light absolute inset-x-[10%] bottom-[14%] h-[30%]" aria-hidden="true" />
      <span className="shelf-glass absolute inset-x-[4%] bottom-[24%] h-px" aria-hidden="true" />
      <Piece img={b} className={compact ? "left-[2%] w-[30%]" : "left-[7%] w-[26%]"} sizes={compact ? "24vw" : "12rem"} />
      <Piece img={c} className={compact ? "right-[2%] w-[30%]" : "right-[7%] w-[26%]"} sizes={compact ? "24vw" : "12rem"} />
      <Piece img={a} className={compact ? "left-[28%] z-[1] w-[44%]" : "left-[32%] z-[1] w-[36%]"} sizes={sizes} />
    </div>
  );
}

export function CollectionsIndex({ tiles }: { tiles: CollectionTile[] }) {
  const [active, setActive] = useState(0);
  const tone = toneOf(tiles[active]?.handle);

  return (
    <section
      aria-labelledby="collections-title"
      data-tone={tone.dark ? "dark" : "light"}
      data-header-theme={tone.dark ? "dark" : undefined}
      className="collections py-24 max-lg:bg-ivory! lg:py-32"
      style={{ backgroundColor: tone.ground }}
    >
      <div className="shell">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 flex flex-col lg:col-span-5">
            <h2 id="collections-title" className="display text-5xl">
              Shop by collection
            </h2>
            <p className="tone-soft measure mt-5">Five ways into the boutique, from this week&rsquo;s arrivals to the rarest references we hold.</p>

            <ol className="tone-rule mt-12 border-t max-lg:hidden">
              {tiles.map((t, i) => (
                <li key={t.handle} className="tone-rule border-b">
                  <Link
                    href={`/collections/${t.handle}`}
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-5"
                    aria-describedby={`col-desc-${t.handle}`}
                  >
                    <span className={`heading text-[clamp(1.5rem,1rem+1vw,2rem)] transition-[opacity,translate] duration-500 ${i === active ? "translate-x-3" : "opacity-40"}`}>{t.title}</span>
                    <span className="tone-soft tnum spec">{t.count}</span>
                    <span
                      id={`col-desc-${t.handle}`}
                      className={`tone-soft spec col-span-2 overflow-hidden transition-all duration-500 ${i === active ? "mt-1 max-h-8 translate-x-3 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      {t.short}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link href="/collections/shop-all" className="spec link-line mt-8 self-start max-lg:hidden">
              Or browse all watches
            </Link>
          </div>

          {/* Desktop: one shelf, restocked as you move through the list */}
          <div className="relative col-span-7 col-start-6 self-center max-lg:hidden">
            {tiles.map((t, i) => (
              <Link
                key={t.handle}
                href={`/collections/${t.handle}`}
                tabIndex={-1}
                aria-hidden="true"
                className={`shelf-stage group block ${i === 0 ? "relative" : "absolute inset-0"}`}
                data-active={i === active}
              >
                <Shelf tile={t} sizes="20rem" />
                <span className="absolute inset-x-[4%] bottom-[6%] flex items-end justify-between">
                  <span className="heading text-3xl">{t.title}</span>
                  <ArrowUpRight className="size-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.2} />
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile and tablet: each collection keeps its own ground */}
          <ul className="rail col-span-12 -mx-[var(--gutter)] lg:hidden" style={{ gridAutoColumns: "min(80%, 22rem)" }}>
            {tiles.map((t) => {
              const tt = toneOf(t.handle);
              return (
                <li key={t.handle}>
                  <Link
                    href={`/collections/${t.handle}`}
                    data-tone={tt.dark ? "dark" : "light"}
                    className="collections block overflow-hidden rounded-[0.35rem] px-4 pb-5"
                    style={{ backgroundColor: tt.ground }}
                  >
                    <Shelf tile={t} sizes="40vw" compact />
                    <span className="-mt-2 flex items-baseline justify-between">
                      <span className="heading text-2xl">{t.title}</span>
                      <span className="tone-soft spec tnum">{t.count}</span>
                    </span>
                    <span className="tone-soft spec mt-1 block">{t.short}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
