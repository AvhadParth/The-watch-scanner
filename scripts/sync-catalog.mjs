#!/usr/bin/env node
/**
 * Catalogue sync — pulls the live Shopify storefront's public JSON
 * (products.json, collections.json, per-collection membership and the
 * journal feed) and normalises it into src/data/*.json, which the site
 * renders from. Nothing is invented: prices, availability, references,
 * specs and images come straight from the store.
 *
 *   npm run sync:catalog
 *
 * When Storefront API credentials are available, swap this for live
 * queries in src/lib/commerce/shopify.ts — the normalised shape is the same.
 */
import { writeFile, mkdir } from "node:fs/promises";

const BASE = "https://www.thewatchscanner.com";
const UA = "Mozilla/5.0 (compatible; TWS-catalog-sync/1.0)";
const KEY_COLLECTIONS = [
  "new-arrivals",
  "unworn",
  "worn",
  "special-deals",
  "collector-s-vault",
  "men",
  "women",
];
const OFFICIAL_RETAILER = ["Awake", "Venezianico", "Valusis", "Valuchi"];

async function getJSON(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}
async function getText(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function paged(path) {
  const out = [];
  for (let page = 1; page < 20; page++) {
    const { products } = await getJSON(`${BASE}${path}?limit=250&page=${page}`);
    out.push(...products);
    if (products.length < 250) break;
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;| /g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, "’")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

const KEY_FIX = {
  kbrand: "Brand",
  kkbrand: "Brand",
  "6brand": "Brand",
  "03q brand": "Brand",
  inclusios: "Inclusions",
  magnifiying: "Magnifying",
  year: "Model Year",
};

function parseSpecs(html) {
  const specs = {};
  const rows = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || [];
  for (const row of rows) {
    const cells = row.match(/<td[^>]*>[\s\S]*?<\/td>/g) || [];
    if (cells.length < 2) continue;
    let k = decode(cells[0]).replace(/:$/, "").trim();
    const v = decode(cells[1]);
    if (!k || !v) continue;
    k = KEY_FIX[k.toLowerCase()] || k;
    if (!specs[k]) specs[k] = v;
  }
  return specs;
}

const tidy = (v) =>
  v
    ?.replace(/Comlimentary|Complementary/i, "Complimentary")
    .replace(/\s*Movement$/i, "")
    .trim();

function caseMaterial(m = "") {
  const s = m.toLowerCase();
  if (s.includes("platinum")) return "Platinum";
  if ((s.includes("steel") || s.includes("oyster") || s.includes("rolesor")) && s.includes("gold"))
    return "Steel & gold";
  if (s.includes("titan")) return "Titanium";
  if (s.includes("ceramic")) return "Ceramic";
  if (s.includes("carbon")) return "Carbon";
  if (s.includes("bronz")) return "Bronze";
  if (s.includes("tungst")) return "Tungsten";
  if (/rose|everose|pink|sedna|king gold|red gold/.test(s)) return "Rose gold";
  if (s.includes("white gold")) return "White gold";
  if (s.includes("gold")) return "Yellow gold";
  if (/steel|oyster/.test(s)) return "Steel";
  return m ? "Other" : null;
}
function movement(m = "") {
  const s = m.toLowerCase();
  if (/quartz/.test(s)) return "Quartz";
  if (/manual|hand/.test(s)) return "Manual winding";
  if (/auto|self/.test(s)) return "Automatic";
  return m ? "Other" : null;
}
function strap(b = "") {
  const s = b.toLowerCase();
  if (!s) return null;
  if (/rubber|oysterflex|silicone/.test(s)) return "Rubber";
  if (/leather|alligator|croc|calf|ostrich|lizard|python/.test(s)) return "Leather";
  if (/fabric|textile|nato|canvas|velcro|nylon|denim/.test(s)) return "Fabric";
  return "Metal bracelet";
}
function condition(specCond = "", productType = "") {
  const s = (specCond || productType).toLowerCase();
  if (/unworn/.test(s)) return "Unworn";
  if (/brand new|^new/.test(s)) return "New";
  if (/worn|used|like new|lightly|good|excellent|very good/.test(s)) return "Pre-owned";
  if (/unworn/i.test(productType)) return "Unworn";
  if (/new/i.test(productType)) return "New";
  return "Pre-owned";
}
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

console.log("Fetching products…");
const raw = await paged("/products.json");
console.log(`  ${raw.length} products`);

console.log("Fetching collections…");
const { collections: rawCollections } = await getJSON(`${BASE}/collections.json?limit=250`);

const membership = {};
const order = {};
for (const handle of KEY_COLLECTIONS) {
  const items = await paged(`/collections/${handle}/products.json`);
  items.forEach((p, i) => {
    (membership[p.handle] ||= []).push(handle);
    (order[handle] ||= {})[p.handle] = i;
  });
  console.log(`  ${handle}: ${items.length}`);
}

// vendor → brand collection handle, using the store's own brand collections
const brandCollections = rawCollections.filter(
  (c) => !["shop-all", "accessories", "white-friday", ...KEY_COLLECTIONS].includes(c.handle)
);
const vendorKey = (s) => slug(s).replace(/-+/g, "");
const brandByKey = Object.fromEntries(brandCollections.map((c) => [vendorKey(c.title), c]));
const VENDOR_ALIAS = {
  iwcschaffhausen: "iwcschaffhausen",
  montblanc: "montblanc",
  eagleeyexthewatchscanner: "eagleeye",
};

const products = raw
  .filter((p) => !p.tags.includes("draft") && p.variants?.length)
  .map((p) => {
    const specs = parseSpecs(p.body_html || "");
    const v = p.variants[0];
    const brand = specs.Brand || p.vendor;
    const vk = VENDOR_ALIAS[vendorKey(p.vendor)] || vendorKey(p.vendor);
    const bc = brandByKey[vk];
    const size = parseFloat((specs.Size || "").replace(",", "."));
    const cond = condition(specs.Condition, p.product_type);
    const year = specs["Model Year"] && /^\d{4}$/.test(specs["Model Year"]) ? Number(specs["Model Year"]) : null;
    const reference = specs["Model Reference"] || v.sku || null;
    const cols = membership[p.handle] || [];
    return {
      id: p.id,
      handle: p.handle,
      title: p.title.replace(/\s*\([^)]*\)\s*$/, "").trim() || p.title,
      fullTitle: p.title,
      brand: bc ? bc.title : p.vendor,
      brandHandle: bc ? bc.handle : slug(p.vendor),
      model: specs["Model Name"] || p.options?.find((o) => o.name === "Model")?.values?.[0] || null,
      reference,
      year,
      condition: cond,
      conditionNote: specs.Condition && !/^(unworn|brand new|new)$/i.test(specs.Condition) ? specs.Condition : null,
      price: Math.round(Number(v.price)),
      compareAtPrice: v.compare_at_price ? Math.round(Number(v.compare_at_price)) : null,
      available: Boolean(v.available),
      variantId: v.id,
      variants: p.variants.map((x) => ({ id: x.id, title: x.title, price: Math.round(Number(x.price)), available: x.available })),
      images: (p.images || []).map((i) => ({ src: i.src, width: i.width, height: i.height })),
      caseMaterial: caseMaterial(specs.Material),
      caseSize: Number.isFinite(size) ? size : null,
      movement: movement(specs.Movement),
      strap: strap(specs.Bracelet),
      gender: cols.includes("women") ? "Women" : cols.includes("men") ? "Men" : null,
      officialRetailer: OFFICIAL_RETAILER.includes(bc?.title || brand),
      collections: cols,
      order: Object.fromEntries(Object.entries(order).filter(([, m]) => p.handle in m).map(([h, m]) => [h, m[p.handle]])),
      tags: p.tags.filter((t) => t !== "SHOP ALL"),
      specs: {
        brand: bc ? bc.title : brand,
        model: specs["Model Name"] || null,
        reference,
        year: specs["Model Year"] || null,
        condition: specs.Condition || null,
        caseSize: specs.Size || null,
        caseMaterial: specs.Material || null,
        dial: specs.Dial || null,
        movement: tidy(specs.Movement) || null,
        bracelet: specs.Bracelet || null,
        waterResistance: specs["Water Resistance"] || null,
        functions: specs.Functions || null,
        caseThickness: specs["Case Thickness"] || null,
        inclusions: specs.Inclusions || null,
        warranty: specs.Warranty || null,
        certificate: tidy(specs["Certificate of Authenticity"]) || null,
        delivery: specs.Delivery || null,
        serviceHistory: specs["Service History"] || null,
      },
      publishedAt: p.published_at,
      createdAt: p.created_at,
    };
  });

const counts = (h) => products.filter((p) => p.collections.includes(h)).length;
const collections = [
  { handle: "shop-all", title: "All watches", count: products.length },
  ...KEY_COLLECTIONS.map((h) => ({
    handle: h,
    title: rawCollections.find((c) => c.handle === h)?.title ?? h,
    count: counts(h),
  })),
];
const brandMap = new Map();
for (const p of products) {
  const b = brandMap.get(p.brandHandle) || {
    handle: p.brandHandle,
    title: p.brand,
    count: 0,
    available: 0,
    officialRetailer: OFFICIAL_RETAILER.includes(p.brand),
    storeCollection: brandCollections.some((c) => c.handle === p.brandHandle),
  };
  b.count++;
  if (p.available) b.available++;
  brandMap.set(p.brandHandle, b);
}
const brands = [...brandMap.values()]
  .sort((a, b) => a.title.localeCompare(b.title));

console.log("Fetching journal…");
const atom = await getText(`${BASE}/blogs/news.atom`);
const entries = [...atom.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
  const e = m[1];
  const pick = (re) => (e.match(re) || [])[1];
  const content = pick(/<content[^>]*>([\s\S]*?)<\/content>/) || "";
  const unesc = content.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const img = (unesc.match(/<img[^>]+src="([^"]+)"/) || [])[1];
  const summary = decode(pick(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.replace(/&lt;/g, "<").replace(/&gt;/g, ">") || decode(unesc).slice(0, 240));
  return {
    title: decode(pick(/<title[^>]*>([\s\S]*?)<\/title>/) || ""),
    url: pick(/<link[^>]+href="([^"]+)"/),
    published: pick(/<published>([^<]+)<\/published>/),
    image: img ? (img.startsWith("//") ? "https:" + img : img) : null,
    summary: summary.slice(0, 260),
    tags: [...e.matchAll(/<category[^>]+term="([^"]+)"/g)].map((x) => x[1]),
  };
});

// Prefer each recent article's featured (Open Graph) image over the first inline image.
for (const entry of entries.slice(0, 10)) {
  try {
    const html = await getText(entry.url);
    const og = (html.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
    if (og) entry.image = og.startsWith("//") ? "https:" + og : og.replace(/^http:/, "https:");
  } catch {
    /* keep the inline image */
  }
}

await mkdir("src/data", { recursive: true });
await writeFile("src/data/catalog.json", JSON.stringify({ syncedAt: new Date().toISOString(), products }));
await writeFile("src/data/taxonomy.json", JSON.stringify({ collections, brands }, null, 1));
await writeFile("src/data/journal.json", JSON.stringify(entries, null, 1));
console.log(`\n✓ ${products.length} products, ${brands.length} brands, ${entries.length} journal entries → src/data/`);
