"use client";

import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus, ShieldCheck, X, Lock } from "lucide-react";
import { useCart, useUI } from "@/store";
import { useDialog, backdropClose } from "../ui/useDialog";
import { checkoutUrl } from "@/lib/commerce";
import { site, whatsappLink } from "@/lib/site";
import { Price } from "./Price";
import { WhatsAppIcon } from "../ui/icons";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const close = useUI((s) => s.closeCart);
  const onClose = useCallback(() => close(), [close]);
  const ref = useDialog<HTMLDialogElement>(open, onClose);
  const { lines, remove, setQty, discount, setDiscount } = useCart();
  const [code, setCode] = useState(discount);
  const [redirecting, setRedirecting] = useState(false);
  const reduce = useReducedMotion();

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const count = lines.reduce((n, l) => n + l.quantity, 0);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="cart-title"
      onClick={backdropClose}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-stone px-6 py-5">
          <h1 id="cart-title" className="heading text-2xl">
            Your bag <span className="spec align-middle text-ink-soft">({count})</span>
          </h1>
          <button type="button" className="icon-btn" onClick={close} aria-label="Close bag">
            <X className="size-5" strokeWidth={1.4} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-6">
            <p className="heading text-3xl">Your bag is empty.</p>
            <p className="measure text-ink-soft">
              Every piece is authenticated in-house and delivered insured. Start with what&rsquo;s just arrived.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections/new-arrivals" className="btn btn-primary" onClick={close}>
                See new arrivals
              </Link>
              <Link href="/collections/shop-all" className="btn btn-outline" onClick={close}>
                Shop all watches
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-stone overflow-y-auto px-6" aria-label="Items in your bag">
              <AnimatePresence initial={false}>
                {lines.map((l) => (
                  <motion.li
                    key={l.variantId}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: 40, transition: { duration: 0.25 } }}
                    transition={{ type: "spring", stiffness: 380, damping: 36 }}
                    className="flex gap-4 py-5"
                  >
                    <Link href={`/products/${l.handle}`} onClick={close} className="relative block aspect-[4/5] w-24 flex-none overflow-hidden rounded bg-sand">
                      {l.image && (
                        <ShopifyImage src={l.image.src} alt="" fill sizes="96px" className="watch-fit object-contain p-2" />
                      )}
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="spec text-ink-soft">{l.brand}</p>
                      <Link href={`/products/${l.handle}`} onClick={close} className="font-medium leading-snug hover:underline">
                        {l.title}
                      </Link>
                      {l.reference && <p className="spec text-ink-faint">Ref. {l.reference}</p>}
                      <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                        <div className="flex items-center rounded-full border border-stone" role="group" aria-label={`Quantity for ${l.title}`}>
                          <button
                            type="button"
                            className="grid size-8 place-items-center disabled:opacity-30"
                            onClick={() => setQty(l.variantId, l.quantity - 1)}
                            disabled={l.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <output className="tnum w-6 text-center text-sm" aria-live="polite">
                            {l.quantity}
                          </output>
                          <button
                            type="button"
                            className="grid size-8 place-items-center disabled:opacity-30"
                            onClick={() => setQty(l.variantId, l.quantity + 1)}
                            disabled={l.quantity >= 5}
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            <Price aed={l.price * l.quantity} />
                          </p>
                          <button type="button" onClick={() => remove(l.variantId)} className="spec text-ink-soft underline underline-offset-2 hover:text-ink">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <footer className="border-t border-stone bg-sand/60 px-6 pb-6 pt-5">
              <form
                className="mb-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDiscount(code);
                }}
              >
                <label htmlFor="discount" className="sr-only">
                  Discount code
                </label>
                <input
                  id="discount"
                  className="field min-h-11 flex-1 py-2 text-sm uppercase placeholder:normal-case"
                  placeholder="Discount code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoComplete="off"
                />
                <button className="btn btn-outline btn-sm min-h-11" type="submit">
                  Apply
                </button>
              </form>
              {discount && (
                <p className="spec -mt-2 mb-4 text-ink-soft" role="status">
                  Code {discount.toUpperCase()} will be checked and applied at checkout.
                </p>
              )}
              <dl className="flex items-baseline justify-between">
                <dt className="text-ink-soft">Subtotal</dt>
                <dd className="text-xl font-semibold">
                  <Price aed={subtotal} />
                </dd>
              </dl>
              <p className="spec mt-1 text-ink-faint">Insured delivery and any duties are confirmed at checkout. Charged in AED.</p>
              <a
                href={checkoutUrl(lines, discount)}
                className="btn btn-primary mt-5 w-full"
                onClick={() => setRedirecting(true)}
                aria-describedby="checkout-note"
              >
                <Lock className="size-4" strokeWidth={1.6} aria-hidden="true" />
                {redirecting ? "Opening secure checkout…" : "Checkout"}
              </a>
              <p id="checkout-note" className="spec mt-3 flex items-center gap-2 text-ink-soft">
                <ShieldCheck className="size-3.5 flex-none" aria-hidden="true" />
                You&rsquo;ll pay on our secure Shopify checkout. Visa, Mastercard, American Express, or Tabby where eligible.
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <button type="button" onClick={close} className="spec link-line">
                  Continue shopping
                </button>
                <a
                  href={whatsappLink(`Hello, I have a question about: ${lines.map((l) => `${l.brand} ${l.title}${l.reference ? ` (${l.reference})` : ""}`).join(", ")}`)}
                  target="_blank"
                  rel="noopener"
                  className="spec inline-flex items-center gap-1.5 link-line"
                >
                  <WhatsAppIcon className="size-3.5" /> Ask an advisor
                </a>
              </div>
              <p className="sr-only">Call {site.phone}</p>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
