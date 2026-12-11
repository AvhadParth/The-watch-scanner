import type { Metadata } from "next";
import { Hero, type HeroPiece } from "@/components/home/Hero";
import { ProofStrip } from "@/components/home/ProofStrip";
import { CollectorsEdit, type EditItem } from "@/components/home/CollectorsEdit";
import { CollectionsIndex, type CollectionTile } from "@/components/home/CollectionsIndex";
import { BrandIndex, type BrandTile } from "@/components/home/BrandIndex";
import { Vault, type VaultPiece } from "@/components/home/Vault";
import { Difference } from "@/components/home/Difference";
import { SellTrade } from "@/components/home/SellTrade";
import { Boutique } from "@/components/home/Boutique";
import { Testimonials } from "@/components/home/Testimonials";
import { Journal } from "@/components/home/Journal";
import { Faq, FAQ } from "@/components/home/Faq";
import { conditionLabel, displayTitle } from "@/lib/format";
import {
  COLLECTIONS,
  availableCount,
  brands,
  getProduct,
  inCollection,
  journal,
  lowestAvailablePrice,
  toSummary,
} from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { site, BRANDS_WE_BUY } from "@/lib/site";
import { pickVaried } from "@/lib/journal";

import apRoyalOak from "../../public/images/products/ap-15510or.webp";
import patek5712 from "../../public/images/products/patek-5712-1r.webp";
import rolexGmt from "../../public/images/products/rolex-126710blro.webp";
import rm3001 from "../../public/images/products/rm-30-01.webp";
import rm1702 from "../../public/images/products/rm-17-02.webp";
import bpRoyalOak from "../../public/images/products/blueprint/ap-15510or.webp";
import bp5712 from "../../public/images/products/blueprint/patek-5712-1r.webp";
import bpGmt from "../../public/images/products/blueprint/rolex-126710blro.webp";
import bpRm3001 from "../../public/images/products/blueprint/rm-30-01.webp";
import patek5990 from "../../public/images/products/patek-5990-1r.webp";
import apJohnMayer from "../../public/images/products/ap-26574bc.webp";
import rolexPlatinum from "../../public/images/products/rolex-126506.webp";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const must = (handle: string): Product => {
  const p = getProduct(handle);
  if (!p) throw new Error(`Featured product missing from catalogue: ${handle}. Run npm run sync:catalog and update src/app/page.tsx.`);
  return p;
};

function heroPiece(handle: string, short: string, image: HeroPiece["image"], blueprint: HeroPiece["blueprint"]): HeroPiece {
  const p = must(handle);
  return {
    handle,
    brand: p.brand,
    name: displayTitle(p.title, p.brand),
    short,
    reference: p.reference ?? "",
    caseLine: [p.caseSize ? `${p.caseSize} mm` : null, p.caseMaterial?.toLowerCase()].filter(Boolean).join(", "),
    conditionLine: [conditionLabel(p), p.year].filter(Boolean).join(", "),
    price: p.price,
    image,
    blueprint,
  };
}

function editItem(handle: string): EditItem {
  const p = must(handle);
  const details = [
    { label: "Case", value: [p.specs.caseSize, p.caseMaterial].filter(Boolean).join(", ") },
    { label: "Dial", value: p.specs.dial ?? "" },
    { label: "Year", value: p.specs.year ?? "" },
    { label: "Included", value: p.specs.inclusions ?? "" },
  ].filter((d) => d.value);
  return { ...toSummary(p), details };
}

function vaultPiece(handle: string, image: VaultPiece["image"]): VaultPiece {
  const p = must(handle);
  return { handle, brand: p.brand, name: displayTitle(p.title, p.brand), reference: p.reference ?? "", condition: conditionLabel(p), price: p.price, image };
}

export default function Home() {
  const heroPieces = [
    heroPiece("audemars-piguet-royal-oak-41-15510or-oo-d002cr-02", "Royal Oak 41", apRoyalOak, bpRoyalOak),
    heroPiece("patek-philippe-nautilus-5712-1r-001", "Nautilus 5712", patek5712, bp5712),
    heroPiece("rolex-gmt-master-ii-pepsi-126710blro-2", "GMT-Master II", rolexGmt, bpGmt),
    heroPiece("richard-mille-rm-30-01-white-ceramic-declutchable-rotor", "RM 30-01", rm3001, bpRm3001),
  ];

  const feature = editItem("audemars-piguet-royal-oak-41-chronograph-26240or-oo-1320or-8");
  const supporting = [editItem("tank-a-guichets-small-wgta0234"), editItem("rolex-daytona-rose-gold-116515ln-worn")];
  const editHandles = new Set([feature.handle, ...supporting.map((s) => s.handle), ...heroPieces.map((h) => h.handle)]);
  const justIn = inCollection("new-arrivals", { availableOnly: true })
    .filter((p) => !editHandles.has(p.handle))
    .slice(0, 12)
    .map(toSummary);

  const usedImages = new Set<string>([...editHandles]);
  const tiles: CollectionTile[] = ["collector-s-vault", "special-deals", "new-arrivals", "unworn", "worn"].map((h) => {
    const def = COLLECTIONS.find((c) => c.handle === h)!;
    const items = inCollection(h, { availableOnly: true })
      .filter((p) => !usedImages.has(p.handle) && !/box|papers/i.test(p.images[0]?.src ?? ""));
    items.slice(0, 3).forEach((p) => usedImages.add(p.handle));
    return {
      handle: h,
      title: def.title,
      short: def.short,
      count: inCollection(h).length,
      images: items.slice(0, 3).map((p) => p.images[0]),
    };
  });
  const tileOrder = ["new-arrivals", "unworn", "worn", "special-deals", "collector-s-vault"];
  tiles.sort((a, b) => tileOrder.indexOf(a.handle) - tileOrder.indexOf(b.handle));

  const brandTile = (handle: string): BrandTile | null => {
    const b = brands.find((x) => x.handle === handle);
    if (!b) return null;
    const stock = inCollection(handle, { availableOnly: true }).filter((p) => p.images[0] && !/box|papers/i.test(p.images[0].src));
    const priced = stock.filter((p) => p.price > 0);
    // Lead with the most coveted piece in stock; the next one shows on hover.
    const lead = [...priced].sort((x, y) => y.price - x.price);
    return {
      handle,
      title: b.title,
      available: b.available,
      image: (lead[0] ?? stock[0])?.images[0] ?? null,
      alt: lead[1]?.images[0] ?? null,
      from: priced.length ? Math.min(...priced.map((p) => p.price)) : 0,
    };
  };
  const houses = [
    "rolex", "audemars-piguet", "patek-philippe", "cartier", "omega", "hublot", "breitling",
    "iwc-schaffhausen", "tag-heuer", "tudor", "richard-mille", "vacheron-constantin",
  ].map(brandTile).filter((b): b is BrandTile => Boolean(b));
  const official = ["valusis", "valuchi", "venezianico", "awake"].map(brandTile).filter((b): b is BrandTile => Boolean(b));

  const vault = [
    vaultPiece("richard-mille-rm17-02", rm1702),
    vaultPiece("patek-philippe-nautilus-5990-1r-001", patek5990),
    vaultPiece("audemars-piguet-royal-oak-41-john-mayer-26574bc-oo-1220bc-02", apJohnMayer),
    vaultPiece("rolex-daytona-platinum-arabic-126506-0003", rolexPlatinum),
  ];


  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "JewelryStore",
      name: site.name,
      description: site.description,
      telephone: site.phone,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Nikki Beach Resort, Pearl Jumeirah",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "19:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "13:00", closes: "18:00" },
      ],
      sameAs: site.social.map((s) => s.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero pieces={heroPieces} inStock={availableCount()} fromPrice={lowestAvailablePrice()} />
      <ProofStrip />
      <CollectorsEdit feature={feature} supporting={supporting} justIn={justIn} />
      <CollectionsIndex tiles={tiles} />
      <BrandIndex houses={houses} official={official} totalBrands={brands.length} letters={[...new Set(brands.map((b) => (/[a-z]/i.test(b.title[0]) ? b.title[0].toUpperCase() : "#")))].sort()} />
      <Vault pieces={vault} count={inCollection("collector-s-vault").length} />
      <Difference />
      <SellTrade brands={BRANDS_WE_BUY} piece={must("rolex-sky-dweller-326934-black").images[0]} />
      <Boutique />
      <Testimonials />
      <Journal entries={pickVaried(journal, 7)} />
      <Faq />
    </>
  );
}
