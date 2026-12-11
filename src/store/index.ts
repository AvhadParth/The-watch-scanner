"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ProductSummary } from "@/lib/types";
import { FALLBACK_EUR_PER_USD, type Currency } from "@/lib/format";

export interface CartLine {
  variantId: number;
  handle: string;
  title: string;
  brand: string;
  reference: string | null;
  price: number;
  image: ProductSummary["image"];
  quantity: number;
}

const MAX_QTY = 5;

interface CartState {
  lines: CartLine[];
  discount: string;
  add: (p: ProductSummary, qty?: number) => void;
  remove: (variantId: number) => void;
  setQty: (variantId: number, qty: number) => void;
  setDiscount: (code: string) => void;
  clear: () => void;
}

const storage = createJSONStorage(() => localStorage);

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      discount: "",
      add: (p, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.variantId === p.variantId);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.variantId === p.variantId ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + qty) } : l
              ),
            };
          }
          return {
            lines: [
              ...s.lines,
              {
                variantId: p.variantId,
                handle: p.handle,
                title: p.title,
                brand: p.brand,
                reference: p.reference,
                price: p.price,
                image: p.image,
                quantity: qty,
              },
            ],
          };
        }),
      remove: (variantId) => set((s) => ({ lines: s.lines.filter((l) => l.variantId !== variantId) })),
      setQty: (variantId, qty) =>
        set((s) => ({
          lines: s.lines.map((l) => (l.variantId === variantId ? { ...l, quantity: Math.max(1, Math.min(MAX_QTY, qty)) } : l)),
        })),
      setDiscount: (discount) => set({ discount }),
      clear: () => set({ lines: [], discount: "" }),
    }),
    { name: "tws-bag", storage, skipHydration: true }
  )
);

interface WishlistState {
  items: ProductSummary[];
  toggle: (p: ProductSummary) => boolean;
  has: (handle: string) => boolean;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (p) => {
        const exists = get().items.some((i) => i.handle === p.handle);
        set({ items: exists ? get().items.filter((i) => i.handle !== p.handle) : [p, ...get().items] });
        return !exists;
      },
      has: (handle) => get().items.some((i) => i.handle === handle),
    }),
    { name: "tws-wishlist", storage, skipHydration: true }
  )
);

interface RecentState {
  items: ProductSummary[];
  push: (p: ProductSummary) => void;
}

export const useRecent = create<RecentState>()(
  persist(
    (set, get) => ({
      items: [],
      push: (p) => set({ items: [p, ...get().items.filter((i) => i.handle !== p.handle)].slice(0, 12) }),
    }),
    { name: "tws-recent", storage, skipHydration: true }
  )
);

interface PrefsState {
  currency: Currency;
  country: string;
  /** Daily ECB rate; prices themselves are always AED. */
  eurPerUsd: number;
  setCurrency: (c: Currency) => void;
  setEurPerUsd: (r: number) => void;
  setCountry: (c: string) => void;
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      currency: "AED",
      country: "United Arab Emirates",
      eurPerUsd: FALLBACK_EUR_PER_USD,
      setCurrency: (currency) => set({ currency }),
      setEurPerUsd: (eurPerUsd) => set({ eurPerUsd }),
      setCountry: (country) => set({ country }),
    }),
    { name: "tws-prefs", storage, skipHydration: true, partialize: (s) => ({ currency: s.currency, country: s.country }) }
  )
);

export interface ToastAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  quickView: ProductSummary | null;
  toast: { id: number; message: string; action?: ToastAction } | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (p: ProductSummary) => void;
  closeQuickView: () => void;
  notify: (message: string, action?: ToastAction) => void;
  dismissToast: () => void;
}

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  quickView: null,
  toast: null,
  openCart: () => set({ cartOpen: true, searchOpen: false, quickView: null }),
  closeCart: () => set({ cartOpen: false }),
  openSearch: () => set({ searchOpen: true, cartOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  openQuickView: (p) => set({ quickView: p }),
  closeQuickView: () => set({ quickView: null }),
  notify: (message, action) => set({ toast: { id: Date.now(), message, action } }),
  dismissToast: () => set({ toast: null }),
}));

/** Rehydrate persisted stores after mount, so server and first client render match. */
export function rehydrateStores() {
  useCart.persist.rehydrate();
  useWishlist.persist.rehydrate();
  useRecent.persist.rehydrate();
  usePrefs.persist.rehydrate();
}
