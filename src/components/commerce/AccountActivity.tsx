"use client";

import { useSyncExternalStore } from "react";
import { useRecent, useWishlist } from "@/store";
import { ProductRail } from "./ProductRail";

const subscribe = (cb: () => void) => useWishlist.persist.onFinishHydration(cb);

/** Device-saved activity for the account page: wishlist count or recently viewed. */
export function AccountActivity({ kind }: { kind: "wishlist-count" | "recent" }) {
  const wish = useWishlist((s) => s.items.length);
  const recent = useRecent((s) => s.items);
  // True once the device-saved lists have loaded; false on the server.
  const mounted = useSyncExternalStore(subscribe, () => useWishlist.persist.hasHydrated(), () => false);

  if (kind === "wishlist-count") {
    return <p className="mt-2 text-ink-soft">{mounted ? (wish ? `${wish} saved ${wish === 1 ? "watch" : "watches"}` : "Nothing saved yet") : " "}</p>;
  }
  return mounted ? <ProductRail id="acc-recent" title="Recently viewed" items={recent.slice(0, 12)} tone="white" /> : null;
}
