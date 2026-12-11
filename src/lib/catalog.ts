import "server-only";
import catalogData from "@/data/catalog.json";
import taxonomy from "@/data/taxonomy.json";
import journalData from "@/data/journal.json";
import type { Brand, JournalEntry, Product, ProductSummary } from "./types";
import { displayTitle } from "./format";

const products = (catalogData as unknown as { products: Product[] }).products;
const byHandle = new Map(products.map((p) => [p.handle, p]));
export const brands = taxonomy.brands as Brand[];
export const syncedAt = (catalogData as unknown as { syncedAt: string }).syncedAt;
export const journal = journalData as JournalEntry[];

/* ------------------------------------------------------------------ */
/* Collections                                                          */
/* ------------------------------------------------------------------ */

export interface CollectionDef {
  handle: string;
  title: string;
  short: string;
  intro: string;
  match: (p: Product) => boolean;
  orderKey?: string;
}

export const COLLECTIONS: CollectionDef[] = [
  {
    handle: "shop-all",
    title: "All watches",
    short: "Every watch in the boutique",
    intro:
      "Every watch we have, pre-owned, unworn and new, each one authenticated in-house by our watchmakers before it is listed.",
    match: () => true,
  },
  {
    handle: "new-arrivals",
    title: "New arrivals",
    short: "Just in at the boutique",
    intro: "The latest pieces to reach the boutique, photographed and listed as soon as they pass inspection.",
    match: (p) => p.collections.includes("new-arrivals"),
    orderKey: "new-arrivals",
  },
  {
    handle: "unworn",
    title: "Unworn watches",
    short: "New and never worn",
    intro: "New and never worn, with stickers, box and papers as the manufacturer supplied them.",
    match: (p) => p.collections.includes("unworn"),
    orderKey: "unworn",
  },
  {
    handle: "worn",
    title: "Pre-owned watches",
    short: "Checked by our watchmakers",
    intro:
      "Worn watches in honest condition. Each listing states the reference, year, condition and what comes with it.",
    match: (p) => p.collections.includes("worn"),
    orderKey: "worn",
  },
  {
    handle: "special-deals",
    title: "One-time deals",
    short: "Selected watches at reduced prices",
    intro: "Selected watches at reduced prices. When a piece is gone, it is gone.",
    match: (p) => p.collections.includes("special-deals"),
    orderKey: "special-deals",
  },
  {
    handle: "collector-s-vault",
    title: "Collector’s Vault",
    short: "Rare and hard-to-find pieces",
    intro: "Rare and hard-to-find references, from independent watchmaking to the most sought-after sports models.",
    match: (p) => p.collections.includes("collector-s-vault"),
    orderKey: "collector-s-vault",
  },
  {
    handle: "men",
    title: "Men’s watches",
    short: "Watches for men",
    intro: "Sports, dress and complicated watches for men, from everyday steel to precious metals.",
    match: (p) => p.collections.includes("men"),
    orderKey: "men",
  },
  {
    handle: "women",
    title: "Women’s watches",
    short: "Watches for women",
    intro: "Watches for women, from the Lady-Datejust to the Cartier Panthère and Bvlgari Serpenti.",
    match: (p) => p.collections.includes("women"),
    orderKey: "women",
  },
];

export function getCollection(handle: string): CollectionDef | null {
  const h = handle === "pre-owned" ? "worn" : handle;
  const def = COLLECTIONS.find((c) => c.handle === h);
  if (def) return def;
  const brand = brands.find((b) => b.handle === h);
  if (!brand) return null;
  return {
    handle: brand.handle,
    title: brand.title,
    short: brand.officialRetailer ? "Official UAE retailer" : `${brand.count} watches`,
    intro: brand.officialRetailer
      ? `The Watch Scanner is the official UAE retailer for ${brand.title}. Every piece is new, with the brand's international warranty.`
      : `${brand.title} watches at The Watch Scanner, pre-owned and unworn, each authenticated in-house before it is listed.`,
    match: (p) => p.brandHandle === brand.handle,
  };
}

/* ------------------------------------------------------------------ */
/* Summaries                                                            */
/* ------------------------------------------------------------------ */

export function toSummary(p: Product): ProductSummary {
  return {
    handle: p.handle,
    title: displayTitle(p.title, p.brand),
    brand: p.brand,
    model: p.model,
    reference: p.reference,
    year: p.year,
    condition: p.condition,
    conditionNote: p.conditionNote,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    available: p.available,
    variantId: p.variantId,
    caseSize: p.caseSize,
    caseMaterial: p.caseMaterial,
    officialRetailer: p.officialRetailer,
    image: p.images[0] ?? null,
    image2: p.images[1] ?? null,
  };
}

export const getProduct = (handle: string) => byHandle.get(handle) ?? null;
export const getSummaries = (handles: string[]) =>
  handles.map((h) => byHandle.get(h)).filter((p): p is Product => Boolean(p)).map(toSummary);
export const allHandles = () => products.map((p) => p.handle);
export const availableHandles = () => products.filter((p) => p.available).map((p) => p.handle);
export const productCount = () => products.length;
export const availableCount = () => products.filter((p) => p.available).length;
export const lowestAvailablePrice = () =>
  Math.min(...products.filter((p) => p.available && p.price > 0).map((p) => p.price));

export function inCollection(handle: string, opts: { availableOnly?: boolean; limit?: number } = {}) {
  const def = getCollection(handle);
  if (!def) return [];
  let list = products.filter(def.match);
  if (opts.availableOnly) list = list.filter((p) => p.available && p.images.length);
  if (def.orderKey) list.sort((a, b) => (a.order[def.orderKey!] ?? 1e9) - (b.order[def.orderKey!] ?? 1e9));
  return opts.limit ? list.slice(0, opts.limit) : list;
}

/* ------------------------------------------------------------------ */
/* Filtering and facets                                                 */
/* ------------------------------------------------------------------ */

export const PRICE_BUCKETS = [
  { key: "0-25", label: "Under AED 25,000", min: 0, max: 25000 },
  { key: "25-50", label: "AED 25,000–50,000", min: 25000, max: 50000 },
  { key: "50-100", label: "AED 50,000–100,000", min: 50000, max: 100000 },
  { key: "100-250", label: "AED 100,000–250,000", min: 100000, max: 250000 },
  { key: "250+", label: "Over AED 250,000", min: 250000, max: Infinity },
];

export const SIZE_BUCKETS = [
  { key: "lt34", label: "Under 34 mm", min: 0, max: 34 },
  { key: "34-37", label: "34–37 mm", min: 34, max: 38 },
  { key: "38-40", label: "38–40 mm", min: 38, max: 41 },
  { key: "41-42", label: "41–42 mm", min: 41, max: 43 },
  { key: "43+", label: "43 mm and over", min: 43, max: Infinity },
];

export const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price, low to high" },
  { key: "price-desc", label: "Price, high to low" },
] as const;
export type SortKey = (typeof SORTS)[number]["key"];

export const FACET_KEYS = [
  "brand",
  "price",
  "condition",
  "gender",
  "material",
  "size",
  "movement",
  "strap",
  "availability",
] as const;
export type FacetKey = (typeof FACET_KEYS)[number];
export type Filters = Partial<Record<FacetKey, string[]>>;

const FACET_LABELS: Record<FacetKey, string> = {
  brand: "Brand",
  price: "Price",
  condition: "Condition",
  gender: "Gender",
  material: "Case material",
  size: "Case size",
  movement: "Movement",
  strap: "Strap or bracelet",
  availability: "Availability",
};

function facetValues(p: Product, key: FacetKey): string[] {
  switch (key) {
    case "brand":
      return [p.brandHandle];
    case "price": {
      const b = PRICE_BUCKETS.find((x) => p.price >= x.min && p.price < x.max);
      return b ? [b.key] : [];
    }
    case "condition":
      return [p.condition];
    case "gender":
      return p.gender ? [p.gender] : [];
    case "material":
      return p.caseMaterial ? [p.caseMaterial] : [];
    case "size": {
      if (p.caseSize == null) return [];
      const b = SIZE_BUCKETS.find((x) => p.caseSize! >= x.min && p.caseSize! < x.max);
      return b ? [b.key] : [];
    }
    case "movement":
      return p.movement && p.movement !== "Other" ? [p.movement] : [];
    case "strap":
      return p.strap ? [p.strap] : [];
    case "availability":
      return [p.available ? "in-stock" : "sold"];
  }
}

function valueLabel(key: FacetKey, value: string) {
  if (key === "brand") return brands.find((b) => b.handle === value)?.title ?? value;
  if (key === "price") return PRICE_BUCKETS.find((b) => b.key === value)?.label ?? value;
  if (key === "size") return SIZE_BUCKETS.find((b) => b.key === value)?.label ?? value;
  if (key === "availability") return value === "in-stock" ? "In stock" : "Sold";
  if (key === "condition" && value === "New") return "New (official retail)";
  return value;
}

const ORDERED_VALUES: Partial<Record<FacetKey, string[]>> = {
  price: PRICE_BUCKETS.map((b) => b.key),
  size: SIZE_BUCKETS.map((b) => b.key),
  condition: ["Unworn", "Pre-owned", "New"],
  availability: ["in-stock", "sold"],
  gender: ["Men", "Women"],
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

function matchesQuery(p: Product, q: string) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hay = `${p.fullTitle} ${p.brand} ${p.model ?? ""} ${p.reference ?? ""} ${p.tags.join(" ")} ${p.specs.dial ?? ""} ${p.caseMaterial ?? ""}`.toLowerCase();
  const hayNorm = norm(hay);
  return terms.every((t) => hay.includes(t) || (norm(t).length > 2 && hayNorm.includes(norm(t))));
}

function scoreQuery(p: Product, q: string) {
  const nq = norm(q);
  let s = 0;
  if (p.reference && norm(p.reference).startsWith(nq)) s += 50;
  if (norm(p.brand).startsWith(nq)) s += 20;
  if (p.model && norm(p.model).includes(nq)) s += 15;
  if (p.available) s += 10;
  return s;
}

export interface QueryInput {
  collection?: string;
  q?: string;
  filters: Filters;
  sort?: SortKey;
  page?: number;
  perPage?: number;
}

export interface FacetGroup {
  key: FacetKey;
  label: string;
  values: { value: string; label: string; count: number; selected: boolean }[];
}

export function queryProducts({ collection = "shop-all", q, filters, sort = "featured", page = 1, perPage = 24 }: QueryInput) {
  const def = getCollection(collection) ?? COLLECTIONS[0];
  let base = products.filter(def.match);
  if (q?.trim()) base = base.filter((p) => matchesQuery(p, q.trim()));

  const passes = (p: Product, except?: FacetKey) =>
    FACET_KEYS.every((key) => {
      if (key === except) return true;
      const sel = filters[key];
      if (!sel?.length) return true;
      const vals = facetValues(p, key);
      return vals.some((v) => sel.includes(v));
    });

  const filtered = base.filter((p) => passes(p));

  // Disjunctive facet counts: each group counts against every other active filter.
  const isBrandPage = brands.some((b) => b.handle === def.handle);
  const facets: FacetGroup[] = FACET_KEYS.filter((k) => !(k === "brand" && isBrandPage)).map((key) => {
    const counts = new Map<string, number>();
    for (const p of base) {
      if (!passes(p, key)) continue;
      for (const v of facetValues(p, key)) counts.set(v, (counts.get(v) ?? 0) + 1);
    }
    const selected = filters[key] ?? [];
    for (const s of selected) if (!counts.has(s)) counts.set(s, 0);
    const entries = [...counts.entries()];
    const order = ORDERED_VALUES[key];
    if (order) entries.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
    else if (key === "brand") entries.sort((a, b) => b[1] - a[1]);
    else entries.sort((a, b) => b[1] - a[1]);
    return {
      key,
      label: FACET_LABELS[key],
      values: entries.map(([value, count]) => ({ value, label: valueLabel(key, value), count, selected: selected.includes(value) })),
    };
  }).filter((g) => g.values.length > 1 || g.values.some((v) => v.selected));

  const sorted = [...filtered];
  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  else if (sort === "newest") sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  else if (q?.trim()) sorted.sort((a, b) => scoreQuery(b, q) - scoreQuery(a, q));
  else if (def.orderKey) sorted.sort((a, b) => (a.order[def.orderKey!] ?? 1e9) - (b.order[def.orderKey!] ?? 1e9));
  else sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  // In stock first, unless the shopper is browsing by price.
  if (!sort.startsWith("price")) sorted.sort((a, b) => Number(b.available) - Number(a.available));

  const shown = sorted.slice(0, page * perPage).map(toSummary);
  const active = FACET_KEYS.flatMap((key) => (filters[key] ?? []).map((value) => ({ key, value, label: valueLabel(key, value) })));

  return { def, total: filtered.length, items: shown, hasMore: shown.length < filtered.length, facets, active };
}

export function parseFilters(sp: Record<string, string | string[] | undefined>): Filters {
  const f: Filters = {};
  for (const key of FACET_KEYS) {
    const raw = sp[key];
    const list = (Array.isArray(raw) ? raw : raw ? [raw] : []).flatMap((v) => v.split(",")).filter(Boolean);
    if (list.length) f[key] = list;
  }
  return f;
}

/* ------------------------------------------------------------------ */
/* Search suggestions                                                   */
/* ------------------------------------------------------------------ */

export const POPULAR_MODELS = [
  { label: "Rolex Submariner", q: "Submariner" },
  { label: "Rolex Daytona", q: "Daytona" },
  { label: "Rolex GMT-Master II", q: "GMT-Master" },
  { label: "Rolex Datejust", q: "Datejust" },
  { label: "Rolex Day-Date", q: "Day-Date" },
  { label: "AP Royal Oak", q: "Royal Oak" },
  { label: "Patek Philippe Nautilus", q: "Nautilus" },
  { label: "Patek Philippe Aquanaut", q: "Aquanaut" },
  { label: "Cartier Santos", q: "Santos" },
];

export function suggest(q: string, limit = 8) {
  const query = q.trim();
  if (!query) return { brands: [], models: [], products: [], total: 0 };
  const nq = norm(query);
  const matchedBrands = brands.filter((b) => norm(b.title).includes(nq)).slice(0, 4);
  const models = POPULAR_MODELS.filter((m) => norm(m.label).includes(nq)).slice(0, 4);
  const hits = products.filter((p) => matchesQuery(p, query)).sort((a, b) => scoreQuery(b, query) - scoreQuery(a, query));
  return { brands: matchedBrands, models, products: hits.slice(0, limit).map(toSummary), total: hits.length };
}

/* ------------------------------------------------------------------ */
/* Related products                                                     */
/* ------------------------------------------------------------------ */

export function related(p: Product) {
  const pool = products.filter((x) => x.handle !== p.handle && x.available && x.images.length);
  const family = (x: Product) => (x.model ?? x.title).toLowerCase().split(/\s+/).slice(0, 2).join(" ");
  const fam = family(p);
  const similar = pool
    .filter((x) => x.brandHandle === p.brandHandle && family(x) === fam)
    .concat(pool.filter((x) => x.brandHandle !== p.brandHandle && Math.abs(x.price - p.price) / Math.max(p.price, 1) < 0.25 && x.caseMaterial === p.caseMaterial))
    .slice(0, 8);
  const seen = new Set(similar.map((x) => x.handle));
  const moreFromBrand = pool.filter((x) => x.brandHandle === p.brandHandle && !seen.has(x.handle)).slice(0, 8);
  moreFromBrand.forEach((x) => seen.add(x.handle));
  const recommended = pool
    .filter((x) => !seen.has(x.handle) && x.condition === p.condition)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, 8);
  return { similar: similar.map(toSummary), moreFromBrand: moreFromBrand.map(toSummary), recommended: recommended.map(toSummary) };
}
