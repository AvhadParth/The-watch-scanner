import type { MetadataRoute } from "next";
import { COLLECTIONS, allHandles, brands, getProduct } from "@/lib/catalog";
import { STORE_ORIGIN } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/brands", "/sell-your-watch", "/services", "/visit-us", "/journal"].map((p) => ({
    url: `${STORE_ORIGIN}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const collections = COLLECTIONS.map((c) => ({ url: `${STORE_ORIGIN}/collections/${c.handle}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 }));
  const brandPages = brands.filter((b) => b.count > 0).map((b) => ({ url: `${STORE_ORIGIN}/collections/${b.handle}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.6 }));
  const products = allHandles().map((h) => {
    const p = getProduct(h)!;
    return {
      url: `${STORE_ORIGIN}/products/${h}`,
      lastModified: new Date(p.publishedAt || p.createdAt),
      changeFrequency: "weekly" as const,
      priority: p.available ? 0.6 : 0.3,
      images: p.images.slice(0, 1).map((i) => i.src),
    };
  });
  return [...pages, ...collections, ...brandPages, ...products];
}
