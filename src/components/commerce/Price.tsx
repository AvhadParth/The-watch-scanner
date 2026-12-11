"use client";

import { formatPrice, tabbyInstalment } from "@/lib/format";
import { site } from "@/lib/site";
import { usePrefs } from "@/store";

export function Price({ aed, className = "" }: { aed: number; className?: string }) {
  const currency = usePrefs((s) => s.currency);
  const eurPerUsd = usePrefs((s) => s.eurPerUsd);
  if (!aed) return <span className={className}>Price on request</span>;
  return (
    <span className={`tnum ${className}`}>
      {currency !== "AED" && <span className="sr-only">Approximately </span>}
      {currency !== "AED" ? "≈ " : ""}
      {formatPrice(aed, currency, eurPerUsd)}
    </span>
  );
}

export function TabbyLine({ aed, className = "" }: { aed: number; className?: string }) {
  if (!aed || aed > site.tabbyLimit) return null;
  return (
    <span className={`tnum ${className}`}>
      or 4 interest-free payments of {formatPrice(tabbyInstalment(aed))} with Tabby
    </span>
  );
}
