import type { ImageLoaderProps } from "next/image";

/**
 * Shopify's CDN resizes on request and negotiates WebP/AVIF itself, so product
 * images skip Next's optimiser and ask the CDN for the exact width instead.
 */
export function shopifyLoader({ src, width }: ImageLoaderProps) {
  const url = new URL(src.startsWith("//") ? `https:${src}` : src);
  url.searchParams.delete("width");
  url.searchParams.set("width", String(width));
  return url.toString();
}
