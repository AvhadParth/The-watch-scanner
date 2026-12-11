"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createContext, useCallback, useContext, useOptimistic, useTransition } from "react";

interface Ctx {
  pending: boolean;
  params: URLSearchParams;
  /** Reflects a click at once, before the new results arrive. */
  isSelected: (key: string, value: string) => boolean;
  toggle: (key: string, value: string) => void;
  set: (key: string, value: string | null) => void;
  clear: () => void;
}

const FilterCtx = createContext<Ctx | null>(null);

/** URL-driven filter state: every change is a shareable, crawlable URL. */
export function FilterProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const [pending, start] = useTransition();
  // The query string the shopper asked for, shown immediately while the server renders it.
  const [optimistic, setOptimistic] = useOptimistic(search.toString());

  const go = useCallback(
    (next: URLSearchParams) => {
      next.delete("page");
      const qs = next.toString();
      start(() => {
        setOptimistic(qs);
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [pathname, router, setOptimistic]
  );

  const isSelected = useCallback(
    (key: string, value: string) => (new URLSearchParams(optimistic).get(key) ?? "").split(",").includes(value),
    [optimistic]
  );

  const toggle = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(optimistic);
      const current = (next.get(key) ?? "").split(",").filter(Boolean);
      const updated = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      if (updated.length) next.set(key, updated.join(","));
      else next.delete(key);
      go(next);
    },
    [optimistic, go]
  );

  const set = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(search.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      go(next);
    },
    [search, go]
  );

  const clear = useCallback(() => {
    const next = new URLSearchParams();
    const q = search.get("q");
    if (q) next.set("q", q);
    go(next);
  }, [search, go]);

  return <FilterCtx.Provider value={{ pending, params: new URLSearchParams(optimistic), isSelected, toggle, set, clear }}>{children}</FilterCtx.Provider>;
}

export function useFilters() {
  const ctx = useContext(FilterCtx);
  if (!ctx) throw new Error("useFilters must be used inside FilterProvider");
  return ctx;
}

export function PendingGrid({ children }: { children: React.ReactNode }) {
  const { pending } = useFilters();
  return (
    <div aria-busy={pending} className={`transition-opacity duration-300 ${pending ? "opacity-40" : ""}`}>
      {children}
    </div>
  );
}
