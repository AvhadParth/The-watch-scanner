"use client";

import Image, { type ImageProps } from "next/image";
import { shopifyLoader } from "@/lib/shopify-image";

/** next/image wired to Shopify's CDN resizer. Usable from server and client components. */
export function ShopifyImage(props: Omit<ImageProps, "loader">) {
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image loader={shopifyLoader} {...props} />;
}
