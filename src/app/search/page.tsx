import type { Metadata } from "next";
import { CollectionView } from "@/components/plp/CollectionView";
import { parseFilters, SORTS, type SortKey } from "@/lib/catalog";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  return { title: q ? `“${q}”: search results` : "Search watches", robots: { index: false, follow: true } };
}

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 80) : "";
  const sortRaw = typeof sp.sort === "string" ? sp.sort : "featured";
  const sort = (SORTS.some((s) => s.key === sortRaw) ? sortRaw : "featured") as SortKey;
  const page = Math.max(1, Math.min(50, Number(sp.page) || 1));
  return (
    <CollectionView
      collection="shop-all"
      q={q}
      filters={parseFilters(sp)}
      sort={sort}
      page={page}
      searchParams={sp}
      heading={q ? `“${q}”` : "Search"}
      intro={q ? "Watches matching your search, by brand, model or reference number." : "Search by brand, model or reference number from the bar at the top of the page."}
      crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
    />
  );
}
