import Link from "next/link";
import { Suspense } from "react";
import { queryProducts, SORTS, type SortKey, type Filters } from "@/lib/catalog";
import { ProductCard } from "../commerce/ProductCard";
import { FilterProvider, PendingGrid } from "./FilterState";
import { ActiveFilters, FilterSidebar, MobileFilters, SortSelect } from "./Filters";
import { BezelRing } from "../ui/BezelRing";
import { Breadcrumbs } from "../ui/Breadcrumbs";
import { whatsappLink } from "@/lib/site";

interface Props {
  collection: string;
  q?: string;
  filters: Filters;
  sort: SortKey;
  page: number;
  searchParams: Record<string, string | string[] | undefined>;
  heading?: string;
  intro?: string;
  crumbs: { label: string; href?: string }[];
}

export function CollectionView({ collection, q, filters, sort, page, searchParams, heading, intro, crumbs }: Props) {
  const { def, total, items, hasMore, facets, active } = queryProducts({ collection, q, filters, sort, page });
  const dark = collection === "collector-s-vault";

  const nextParams = new URLSearchParams();
  for (const [k, v] of Object.entries(searchParams)) if (typeof v === "string") nextParams.set(k, v);
  nextParams.set("page", String(page + 1));

  return (
    <FilterProvider>
      <header data-header-theme={dark ? "dark" : undefined} className={`relative overflow-hidden pt-[var(--header-h)] ${dark ? "on-dark bg-midnight text-ivory" : "bg-mist"}`}>
        {dark && <BezelRing tone="light" className="pointer-events-none absolute -right-[12vw] top-1/2 w-[46vw] -translate-y-1/2 opacity-40" />}
        <div className="shell relative pb-14 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs crumbs={crumbs} dark={dark} />
          <div className="grid-12 mt-8 items-end gap-y-6">
            <h1 className="display col-span-12 text-6xl lg:col-span-8">{heading ?? def.title}</h1>
            <div className="col-span-12 lg:col-span-4">
              <p className={`measure ${dark ? "text-ivory/70" : "text-ink-soft"}`}>{intro ?? def.intro}</p>
              <p className="tnum spec mt-4">
                {total} {total === 1 ? "watch" : "watches"}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="shell grid gap-x-[var(--gutter)] pb-24 pt-8 lg:grid-cols-[16rem_1fr] xl:grid-cols-[17rem_1fr]">
        <Suspense>
          <FilterSidebar groups={facets} />
        </Suspense>

        <div>
          <div className="sticky top-[var(--header-h)] z-20 -mx-[var(--gutter)] mb-6 flex flex-wrap items-center justify-between gap-3 bg-ivory/95 px-[var(--gutter)] py-3 backdrop-blur lg:static lg:mx-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
            <div className="flex items-center gap-3">
              <MobileFilters groups={facets} total={total} />
              <p className="tnum spec text-ink-soft max-sm:hidden" aria-live="polite">
                Showing {items.length} of {total}
              </p>
            </div>
            <SortSelect value={sort} options={SORTS} />
          </div>
          <div className="mb-6">
            <ActiveFilters active={active} />
          </div>

          <PendingGrid>
            {items.length === 0 ? (
              <div className="rounded-[0.35rem] border border-stone px-6 py-16 text-center sm:px-16">
                <p className="heading text-3xl">No watches match these filters.</p>
                <p className="mx-auto mt-3 max-w-md text-ink-soft">
                  Remove a filter to see more, or tell us the reference you&rsquo;re after. We can usually source it in 3 to 14 working days.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href={`/collections/${def.handle}`} className="btn btn-primary">
                    Clear filters
                  </Link>
                  <a href={whatsappLink(`Hello, I'm looking for${q ? `: ${q}` : " a specific watch"}.`)} target="_blank" rel="noopener" className="btn btn-outline">
                    Ask us to source it
                  </a>
                </div>
              </div>
            ) : (
              <ul className="grid grid-cols-2 gap-x-[clamp(0.75rem,2vw,1.75rem)] gap-y-12 md:grid-cols-3 2xl:grid-cols-4">
                {items.map((p, i) => (
                  <li key={p.handle}>
                    <ProductCard product={p} eager={i < 4} sizes="(min-width: 1536px) 20vw, (min-width: 768px) 26vw, 46vw" />
                  </li>
                ))}
              </ul>
            )}
          </PendingGrid>

          {hasMore && (
            <div className="mt-16 flex flex-col items-center gap-4">
              <p className="tnum spec text-ink-soft">
                You&rsquo;ve seen {items.length} of {total}
              </p>
              <div className="h-px w-48 bg-stone">
                <div className="h-px bg-navy" style={{ width: `${(items.length / total) * 100}%` }} />
              </div>
              <Link href={`?${nextParams.toString()}`} scroll={false} className="btn btn-outline" rel="next">
                Load more watches
              </Link>
            </div>
          )}
        </div>
      </div>
    </FilterProvider>
  );
}
