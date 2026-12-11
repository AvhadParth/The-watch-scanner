import { STORE_ORIGIN } from "./site";

/**
 * Commerce integration layer.
 *
 * The store runs on Shopify. Without Storefront API credentials in this build,
 * the bag lives in the browser and checkout hands over to the store's existing
 * Shopify checkout through a cart permalink:
 *
 *   https://www.thewatchscanner.com/cart/{variantId}:{qty},{variantId}:{qty}?discount=CODE
 *
 * Shopify rebuilds the cart from that URL and opens its own secure checkout,
 * so payments, Tabby, taxes, shipping and order creation stay exactly where
 * they are today. Nothing is charged or recorded on this site.
 *
 * Once a Storefront API token exists, replace these helpers with cartCreate /
 * cartLinesAdd mutations and redirect to `cart.checkoutUrl`.
 */
export interface CheckoutLine {
  variantId: number;
  quantity: number;
}

export function checkoutUrl(lines: CheckoutLine[], discount?: string) {
  const path = lines.map((l) => `${l.variantId}:${l.quantity}`).join(",");
  const url = new URL(`/cart/${path}`, STORE_ORIGIN);
  if (discount?.trim()) url.searchParams.set("discount", discount.trim().toUpperCase());
  return url.toString();
}

export const accountUrl = `${STORE_ORIGIN}/account`;
export const ordersUrl = `${STORE_ORIGIN}/account`;
export const newsletterAction = `${STORE_ORIGIN}/contact#newsletter`;
