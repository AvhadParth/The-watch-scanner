"use client";

import { useEffect, useState } from "react";
import type { ProductSummary } from "@/lib/types";
import { Price } from "../commerce/Price";
import { AddToBag } from "../commerce/AddToBag";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "../ui/icons";

/** Mobile: once the main buttons scroll away, keep the price and the next step in reach. */
export function StickyBar({ product }: { product: ProductSummary }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById("pdp-actions");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-ivory/95 px-[var(--gutter)] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-500 ease-[var(--ease-out-quint)] lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      inert={!show}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            {product.brand} {product.title}
          </p>
          <Price aed={product.price} className="text-sm text-ink-soft" />
        </div>
        {product.price && product.available ? (
          <AddToBag product={product} label="Add to bag" className="btn-sm flex-none" />
        ) : (
          <a href={whatsappLink(`Hello, I'm interested in the ${product.brand} ${product.title}.`)} target="_blank" rel="noopener" className="btn btn-primary btn-sm flex-none">
            <WhatsAppIcon /> Enquire
          </a>
        )}
      </div>
    </div>
  );
}
