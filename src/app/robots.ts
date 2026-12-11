import type { MetadataRoute } from "next";
import { STORE_ORIGIN } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/search", "/wishlist", "/account"] }],
    sitemap: `${STORE_ORIGIN}/sitemap.xml`,
  };
}
