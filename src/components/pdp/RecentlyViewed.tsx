"use client";

import { useEffect, useState } from "react";
import type { ProductSummary } from "@/lib/types";
import { useRecent } from "@/store";
import { ProductRail } from "../commerce/ProductRail";

/** Records this watch as viewed and shows the others the visitor looked at recently. */
export function RecentlyViewed({ current }: { current: ProductSummary }) {
  const [others, setOthers] = useState<ProductSummary[]>([]);

  useEffect(() => {
    // Read the list before recording this visit, once the saved list has loaded.
    const run = () => {
      setOthers(useRecent.getState().items.filter((i) => i.handle !== current.handle).slice(0, 8));
      useRecent.getState().push(current);
    };
    if (useRecent.persist.hasHydrated()) run();
    else return useRecent.persist.onFinishHydration(run);
  }, [current]);

  return <ProductRail id="recent-title" title="Recently viewed" items={others} tone="white" />;
}
