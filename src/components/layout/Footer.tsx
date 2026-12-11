import Link from "next/link";
import Image from "next/image";
import { Logo } from "../ui/Logo";
import { site } from "@/lib/site";
import { newsletterAction } from "@/lib/commerce";
import { PrefsSelect } from "./PrefsSelect";
import { StarMark, WhatsAppIcon } from "../ui/icons";
import tabby from "../../../public/images/brand/tabby.png";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      ["New arrivals", "/collections/new-arrivals"],
      ["Unworn watches", "/collections/unworn"],
      ["Pre-owned watches", "/collections/worn"],
      ["One-time deals", "/collections/special-deals"],
      ["Collector’s Vault", "/collections/collector-s-vault"],
      ["Men’s watches", "/collections/men"],
      ["Women’s watches", "/collections/women"],
      ["All watches", "/collections/shop-all"],
    ],
  },
  {
    title: "Brands",
    links: [
      ["Rolex", "/collections/rolex"],
      ["Audemars Piguet", "/collections/audemars-piguet"],
      ["Patek Philippe", "/collections/patek-philippe"],
      ["Cartier", "/collections/cartier"],
      ["Richard Mille", "/collections/richard-mille"],
      ["Vacheron Constantin", "/collections/vacheron-constantin"],
      ["Tudor", "/collections/tudor"],
      ["All brands", "/brands"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Sell your watch", "/sell-your-watch"],
      ["Trade in or consign", "/sell-your-watch#ways"],
      ["Free valuation", "/sell-your-watch#valuation"],
      ["Servicing & repair", "/services"],
      ["Authentication", "/services#authentication"],
      ["Journal", "/journal"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Contact & visit", "/visit-us"],
      ["Your account", "/account"],
      ["Wishlist", "/wishlist"],
      ["Delivery & returns", "/services#delivery"],
      ["Questions", "/#questions"],
    ],
  },
];

export function Footer() {
  return (
    <footer data-header-theme="dark" className="on-dark bg-midnight text-ivory">
      <div className="shell grid-12 gap-y-14 pb-10 pt-20">
        <div className="col-span-12 lg:col-span-4">
          <Link href="/" className="block w-44" aria-label="The Watch Scanner, home">
            <Logo onDark />
          </Link>
          <p className="measure mt-6 text-ivory/70">Pre-owned and unworn luxury watches, authenticated in-house and sold from our boutique at Nikki Beach, Dubai.</p>

          <form action={newsletterAction} method="post" className="mt-10 max-w-sm">
            <input type="hidden" name="form_type" value="customer" />
            <input type="hidden" name="utf8" value="✓" />
            <input type="hidden" name="contact[tags]" value="newsletter" />
            <label htmlFor="newsletter-email" className="heading block text-2xl">
              New arrivals by email
            </label>
            <p className="spec mt-1 text-ivory/60">New arrivals and price drops, about twice a month.</p>
            <div className="mt-4 flex gap-2">
              <input id="newsletter-email" name="contact[email]" type="email" required autoComplete="email" placeholder="Email address" className="field field-dark flex-1" />
              <button className="btn btn-light">Subscribe</button>
            </div>
          </form>
        </div>

        <nav aria-label="Footer" className="col-span-12 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 sm:grid-cols-4 lg:col-span-8">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="spec mb-4 text-ivory/50">{col.title}</h2>
              <ul className="space-y-2.5 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-ivory/85 transition-colors hover:text-ivory hover:underline hover:underline-offset-4">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="col-span-12 grid gap-10 border-t border-ivory/15 pt-10 md:grid-cols-3">
          <address className="not-italic">
            <h2 className="spec mb-3 text-ivory/50">The boutique</h2>
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <ul className="tnum mt-3 space-y-0.5 text-sm text-ivory/75">
              {site.hours.map((h) => (
                <li key={h.short}>
                  {h.days} {h.time}
                </li>
              ))}
            </ul>
            <a href={site.mapsUrl} target="_blank" rel="noopener" className="spec link-line mt-3 inline-block">
              Get directions
            </a>
          </address>
          <div>
            <h2 className="spec mb-3 text-ivory/50">Talk to us</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:underline">
                  <WhatsAppIcon /> WhatsApp {site.whatsapp}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="hover:underline">
                  Call {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" className="text-ivory/75 hover:text-ivory hover:underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="spec mb-3 text-ivory/50">Country and currency</h2>
            <PrefsSelect dark />
          </div>
        </div>

        <div className="col-span-12 flex flex-col gap-6 border-t border-ivory/15 pt-8 text-sm text-ivory/60 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span>We accept</span>
            <ul className="flex flex-wrap items-center gap-2" aria-label="Payment methods">
              {["Visa", "Mastercard", "American Express"].map((m) => (
                <li key={m} className="spec rounded border border-ivory/25 px-2.5 py-1 text-ivory/80">
                  {m}
                </li>
              ))}
              <li className="rounded bg-ivory px-2 py-1">
                <Image src={tabby} alt="Tabby" className="h-3.5 w-auto" />
              </li>
            </ul>
          </div>
          <p className="flex items-center gap-1.5">
            <StarMark className="size-2.5 text-champagne" /> Official UAE retailer: Awake, Venezianico, Valusis, Valuchi
          </p>
        </div>

        <div className="col-span-12 flex flex-col gap-4 text-xs text-ivory/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} The Watch Scanner. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {site.policies.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="hover:text-ivory hover:underline">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
