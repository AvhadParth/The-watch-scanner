"use client";

import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useUI } from "@/store";
import { useDialog } from "../ui/useDialog";
import type { Brand, ProductSummary } from "@/lib/types";
import { Price } from "./Price";
import { conditionLabel } from "./ProductCard";

interface Suggestions {
  brands: Brand[];
  models: { label: string; q: string }[];
  products: ProductSummary[];
  total: number;
}

const POPULAR = ["Submariner", "Daytona", "GMT-Master", "Royal Oak", "Nautilus", "Santos", "126610LN", "Day-Date"];

export function SearchOverlay({ topBrands }: { topBrands: { handle: string; title: string }[] }) {
  const open = useUI((s) => s.searchOpen);
  const close = useUI((s) => s.closeSearch);
  const onClose = useCallback(() => close(), [close]);
  const ref = useDialog<HTMLDialogElement>(open, onClose);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [data, setData] = useState<Suggestions | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const listId = useId();

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => {
    const query = q.trim();
    // An empty query shows the default panel; stale results are hidden at render time.
    if (!query) return;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        setData(await res.json());
        setError(false);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setError(true);
      } finally {
        setLoading(false);
      }
    }, 160);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  const go = (href: string) => {
    close();
    router.push(href);
  };

  return (
    <dialog ref={ref} className="overlay-full" aria-label="Search watches">
      <div className="flex h-full flex-col overflow-y-auto">
        <div className="shell flex items-center justify-between py-5">
          <p className="spec text-ink-soft">Search by brand, model or reference number</p>
          <button type="button" onClick={close} className="icon-btn" aria-label="Close search">
            <X className="size-5" strokeWidth={1.4} />
          </button>
        </div>

        <form
          role="search"
          className="shell"
          onSubmit={(e) => {
            e.preventDefault();
            if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`);
          }}
        >
          <label htmlFor="site-search" className="sr-only">
            Search watches
          </label>
          <div className="relative flex items-center border-b border-navy pb-3">
            <Search className="mr-4 size-7 flex-none text-ink-soft" strokeWidth={1.2} aria-hidden="true" />
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Royal Oak, 126710BLRO, Cartier…"
              className="display w-full bg-transparent text-[clamp(2rem,6vw,4.5rem)] leading-tight placeholder:text-ink/20 focus:outline-none"
              autoComplete="off"
              aria-controls={listId}
              enterKeyHint="search"
            />
            {loading && <span className="spec absolute right-0 top-1/2 -translate-y-1/2 text-ink-faint">Searching…</span>}
          </div>
        </form>

        <div className="shell flex-1 py-10" id={listId} aria-live="polite">
          {!q.trim() && (
            <div className="grid gap-12 md:grid-cols-12">
              <section className="md:col-span-5">
                <h2 className="spec mb-4 text-ink-soft">Popular searches</h2>
                <ul className="flex flex-wrap gap-2">
                  {POPULAR.map((p) => (
                    <li key={p}>
                      <button type="button" onClick={() => setQ(p)} className="rounded-full border border-stone px-4 py-2 text-sm transition-colors hover:border-navy">
                        {p}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="md:col-span-6 md:col-start-7">
                <h2 className="spec mb-4 text-ink-soft">Brands</h2>
                <ul className="columns-2 gap-8">
                  {topBrands.map((b) => (
                    <li key={b.handle} className="break-inside-avoid">
                      <Link href={`/collections/${b.handle}`} onClick={close} className="heading block py-1.5 text-2xl hover:opacity-60">
                        {b.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {error && q.trim() && <p className="text-ink-soft">Search isn&rsquo;t responding. Check your connection and try again.</p>}

          {data && q.trim() && (
            <div className="grid gap-12 lg:grid-cols-12">
              <aside className="space-y-8 lg:col-span-3">
                {data.brands.length > 0 && (
                  <section>
                    <h2 className="spec mb-3 text-ink-soft">Brands</h2>
                    <ul className="space-y-1">
                      {data.brands.map((b) => (
                        <li key={b.handle}>
                          <Link href={`/collections/${b.handle}`} onClick={close} className="heading text-xl hover:opacity-60">
                            {b.title} <span className="spec text-ink-faint">{b.count}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {data.models.length > 0 && (
                  <section>
                    <h2 className="spec mb-3 text-ink-soft">Models</h2>
                    <ul className="space-y-1">
                      {data.models.map((m) => (
                        <li key={m.q}>
                          <button type="button" className="text-left hover:underline" onClick={() => go(`/search?q=${encodeURIComponent(m.q)}`)}>
                            {m.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </aside>

              <section className="lg:col-span-9">
                <div className="mb-4 flex items-baseline justify-between">
                  <h2 className="spec text-ink-soft">
                    {data.total === 0 ? "No watches found" : `${data.total} ${data.total === 1 ? "watch" : "watches"}`}
                  </h2>
                  {data.total > data.products.length && (
                    <button type="button" className="spec link-line" onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)}>
                      See all results
                    </button>
                  )}
                </div>
                {data.total === 0 ? (
                  <div className="max-w-lg space-y-3 text-ink-soft">
                    <p>Nothing in stock matches &ldquo;{q}&rdquo;. Try a brand, a model name or the reference without spaces.</p>
                    <p>
                      Looking for something specific? Our specialists can usually source a reference in 3 to 14 working days.{" "}
                      <a className="link-line text-ink" href={`https://wa.me/971565661166?text=${encodeURIComponent(`Hello, I'm looking for: ${q}`)}`} target="_blank" rel="noopener">
                        Ask on WhatsApp
                      </a>
                    </p>
                  </div>
                ) : (
                  <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                    {data.products.map((p) => (
                      <li key={p.handle}>
                        <Link
                          href={`/products/${p.handle}`}
                          onClick={close}
                          className="group flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-sand"
                        >
                          <span className="relative block aspect-[4/5] w-16 flex-none overflow-hidden rounded bg-sand">
                            {p.image && <ShopifyImage src={p.image.src} alt="" fill sizes="64px" className="watch-fit object-contain p-1" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="spec block text-ink-soft">
                              {p.brand} <span className="text-ink-faint">{p.available ? conditionLabel(p) : "Sold"}</span>
                            </span>
                            <span className="block truncate font-medium">{p.title}</span>
                            <span className="spec block text-ink-faint">{p.reference && `Ref. ${p.reference}`}</span>
                          </span>
                          <span className="text-sm font-semibold">
                            <Price aed={p.price} />
                          </span>
                          <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
