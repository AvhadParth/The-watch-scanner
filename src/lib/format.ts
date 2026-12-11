export type Currency = "AED" | "USD" | "EUR";
export const CURRENCIES: { code: Currency; label: string }[] = [
  { code: "AED", label: "UAE dirham" },
  { code: "USD", label: "US dollar" },
  { code: "EUR", label: "Euro" },
];

/** The dirham is pegged to the US dollar at 3.6725. Checkout always charges AED. */
export const AED_PER_USD = 3.6725;
/** Used until the daily ECB rate arrives from /api/rates. */
export const FALLBACK_EUR_PER_USD = 0.92;

/** Prices are held in AED; other currencies are display conversions only. */
export function formatPrice(aed: number, currency: Currency = "AED", eurPerUsd = FALLBACK_EUR_PER_USD) {
  if (currency === "USD") return `US$ ${Math.round(aed / AED_PER_USD).toLocaleString("en-US")}`;
  if (currency === "EUR") return `€ ${Math.round((aed / AED_PER_USD) * eurPerUsd).toLocaleString("en-US")}`;
  return `AED ${aed.toLocaleString("en-US")}`;
}

export function tabbyInstalment(aed: number) {
  return Math.ceil(aed / 4);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function conditionLabel(p: { condition: "Unworn" | "Pre-owned" | "New"; conditionNote: string | null }) {
  if (p.condition === "Pre-owned")
    return p.conditionNote && !/^worn$/i.test(p.conditionNote) ? `Pre-owned, ${p.conditionNote.toLowerCase()}` : "Pre-owned";
  if (p.condition === "New") return "New";
  return "Unworn";
}

const BRAND_ALIASES: Record<string, string[]> = {
  Bvlgari: ["Bulgari"],
  "IWC Schaffhausen": ["IWC"],
  "Audemars Piguet": ["AP"],
  "Patek Philippe": ["Patek"],
  Montblanc: ["Mont Blanc"],
  "Eagle Eye": ["Eagle Eye X The Watch Scanner"],
};

/** Card title without the brand prefix (the brand is shown above it); all-caps titles set in title case. */
export function displayTitle(title: string, brand: string) {
  let t = title.trim();
  const names = [brand, ...(BRAND_ALIASES[brand] ?? [])].sort((a, b) => b.length - a.length);
  for (const n of names) {
    if (t.toLowerCase().startsWith(n.toLowerCase() + " ")) {
      t = t.slice(n.length).replace(/^[\s\-–:]+/, "");
      break;
    }
  }
  const shouting = (t.match(/\b[A-ZÀ-Ý]{4,}\b/g) ?? []).length >= 2 && t === t.toUpperCase();
  if (shouting) {
    t = t.toLowerCase().replace(/(^|[\s\-(«])([a-zà-ÿ])/g, (_, a, b) => a + b.toUpperCase());
  }
  return t || title;
}
