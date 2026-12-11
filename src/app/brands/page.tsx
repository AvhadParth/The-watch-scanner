import type { Metadata } from "next";
import Link from "next/link";
import { brands } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { StarMark } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Watch brands A to Z",
  description: "Every watch brand at The Watch Scanner in Dubai, from Audemars Piguet and Patek Philippe to Rolex and Richard Mille, with the number of watches in stock.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  const sorted = [...brands].filter((b) => b.count > 0).sort((a, b) => a.title.localeCompare(b.title));
  const groups = new Map<string, typeof sorted>();
  for (const b of sorted) {
    const k = /[a-z]/i.test(b.title[0]) ? b.title[0].toUpperCase() : "#";
    groups.set(k, [...(groups.get(k) ?? []), b]);
  }
  const letters = [...groups.keys()];
  const official = sorted.filter((b) => b.officialRetailer);

  return (
    <>
      <section aria-labelledby="brands-h1" className="bg-mist pt-[calc(var(--header-h)+1.5rem)]">
        <div className="shell pb-14 lg:pb-20">
          <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]} />
          <div className="grid-12 mt-8 items-end gap-y-6">
            <h1 id="brands-h1" className="display col-span-12 text-6xl lg:col-span-7">
              Brands, A to Z
            </h1>
            <p className="col-span-12 text-ink-soft lg:col-span-4 lg:col-start-9">
              {sorted.length} brands, each with the number of watches available now. We are the official UAE retailer for {official.map((b) => b.title).join(", ").replace(/, ([^,]*)$/, " and $1")}.
            </p>
          </div>
        </div>
      </section>

      <nav aria-label="Jump to letter" className="sticky top-[var(--header-h)] z-20 border-b border-stone bg-ivory/95 backdrop-blur">
        <ul className="shell flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {letters.map((l) => (
            <li key={l}>
              <a href={`#letter-${l}`} className="tnum grid size-9 place-items-center rounded-full text-sm hover:bg-mist">
                {l}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell py-16 lg:py-24">
        {letters.map((l) => (
          <section key={l} id={`letter-${l}`} aria-labelledby={`h-${l}`} className="grid scroll-mt-[calc(var(--header-h)+4rem)] gap-6 border-t border-navy/15 py-10 lg:grid-cols-[8rem_1fr]">
            <h2 id={`h-${l}`} className="display text-5xl text-ink-faint">
              {l}
            </h2>
            <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">
              {groups.get(l)!.map((b) => (
                <li key={b.handle}>
                  <Link href={`/collections/${b.handle}`} className="group flex items-baseline justify-between gap-4 border-b border-transparent py-3 hover:border-navy/20">
                    <span className="heading flex items-center gap-2 text-2xl transition-transform duration-300 group-hover:translate-x-1">
                      {b.title}
                      {b.officialRetailer && (
                        <span className="inline-flex" title="Official UAE retailer">
                          <StarMark className="size-3 text-champagne" />
                          <span className="sr-only">, official UAE retailer</span>
                        </span>
                      )}
                    </span>
                    <span className="tnum text-sm text-ink-soft">
                      {b.available ? `${b.available} available` : "Sold out"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
