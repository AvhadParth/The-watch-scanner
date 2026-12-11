"use client";

import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { useCart, useUI } from "@/store";
import type { ProductSummary } from "@/lib/types";
import { checkoutUrl } from "@/lib/commerce";

export function AddToBag({ product, className = "", label = "Add to bag" }: { product: ProductSummary; className?: string; label?: string }) {
  const add = useCart((s) => s.add);
  const inBag = useCart((s) => s.lines.some((l) => l.variantId === product.variantId));
  const openCart = useUI((s) => s.openCart);
  const closeQuickView = useUI((s) => s.closeQuickView);
  const [justAdded, setJustAdded] = useState(false);

  if (!product.available) {
    return (
      <button type="button" disabled className={`btn btn-primary ${className}`}>
        Sold
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`btn btn-primary ${className}`}
      onClick={() => {
        if (!inBag) add(product);
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1600);
        closeQuickView();
        openCart();
      }}
    >
      {justAdded ? <Check className="size-4" aria-hidden="true" /> : <ShoppingBag className="size-4" strokeWidth={1.5} aria-hidden="true" />}
      {inBag ? "In your bag" : label}
    </button>
  );
}

/** Buy now goes straight to the store's Shopify checkout with this single watch. */
export function BuyNow({ product, className = "" }: { product: ProductSummary; className?: string }) {
  if (!product.available) return null;
  return (
    <a href={checkoutUrl([{ variantId: product.variantId, quantity: 1 }])} className={`btn btn-outline ${className}`}>
      Buy now
    </a>
  );
}
