import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionView } from "@/components/plp/CollectionView";
import { getCollection, parseFilters, SORTS, type SortKey } from "@/lib/catalog";

type Props = {
  params: Promise<{ handle: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const def = getCollection(handle);
  if (!def) return {};
  return {
    title: `${def.title} in Dubai`,
    description: def.intro,
    alternates: { canonical: `/collections/${def.handle}` },
    openGraph: { title: `${def.title} | The Watch Scanner`, description: def.intro },
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { handle } = await params;
  const sp = await searchParams;
  const def = getCollection(handle);
  if (!def) notFound();
  const sortRaw = typeof sp.sort === "string" ? sp.sort : "featured";
  const sort = (SORTS.some((s) => s.key === sortRaw) ? sortRaw : "featured") as SortKey;
  const page = Math.max(1, Math.min(50, Number(sp.page) || 1));
  const isBrand = !["shop-all", "new-arrivals", "unworn", "worn", "special-deals", "collector-s-vault", "men", "women"].includes(def.handle);
  const crumbs = [
    { label: "Home", href: "/" },
    isBrand ? { label: "Brands", href: "/brands" } : { label: "Watches", href: "/collections/shop-all" },
    { label: def.title },
  ];
  return <CollectionView collection={def.handle} filters={parseFilters(sp)} sort={sort} page={page} searchParams={sp} crumbs={crumbs} />;
}
