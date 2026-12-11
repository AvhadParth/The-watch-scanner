"use client";

import { Heart } from "lucide-react";
import { useWishlist, useUI } from "@/store";
import type { ProductSummary } from "@/lib/types";

export function WishlistButton({
  product,
  className = "",
  withLabel = false,
}: {
  product: ProductSummary;
  className?: string;
  withLabel?: boolean;
}) {
  const saved = useWishlist((s) => s.items.some((i) => i.handle === product.handle));
  const toggle = useWishlist((s) => s.toggle);
  const notify = useUI((s) => s.notify);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={withLabel ? undefined : saved ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggle(product);
        notify(added ? "Saved to your wishlist" : "Removed from your wishlist", added ? { label: "View wishlist", href: "/wishlist" } : undefined);
      }}
      className={`group/wish inline-flex items-center gap-2 ${className}`}
    >
      <Heart
        className={`size-[1.15rem] transition-transform duration-300 group-active/wish:scale-75 ${saved ? "fill-current" : ""}`}
        strokeWidth={1.4}
        aria-hidden="true"
      />
      {withLabel && <span>{saved ? "Saved" : "Save to wishlist"}</span>}
    </button>
  );
}
