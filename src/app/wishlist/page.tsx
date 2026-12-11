import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WishlistGrid } from "@/components/commerce/WishlistGrid";

export const metadata: Metadata = {
  title: "Your wishlist",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <div className="shell pb-24 pt-[calc(var(--header-h)+1.5rem)]">
      <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <h1 className="display mt-8 text-5xl">Your wishlist</h1>
      <p className="mt-4 text-ink-soft">Saved on this device. Prices and availability update each time you visit.</p>
      <WishlistGrid />
    </div>
  );
}
