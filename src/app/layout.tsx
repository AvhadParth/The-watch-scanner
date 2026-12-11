import type { Metadata, Viewport } from "next";
import { Archivo, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Header, type NavData } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { SearchOverlay } from "@/components/commerce/SearchOverlay";
import { QuickView } from "@/components/commerce/QuickView";
import { Toast } from "@/components/commerce/Toast";
import { COLLECTIONS, PRICE_BUCKETS, POPULAR_MODELS, brands, inCollection, productCount, toSummary } from "@/lib/catalog";
import { site, STORE_ORIGIN } from "@/lib/site";

// One grotesk in two widths: expanded for display (the language of dials and case backs),
// normal width for reading. A serif only for quoted voices.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? STORE_ORIGIN),
  title: {
    default: "Luxury Watches in Dubai: Pre-Owned & Unworn | The Watch Scanner",
    template: "%s | The Watch Scanner",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AE",
    images: [{ url: "/images/brand/og.jpg", width: 1024, height: 1024, alt: "The Watch Scanner" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#001030",
  width: "device-width",
  initialScale: 1,
};

function navData(): NavData {
  const signature = ["rolex", "audemars-piguet", "patek-philippe", "cartier", "richard-mille", "vacheron-constantin"];
  return {
    collections: COLLECTIONS.map((c) => ({ handle: c.handle, title: c.title, count: inCollection(c.handle).length })),
    priceRanges: PRICE_BUCKETS.map(({ key, label }) => ({ key, label })),
    popularModels: POPULAR_MODELS,
    signatureBrands: signature.map((h) => brands.find((b) => b.handle === h)!).filter(Boolean).map(({ handle, title, count }) => ({ handle, title, count })),
    officialBrands: brands.filter((b) => b.officialRetailer).map(({ handle, title }) => ({ handle, title })),
    allBrands: brands.map(({ handle, title, officialRetailer }) => ({ handle, title, officialRetailer })),
    featured: inCollection("new-arrivals", { availableOnly: true, limit: 2 }).map(toSummary),
    total: productCount(),
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nav = navData();
  const topBrands = nav.signatureBrands.concat(nav.officialBrands.map((b) => ({ ...b, count: 0 }))).map(({ handle, title }) => ({ handle, title }));
  return (
    <html lang="en-AE" className={`${archivo.variable} ${cormorant.variable}`}>
      <body>
        <Providers>
          <Header nav={nav} />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay topBrands={topBrands} />
          <QuickView />
          <Toast />
        </Providers>
      </body>
    </html>
  );
}
