import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductImage } from "@/lib/types";
import { Price } from "../commerce/Price";
import { StarMark } from "../ui/icons";

export interface BrandTile {
  handle: string;
  title: string;
  available: number;
  image: ProductImage | null;
  alt: ProductImage | null;
  from: number;
}

/** One compartment of the display tray: the house, how many are in stock, its most coveted piece. */
function Compartment({ b, small = false }: { b: BrandTile; small?: boolean }) {
  return (
    <li className="bg-white">
      <Link href={`/collections/${b.handle}`} className="group relative flex h-full flex-col p-4 transition-colors duration-500 hover:bg-mist sm:p-5 lg:p-6">
        <span className="relative z-[1] flex items-baseline justify-between gap-3">
          <span className={`heading leading-tight ${small ? "text-base sm:text-lg" : "text-[clamp(1.05rem,0.8rem+0.8vw,1.6rem)]"}`}>{b.title}</span>
          <span className="spec tnum shrink-0 text-ink-faint">
            {b.available}
            <span className="sr-only"> in stock</span>
          </span>
        </span>

        <span className={`relative my-3 block ${small ? "aspect-[4/3]" : "aspect-[6/5]"}`}>
          {b.image && (
            <ShopifyImage
              src={b.image.src}
              alt=""
              fill
              sizes={small ? "(min-width: 1024px) 14vw, 40vw" : "(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"}
              className={`watch-fit scale-[1.08] object-contain transition-[opacity,scale] duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.12] ${b.alt ? "lg:group-hover:opacity-0" : ""}`}
            />
          )}
          {b.alt && (
            <ShopifyImage
              src={b.alt.src}
              alt=""
              fill
              sizes="22vw"
              className="watch-fit scale-[1.02] object-contain opacity-0 transition-[opacity,scale] duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.08] group-hover:opacity-100 max-lg:hidden"
            />
          )}
        </span>

        <span className="relative z-[1] mt-auto flex items-center justify-between gap-2 text-[0.8125rem] text-ink-soft">
          <span>{b.from > 0 ? <>From <Price aed={b.from} /></> : "Price on request"}</span>
          <ArrowUpRight
            className="size-4 shrink-0 opacity-0 transition-[opacity,translate] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 max-lg:hidden"
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </span>
      </Link>
    </li>
  );
}

export function BrandIndex({
  houses,
  official,
  totalBrands,
  letters,
}: {
  houses: BrandTile[];
  official: BrandTile[];
  totalBrands: number;
  letters: string[];
}) {
  return (
    <section aria-labelledby="brands-title" className="bg-ivory py-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 id="brands-title" className="display text-5xl">
            Shop by brand
          </h2>
          <nav aria-label="All brands by letter" className="flex max-w-[34rem] flex-col items-start gap-3 lg:items-end">
            <Link href="/brands" className="spec link-line">
              All {totalBrands} brands, A to Z
            </Link>
            <ul className="flex flex-wrap gap-0.5 max-sm:hidden lg:justify-end">
              {letters.map((l) => (
                <li key={l}>
                  <Link
                    href={`/brands#letter-${l}`}
                    aria-label={`Brands starting with ${l}`}
                    className="tnum grid size-8 place-items-center rounded-full text-[0.8125rem] text-ink-soft transition-colors hover:bg-navy hover:text-ivory"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-px border border-stone bg-stone sm:grid-cols-3 lg:grid-cols-4" aria-label="Brands">
          {houses.map((b) => (
            <Compartment key={b.handle} b={b} />
          ))}
        </ul>

        {official.length > 0 && (
          <div className="grid border border-t-0 border-stone bg-mist lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            <div className="flex flex-col justify-center gap-2 p-5 lg:p-6">
              <p className="heading flex items-center gap-2 text-lg">
                <StarMark className="size-3.5 text-[#8a7650]" aria-hidden="true" />
                Official UAE retailer
              </p>
              <p className="max-w-[18rem] text-[0.875rem] text-ink-soft">New pieces, sold with the brand&rsquo;s own warranty.</p>
            </div>
            <ul
              className="grid grid-cols-2 gap-px bg-stone max-lg:border-t max-lg:border-stone sm:grid-cols-4 lg:border-l lg:border-stone"
              aria-label="Official retailer brands"
            >
              {official.map((b) => (
                <Compartment key={b.handle} b={b} small />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
