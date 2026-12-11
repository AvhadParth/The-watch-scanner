"use client";

import { ChevronDown } from "lucide-react";
import { usePrefs } from "@/store";
import { CURRENCIES, type Currency } from "@/lib/format";

/* Round flags drawn inline: emoji flags don't render on Windows, and these stay crisp at 16px. */
function Flag({ code }: { code: Currency }) {
  return (
    <svg viewBox="0 0 20 20" className="size-4 shrink-0 overflow-hidden rounded-full ring-1 ring-current/20" aria-hidden="true">
      <defs>
        <clipPath id={`flag-${code}`}>
          <circle cx="10" cy="10" r="10" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-${code})`}>
        {code === "AED" && (
          <>
            <rect width="20" height="7" fill="#00732f" />
            <rect y="6.67" width="20" height="6.67" fill="#fff" />
            <rect y="13.33" width="20" height="6.67" fill="#000" />
            <rect width="6" height="20" fill="#ff0000" />
          </>
        )}
        {code === "USD" && (
          <>
            <rect width="20" height="20" fill="#fff" />
            {[0, 2, 4, 6, 8, 10, 12].map((i) => (
              <rect key={i} y={i * 1.54} width="20" height="1.54" fill="#b22234" />
            ))}
            <rect width="9.5" height="10.8" fill="#3c3b6e" />
          </>
        )}
        {code === "EUR" && (
          <>
            <rect width="20" height="20" fill="#003399" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return <circle key={i} cx={10 + Math.sin(a) * 5.4} cy={10 - Math.cos(a) * 5.4} r="0.85" fill="#ffcc00" />;
            })}
          </>
        )}
      </g>
    </svg>
  );
}

/** Display currency for every price on the site. Prices are held, and charged, in AED. */
export function CurrencySwitch({ className = "" }: { className?: string }) {
  const currency = usePrefs((s) => s.currency);
  const setCurrency = usePrefs((s) => s.setCurrency);
  return (
    <label className={`relative inline-flex h-10 items-center rounded-full transition-colors hover:bg-current/10 ${className}`}>
      <span className="sr-only">Show prices in</span>
      <span className="pointer-events-none absolute left-2.5">
        <Flag code={currency} />
      </span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        className="tnum h-10 cursor-pointer appearance-none rounded-full bg-transparent pl-8 pr-7 text-[0.8125rem] font-medium text-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code} className="bg-white text-ink">
            {c.code}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 size-3.5" strokeWidth={1.6} aria-hidden="true" />
    </label>
  );
}
