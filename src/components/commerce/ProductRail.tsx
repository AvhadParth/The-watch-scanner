"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductSummary } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ProductRail({
  title,
  items,
  viewAll,
  tone = "sand",
  id,
}: {
  title: string;
  items: ProductSummary[];
  viewAll?: { label: string; href: string };
  tone?: "sand" | "mist" | "white";
  id: string;
}) {
  const rail = useRef<HTMLUListElement>(null);
  if (!items.length) return null;
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section aria-labelledby={id} className="py-16 lg:py-20">
      <div className="shell mb-8 flex items-end justify-between gap-6">
        <h2 id={id} className="display text-3xl">
          {title}
        </h2>
        <div className="flex items-center gap-4">
          {viewAll && (
            <Link href={viewAll.href} className="link-line hidden text-sm sm:inline">
              {viewAll.label}
            </Link>
          )}
          {items.length > 4 && (
            <div className="hidden gap-2 md:flex">
              <button type="button" className="icon-btn border border-navy/15" onClick={() => scroll(-1)} aria-label={`Scroll ${title} back`}>
                <ChevronLeft className="size-4" strokeWidth={1.5} />
              </button>
              <button type="button" className="icon-btn border border-navy/15" onClick={() => scroll(1)} aria-label={`Scroll ${title} forward`}>
                <ChevronRight className="size-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      </div>
      <ul ref={rail} className="rail mx-auto max-w-[var(--max)] pb-2" aria-label={title}>
        {items.map((p) => (
          <li key={p.handle}>
            <ProductCard product={p} tone={tone} sizes="(min-width: 1024px) 22vw, 72vw" />
          </li>
        ))}
      </ul>
      {viewAll && (
        <div className="shell mt-6 sm:hidden">
          <Link href={viewAll.href} className="link-line text-sm">
            {viewAll.label}
          </Link>
        </div>
      )}
    </section>
  );
}
