"use client";

import { useEffect } from "react";
import { rehydrateStores, usePrefs, useUI } from "@/store";

/** Rehydrates saved bag, wishlist and preferences, loads the EUR rate, and wires global shortcuts. */
export function Providers({ children }: { children: React.ReactNode }) {
  const openSearch = useUI((s) => s.openSearch);
  useEffect(() => {
    rehydrateStores();
    // Today's EUR rate for display prices (cached on the server for 12 hours).
    fetch("/api/rates")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { eurPerUsd?: number } | null) => d?.eurPerUsd && usePrefs.getState().setEurPerUsd(d.eurPerUsd))
      .catch(() => {});
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);
  return <>{children}</>;
}
