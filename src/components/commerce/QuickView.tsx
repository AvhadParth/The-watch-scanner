"use client";

import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { useUI } from "@/store";
import { useDialog, backdropClose } from "../ui/useDialog";
import type { Product } from "@/lib/types";
import { Price, TabbyLine } from "./Price";
import { AddToBag } from "./AddToBag";
import { WishlistButton } from "./WishlistButton";
import { conditionLabel } from "./ProductCard";

export function QuickView() {
  const product = useUI((s) => s.quickView);
  const close = useUI((s) => s.closeQuickView);
  const onClose = useCallback(() => close(), [close]);
  const ref = useDialog<HTMLDialogElement>(Boolean(product), onClose);
  const [detail, setDetail] = useState<Product | null>(null);
  const [active, setActive] = useState(0);

  // A different watch starts fresh (adjusting state during render, not in an effect).
  const [shownFor, setShownFor] = useState(product);
  if (shownFor !== product) {
    setShownFor(product);
    setDetail(null);
    setActive(0);
  }

  useEffect(() => {
    if (!product) return;
    const ctrl = new AbortController();
    fetch(`/api/products/${product.handle}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then(setDetail)
      .catch(() => {});
    return () => ctrl.abort();
  }, [product]);

  const images = detail?.images ?? (product?.image ? [product.image] : []);
  const s = detail?.specs;
  const rows = s
    ? ([
        ["Reference", s.reference],
        ["Year", s.year],
        ["Case", [s.caseSize, s.caseMaterial].filter(Boolean).join(", ")],
        ["Dial", s.dial],
        ["Movement", s.movement],
        ["Bracelet", s.bracelet],
        ["Included", s.inclusions],
      ] as [string, string | null][]).filter(([, v]) => v)
    : [];

  return (
    <dialog ref={ref} className="modal-center" aria-labelledby="qv-title" onClick={backdropClose} {...({ closedby: "any" } as Record<string, string>)}>
      {product && (
        <div className="grid max-h-[inherit] overflow-y-auto md:grid-cols-2">
          <div className="relative bg-sand">
            <div className="relative aspect-[4/5]">
              {images[active] && (
                <ShopifyImage src={images[active].src} alt={`${product.brand} ${product.title}`} fill sizes="(min-width: 768px) 32rem, 100vw" className={`${active === 0 ? "watch-fit " : ""}object-contain p-10`} />
              )}
            </div>
            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2" role="group" aria-label="Choose image">
                {images.slice(0, 6).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Image ${i + 1}`}
                    aria-pressed={i === active}
                    className={`h-1 w-6 rounded-full transition-colors ${i === active ? "bg-navy" : "bg-navy/20"}`}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col p-7 md:p-10">
            <div className="flex items-start justify-between gap-4">
              <p className="spec text-ink-soft">{product.brand}</p>
              <form method="dialog">
                <button className="icon-btn -mr-2 -mt-2" aria-label="Close quick view">
                  <X className="size-5" strokeWidth={1.4} />
                </button>
              </form>
            </div>
            <h1 id="qv-title" className="heading mt-1 text-3xl">
              {product.title}
            </h1>
            <p className="spec mt-2 text-ink-soft">{product.available ? conditionLabel(product) : "Sold"}</p>
            <p className="mt-6 text-2xl font-semibold">
              <Price aed={product.price} />
            </p>
            {product.available && <TabbyLine aed={product.price} className="spec mt-1 block text-ink-faint" />}
            <dl className="mt-6 divide-y divide-stone border-y border-stone text-sm">
              {rows.length === 0 && <div className="py-3 text-ink-faint">Loading details…</div>}
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 py-2.5">
                  <dt className="text-ink-soft">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <AddToBag product={product} className="w-full" />
              <div className="flex items-center justify-between">
                <Link href={`/products/${product.handle}`} onClick={close} className="spec link-line">
                  View full details
                </Link>
                <WishlistButton product={product} withLabel className="spec" />
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
