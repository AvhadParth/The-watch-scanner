import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { availableHandles, getCollection, getProduct, related, toSummary } from "@/lib/catalog";
import { STORE_ORIGIN, site } from "@/lib/site";
import { summary as describe } from "@/lib/product-facts";
import { Breadcrumbs, breadcrumbLd, type Crumb } from "@/components/ui/Breadcrumbs";
import { Gallery } from "@/components/pdp/Gallery";
import { PurchasePanel } from "@/components/pdp/PurchasePanel";
import { SpecSheet } from "@/components/pdp/SpecSheet";
import { RecentlyViewed } from "@/components/pdp/RecentlyViewed";
import { StickyBar } from "@/components/pdp/StickyBar";
import { ProductRail } from "@/components/commerce/ProductRail";

type Props = { params: Promise<{ handle: string }> };

/** Pre-render the watches on sale; sold and older listings render on first request. */
export function generateStaticParams() {
  return availableHandles().map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const p = getProduct(handle);
  if (!p) return { title: "Watch not found" };
  const s = toSummary(p);
  const ref = p.specs.reference ?? p.reference;
  const title = `${p.brand} ${s.title}${ref ? ` ${ref}` : ""}`;
  const description = `${describe(p)} ${p.price ? `AED ${p.price.toLocaleString("en-AE")}.` : "Price on request."} Authenticated in Dubai, insured delivery.`;
  return {
    title,
    description: description.slice(0, 300),
    alternates: { canonical: `/products/${p.handle}` },
    openGraph: {
      title: `${title} | The Watch Scanner`,
      description,
      images: p.images[0] ? [{ url: `${p.images[0].src}&width=1200`, width: 1200, height: Math.round((1200 * p.images[0].height) / p.images[0].width) }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const p = getProduct(handle);
  if (!p) notFound();
  const s = toSummary(p);
  const { similar, moreFromBrand, recommended } = related(p);
  const brandColl = getCollection(p.brandHandle);
  const ref = p.specs.reference ?? p.reference;
  const alt = `${p.brand} ${s.title}${ref ? `, reference ${ref}` : ""}`;

  const crumbs: Crumb[] = [
    { label: "Home", href: "/" },
    brandColl ? { label: p.brand, href: `/collections/${p.brandHandle}` } : { label: "Watches", href: "/collections/shop-all" },
    { label: s.title },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.brand} ${s.title}`,
    description: describe(p),
    sku: ref ?? undefined,
    mpn: ref ?? undefined,
    brand: { "@type": "Brand", name: p.brand },
    image: p.images.slice(0, 4).map((i) => i.src),
    itemCondition: p.condition === "Pre-owned" ? "https://schema.org/UsedCondition" : "https://schema.org/NewCondition",
    ...(p.price
      ? {
          offers: {
            "@type": "Offer",
            url: `${STORE_ORIGIN}/products/${p.handle}`,
            priceCurrency: "AED",
            price: p.price,
            availability: p.available ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
            seller: { "@type": "Organization", name: site.name },
          },
        }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, breadcrumbLd(crumbs, STORE_ORIGIN)]) }} />

      <div className="shell pt-[calc(var(--header-h)+1.5rem)]">
        <Breadcrumbs crumbs={crumbs} />
        <div className="grid-12 mt-6 gap-y-10 pb-20 lg:mt-8 lg:pb-28">
          <div className="col-span-12 lg:col-span-7 xl:col-span-8">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <Gallery images={p.images} alt={alt} />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9 xl:pl-4">
            <PurchasePanel product={p} summary={s} />
          </div>
        </div>
      </div>

      <SpecSheet product={p} />

      <ProductRail id="similar-title" title="Similar watches" items={similar} />
      <ProductRail
        id="brand-title"
        title={`More from ${p.brand}`}
        items={moreFromBrand}
        viewAll={brandColl ? { label: `All ${p.brand} watches`, href: `/collections/${p.brandHandle}` } : undefined}
        tone="mist"
      />
      <ProductRail id="recommended-title" title="You may also consider" items={recommended} />
      <RecentlyViewed current={s} />

      <StickyBar product={s} />
    </>
  );
}
