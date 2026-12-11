"use client";

import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProductSummary } from "@/lib/types";
import { Price, TabbyLine } from "../commerce/Price";
import { WishlistButton } from "../commerce/WishlistButton";
import { ProductCard, conditionLabel } from "../commerce/ProductCard";

export type EditItem = ProductSummary & { details: { label: string; value: string }[] };

function Details({ item, className = "" }: { item: EditItem; className?: string }) {
  return (
    <dl className={`grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1.5 text-[0.8125rem] ${className}`}>
      {item.details.map((d) => (
        <div key={d.label} className="contents">
          <dt className="text-ink-faint">{d.label}</dt>
          <dd className="tnum line-clamp-2">{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Feature({ item }: { item: EditItem }) {
  const href = `/products/${item.handle}`;
  return (
    <article className="group relative flex h-full min-h-[34rem] flex-col overflow-hidden rounded-[0.35rem] bg-mist">
      <Link href={href} className="absolute inset-0 z-[2]" aria-label={`${item.brand} ${item.title}`} />
      {/* The reference, engraved down the case side */}
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute right-[3%] top-6 z-0 whitespace-nowrap text-[clamp(1.4rem,1.9vw,2.3rem)] leading-none text-navy/[0.09] [writing-mode:vertical-rl]"
      >
        {item.reference}
      </span>
      <div className="relative z-[1] min-h-0 flex-1">
        {item.image && (
          <ShopifyImage
            src={item.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="watch-fit scale-[1.12] object-contain py-[3%] transition-transform duration-[1.4s] ease-[var(--ease-out-quint)] group-hover:scale-[1.16]"
          />
        )}
      </div>
      <WishlistButton product={item} className="icon-btn absolute right-3 top-3 z-[3] text-navy hover:bg-ivory/70" />
      <div className="relative z-[1] grid gap-4 border-t border-navy/10 p-6 sm:grid-cols-[1fr_auto] sm:items-end lg:p-8">
        <div>
          <p className="spec text-ink-soft">
            {item.brand} <span className="ml-2 text-ink-faint">{conditionLabel(item)}</span>
          </p>
          <h3 className="heading mt-1.5 text-[clamp(1.6rem,1.1rem+1.4vw,2.4rem)]">{item.title}</h3>
          <p className="spec tnum mt-1.5 text-ink-faint">Ref. {item.reference}</p>
        </div>
        <div className="sm:text-right">
          <p className="tnum text-xl font-semibold">
            <Price aed={item.price} />
          </p>
          <p className="spec text-ink-soft">{item.available ? "Available now" : "Sold"}</p>
        </div>
      </div>
    </article>
  );
}

function Support({ item }: { item: EditItem }) {
  const href = `/products/${item.handle}`;
  return (
    <article className="group relative grid h-full grid-cols-[44%_1fr] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-[0.35rem] bg-sand max-sm:grid-cols-[40%_1fr]">
      <Link href={href} className="absolute inset-0 z-[2]" aria-label={`${item.brand} ${item.title}`} />
      <div className="relative h-full min-h-0 bg-[radial-gradient(circle_at_50%_50%,#fff,transparent_70%)] max-lg:min-h-[13rem]">
        {item.image && (
          <ShopifyImage
            src={item.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 18vw, 40vw"
            className="watch-fit object-contain p-[6%] transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-[1.06]"
          />
        )}
      </div>
      <div className="relative z-[1] flex min-h-0 flex-col justify-between gap-4 overflow-hidden p-5 lg:p-7">
        <div>
          <p className="spec text-ink-soft">
            {item.brand} <span className="ml-2 text-ink-faint">{conditionLabel(item)}</span>
          </p>
          <h3 className="heading mt-1.5 text-[1.2rem] lg:text-[1.35rem]">{item.title}</h3>
          <p className="spec tnum mt-1 text-ink-faint">Ref. {item.reference}</p>
        </div>
        <Details item={{ ...item, details: item.details.filter((d) => d.label === "Case" || d.label === "Year") }} className="max-xl:hidden" />
        <div>
          <p className="tnum font-semibold">
            <Price aed={item.price} />
          </p>
          <TabbyLine aed={item.price} className="spec block text-ink-faint" />
        </div>
      </div>
      <WishlistButton product={item} className="icon-btn absolute left-2 top-2 z-[3] text-navy hover:bg-ivory/70" />
    </article>
  );
}

export function CollectorsEdit({ feature, supporting, justIn }: { feature: EditItem; supporting: EditItem[]; justIn: ProductSummary[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section aria-labelledby="edit-title" className="bg-white pb-24 pt-20 lg:pb-32 lg:pt-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id="edit-title" className="display text-[clamp(2.1rem,1.3rem+2.4vw,3.6rem)]">
            The Collector&rsquo;s Edit
          </h2>
          <p className="max-w-[26rem] text-[0.9375rem] text-ink-soft lg:pb-2">
            Chosen from this week&rsquo;s arrivals by the team at Nikki Beach. Each piece has been through our six-point inspection.
          </p>
        </div>

        <div className="mt-10 grid gap-[var(--gutter)] lg:mt-14 lg:h-[clamp(36rem,70svh,46rem)] lg:grid-cols-12 lg:grid-rows-2">
          <div className="lg:col-span-7 lg:row-span-2">
            <Feature item={feature} />
          </div>
          {supporting.map((s) => (
            <div key={s.handle} className="lg:col-span-5">
              <Support item={s} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 lg:mt-32">
        <div className="shell mb-8 flex items-end justify-between gap-6">
          <div>
            <h3 className="heading text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)]">Just in</h3>
            <p className="spec mt-1 text-ink-soft">Listed this week, newest first</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/collections/new-arrivals" className="spec link-line mr-4 max-sm:hidden">
              All new arrivals
            </Link>
            <button type="button" onClick={() => scroll(-1)} className="icon-btn border border-stone" aria-label="Scroll back">
              <ArrowLeft className="size-4" strokeWidth={1.4} />
            </button>
            <button type="button" onClick={() => scroll(1)} className="icon-btn border border-stone" aria-label="Scroll forward">
              <ArrowRight className="size-4" strokeWidth={1.4} />
            </button>
          </div>
        </div>
        <ul ref={rail} className="rail mx-auto max-w-[var(--max)] pb-2" aria-label="New arrivals">
          {justIn.map((p) => (
            <li key={p.handle}>
              <ProductCard product={p} sizes="(min-width: 768px) 22vw, 72vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
