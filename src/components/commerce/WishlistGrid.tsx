"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/store";
import type { ProductSummary } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "../ui/icons";

/**
 * Saved watches live in the browser. On load, each is refreshed from the
 * catalogue so a sold watch or a changed price shows as it is now.
 */
export function WishlistGrid() {
  const items = useWishlist((s) => s.items);
  const [ready, setReady] = useState(false);
  const [fresh, setFresh] = useState<Record<string, ProductSummary | null>>({});

  useEffect(() => {
    const done = () => setReady(true);
    if (useWishlist.persist.hasHydrated()) done();
    else return useWishlist.persist.onFinishHydration(done);
  }, []);

  useEffect(() => {
    if (!ready || !items.length) return;
    const ctrl = new AbortController();
    Promise.all(
      items.map((i) =>
        fetch(`/api/products/${i.handle}?summary=1`, { signal: ctrl.signal })
          .then((r) => (r.ok ? (r.json() as Promise<ProductSummary>) : i))
          .then((p) => [i.handle, p] as const)
          .catch(() => [i.handle, i] as const)
      )
    ).then((pairs) => setFresh(Object.fromEntries(pairs)));
    return () => ctrl.abort();
  }, [ready, items]);

  if (!ready) return <div className="mt-12 h-96 animate-pulse rounded-[0.35rem] bg-mist" aria-hidden="true" />;

  if (!items.length) {
    return (
      <div className="mt-12 grid place-items-start gap-6 rounded-[0.5rem] bg-mist p-10 lg:p-16">
        <Heart className="size-8" strokeWidth={1.2} aria-hidden="true" />
        <h2 className="display text-3xl">Nothing saved yet</h2>
        <p className="measure text-ink-soft">Tap the heart on any watch to keep it here, so you can compare and come back to it.</p>
        <Link href="/collections/shop-all" className="btn btn-primary">
          Browse watches
        </Link>
      </div>
    );
  }

  const list = items.map((i) => (i.handle in fresh ? fresh[i.handle] : i)).filter((p): p is ProductSummary => Boolean(p));
  const message = `Hello, I'm interested in these watches:\n${list.map((p) => `${p.brand} ${p.title}${p.reference ? ` (${p.reference})` : ""}`).join("\n")}`;

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-5">
        <p className="tnum text-sm">
          {list.length} saved {list.length === 1 ? "watch" : "watches"}
        </p>
        <a href={whatsappLink(message)} target="_blank" rel="noopener" className="link-line inline-flex items-center gap-2 text-sm">
          <WhatsAppIcon /> Ask an advisor about these
        </a>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-12 md:grid-cols-3 xl:grid-cols-4">
        {list.map((p) => (
          <li key={p.handle}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
