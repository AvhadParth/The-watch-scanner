"use client";

import { useId } from "react";
import { usePrefs } from "@/store";
import { COUNTRIES, GCC } from "@/lib/site";
import { CURRENCIES, type Currency } from "@/lib/format";

/** Country (for delivery messaging) and display currency. Checkout always charges AED. */
export function PrefsSelect({ dark = false }: { dark?: boolean }) {
  const { country, currency, setCountry, setCurrency } = usePrefs();
  const id = useId();
  const cls = `field ${dark ? "field-dark" : ""} min-h-11 py-2 text-sm`;
  const zone = country === "United Arab Emirates" ? "Complimentary insured delivery within the UAE." : GCC.includes(country) ? "Insured delivery to the GCC." : "Insured worldwide delivery, quoted at checkout.";
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-[1fr_7rem] gap-3">
        <div>
          <label htmlFor={`${id}-country`} className={`spec mb-1.5 block ${dark ? "text-ivory/60" : "text-ink-soft"}`}>
            Ship to
          </label>
          <select id={`${id}-country`} className={cls} value={country} onChange={(e) => setCountry(e.target.value)}>
            {COUNTRIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-currency`} className={`spec mb-1.5 block ${dark ? "text-ivory/60" : "text-ink-soft"}`}>
            Currency
          </label>
          <select id={`${id}-currency`} className={cls} value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className={`spec ${dark ? "text-ivory/55" : "text-ink-faint"}`}>
        {zone} {currency === "USD" && "USD prices are approximate at the AED peg of 3.6725; you are charged in AED."}
        {currency === "EUR" && "EUR prices are approximate at today’s ECB rate; you are charged in AED."}
      </p>
    </div>
  );
}
