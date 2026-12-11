import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Heart, Package, UserRound } from "lucide-react";
import { accountUrl, ordersUrl } from "@/lib/commerce";
import { site, whatsappLink } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PrefsSelect } from "@/components/layout/PrefsSelect";
import { WhatsAppIcon } from "@/components/ui/icons";
import { AccountActivity } from "@/components/commerce/AccountActivity";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <div className="pb-24 pt-[calc(var(--header-h)+1.5rem)]">
      <div className="shell">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Account" }]} />
        <div className="grid-12 mt-8 gap-y-6">
          <h1 className="display col-span-12 text-5xl lg:col-span-6">Your account</h1>
          <p className="col-span-12 text-ink-soft lg:col-span-5 lg:col-start-8">
            Sign-in, order history and saved addresses are kept on our secure store account, the same one you use at checkout. Your wishlist and recently viewed watches are saved on this device.
          </p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[0.5rem] border border-stone bg-stone md:grid-cols-3">
          <li className="bg-ivory">
            <a href={accountUrl} className="group flex h-full flex-col p-8">
              <UserRound className="size-6" strokeWidth={1.3} aria-hidden="true" />
              <h2 className="heading mt-8 flex items-center gap-2 text-2xl">
                Sign in or create an account
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </h2>
              <p className="mt-2 text-ink-soft">Opens your account on our secure store, the same one you use at checkout.</p>
            </a>
          </li>
          <li className="bg-ivory">
            <a href={ordersUrl} className="group flex h-full flex-col p-8">
              <Package className="size-6" strokeWidth={1.3} aria-hidden="true" />
              <h2 className="heading mt-8 flex items-center gap-2 text-2xl">
                Orders and delivery
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </h2>
              <p className="mt-2 text-ink-soft">See past orders, track a delivery and download receipts.</p>
            </a>
          </li>
          <li className="bg-ivory">
            <Link href="/wishlist" className="group flex h-full flex-col p-8">
              <Heart className="size-6" strokeWidth={1.3} aria-hidden="true" />
              <h2 className="heading mt-8 text-2xl">Wishlist</h2>
              <AccountActivity kind="wishlist-count" />
            </Link>
          </li>
        </ul>

        <div className="grid-12 mt-16 gap-y-10">
          <section aria-labelledby="prefs-title" className="col-span-12 lg:col-span-6">
            <h2 id="prefs-title" className="heading text-2xl">
              Shipping country and currency
            </h2>
            <p className="mt-2 text-ink-soft">Prices are charged in UAE dirhams. Other currencies are shown as a guide.</p>
            <div className="mt-6">
              <PrefsSelect />
            </div>
          </section>
          <section aria-labelledby="help-title" className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h2 id="help-title" className="heading text-2xl">
              Help with an order
            </h2>
            <p className="mt-2 text-ink-soft">Message us with your order number and an advisor will help.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappLink("Hello, I need help with my order. My order number is ")} target="_blank" rel="noopener" className="btn btn-primary">
                <WhatsAppIcon /> WhatsApp
              </a>
              <a href={`mailto:${site.email}?subject=Order%20help`} className="btn btn-outline">
                Email us
              </a>
            </div>
          </section>
        </div>
      </div>

      <AccountActivity kind="recent" />
    </div>
  );
}
