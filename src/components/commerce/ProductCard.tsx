"use client";

import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { Eye } from "lucide-react";
import type { ProductSummary } from "@/lib/types";
import { conditionLabel } from "@/lib/format";

export { conditionLabel };
import { useUI } from "@/store";
import { Price, TabbyLine } from "./Price";
import { WishlistButton } from "./WishlistButton";
import { StarMark } from "../ui/icons";

export function ProductCard({
  product,
  sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 70vw",
  tone = "sand",
  eager = false,
}: {
  product: ProductSummary;
  sizes?: string;
  tone?: "sand" | "mist" | "white";
  eager?: boolean;
}) {
  const openQuickView = useUI((s) => s.openQuickView);
  const bg = tone === "mist" ? "bg-mist" : tone === "white" ? "bg-white" : "bg-sand";
  const href = `/products/${product.handle}`;

  return (
    <article className="group relative flex flex-col">
      <div className={`card-media relative aspect-[4/5] overflow-hidden rounded-[0.35rem] ${bg}`}>
        <Link href={href} className="absolute inset-0 z-[1]" tabIndex={-1} aria-hidden="true" />
        {product.image ? (
          <>
            <ShopifyImage
                            src={product.image.src}
              alt={`${product.brand} ${product.title}${product.reference ? `, reference ${product.reference}` : ""}`}
              fill
              sizes={sizes}
              loading={eager ? "eager" : "lazy"}
              className={`watch-fit object-contain p-[7%] transition-[opacity,transform] duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.035] ${product.image2 ? "group-hover:opacity-0" : ""} ${product.available ? "" : "opacity-60 grayscale-[35%]"}`}
            />
            {product.image2 && (
              <ShopifyImage
                src={product.image2.src}
                alt=""
                fill
                sizes={sizes}
                loading="lazy"
                className="object-contain p-[9%] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <div className="grid h-full place-items-center spec text-ink-faint">Photograph coming soon</div>
        )}

        <div className="pointer-events-none absolute inset-x-3 top-3 z-[2] flex items-start justify-between">
          <span className="spec rounded-full bg-ivory/85 px-2.5 py-1 text-ink backdrop-blur-sm">
            {product.available ? conditionLabel(product) : "Sold"}
          </span>
        </div>
        <WishlistButton
          product={product}
          className="icon-btn pointer-events-auto absolute right-2 top-2 z-[3] bg-ivory/0 text-navy hover:bg-ivory/80"
        />

        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="spec absolute inset-x-3 bottom-3 z-[3] inline-flex translate-y-2 items-center justify-center gap-2 rounded-full bg-navy py-2.5 text-ivory opacity-0 transition-all duration-500 ease-[var(--ease-out-quint)] focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden"
        >
          <Eye className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          Quick view
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1">
        <p className="spec flex items-center gap-1.5 text-ink-soft">
          {product.brand}
          {product.officialRetailer && (
            <span className="inline-flex items-center gap-1 text-[#8a7650]">
              <StarMark className="size-2.5" />
              <span className="sr-only">Official UAE retailer</span>
            </span>
          )}
        </p>
        <h3 className="text-[0.975rem] font-medium leading-snug">
          <Link href={href} className="hover:underline hover:underline-offset-4 decoration-1">
            {product.title}
          </Link>
        </h3>
        {product.reference && <p className="spec text-ink-faint">Ref. {product.reference}</p>}
        <div className="mt-auto pt-2">
          <p className={`text-[0.95rem] font-semibold ${product.available ? "" : "text-ink-faint"}`}>
            <Price aed={product.price} />
          </p>
          {product.available && <TabbyLine aed={product.price} className="spec block pt-0.5 text-ink-faint" />}
        </div>
      </div>
    </article>
  );
}
