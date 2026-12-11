import Link from "next/link";
import { CalendarClock, Plus, ShieldCheck, Truck, RefreshCcw, Wrench } from "lucide-react";
import type { Product, ProductSummary } from "@/lib/types";
import { conditionLabel } from "@/lib/format";
import { site, whatsappLink } from "@/lib/site";
import { clean } from "@/lib/product-facts";
import { Price, TabbyLine } from "../commerce/Price";
import { AddToBag, BuyNow } from "../commerce/AddToBag";
import { WishlistButton } from "../commerce/WishlistButton";
import { WhatsAppIcon, StarMark } from "../ui/icons";
import { SkywardsLine } from "./SkywardsLine";

export function PurchasePanel({ product, summary }: { product: Product; summary: ProductSummary }) {
  const s = product.specs;
  const ref = s.reference ?? product.reference;
  const name = `${product.brand} ${summary.title}${ref ? ` (${ref})` : ""}`;
  const url = `https://www.thewatchscanner.com/products/${product.handle}`;
  const facts = [conditionLabel(product), product.year ? String(product.year) : null, clean(s.caseSize)].filter(Boolean) as string[];
  const onRequest = !product.price;
  const warranty = clean(s.warranty);
  const delivery = clean(s.delivery);
  const certificate = clean(s.certificate);

  return (
    <div className="flex flex-col">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Link href={`/collections/${product.brandHandle}`} className="link-line text-md font-medium">
          {product.brand}
        </Link>
        {product.officialRetailer && (
          <span className="spec inline-flex items-center gap-1.5 text-ink-soft">
            <StarMark className="size-3 text-champagne" />
            Official UAE retailer
          </span>
        )}
      </p>
      <h1 className="display mt-3 text-[clamp(1.9rem,1.2rem+1.6vw,2.9rem)] leading-[1.02] text-balance">{summary.title}</h1>
      {ref && (
        <p className="tnum mt-3 text-ink-soft">
          <span className="sr-only">Reference </span>
          {ref}
        </p>
      )}

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="At a glance">
        {facts.map((f) => (
          <li key={f} className="spec rounded-full border border-navy/15 px-3 py-1.5">
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-8 border-t border-stone pt-6">
        {onRequest ? (
          <p className="display text-3xl">Price on request</p>
        ) : (
          <p className="flex flex-wrap items-baseline gap-3">
            <Price aed={product.price} className="text-3xl font-medium tracking-tight" />
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <s className="tnum text-ink-faint">
                <span className="sr-only">Was </span>
                <Price aed={product.compareAtPrice} />
              </s>
            )}
          </p>
        )}
        {!onRequest && (
          <div className="mt-2 space-y-1 text-sm text-ink-soft">
            <TabbyLine aed={product.price} className="block" />
            <SkywardsLine aed={product.price} />
          </div>
        )}
        <p className={`mt-4 inline-flex items-center gap-2 text-sm font-medium ${product.available ? "" : "text-alert"}`}>
          <span aria-hidden="true" className={`size-2 rounded-full ${product.available ? "bg-[#2f7d4f]" : "bg-alert"}`} />
          {product.available ? "Available to buy now" : "Sold. We can look for another for you."}
        </p>
      </div>

      <div id="pdp-actions" className="mt-6 grid gap-3">
        {onRequest ? (
          <a href={whatsappLink(`Hello, could you share the price of the ${name}? ${url}`)} className="btn btn-primary w-full" target="_blank" rel="noopener">
            <WhatsAppIcon /> Request the price
          </a>
        ) : product.available ? (
          <>
            <AddToBag product={summary} className="w-full" />
            <BuyNow product={summary} className="w-full" />
          </>
        ) : (
          <a href={whatsappLink(`Hello, the ${name} is sold. Could you find me another? ${url}`)} className="btn btn-primary w-full" target="_blank" rel="noopener">
            <WhatsAppIcon /> Ask us to source one
          </a>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <WishlistButton product={summary} withLabel className="link-line" />
        <a href={whatsappLink(`Hello, I have a question about the ${name}. ${url}`)} target="_blank" rel="noopener" className="link-line inline-flex items-center gap-2">
          <WhatsAppIcon /> Ask an advisor
        </a>
        <a
          href={whatsappLink(`Hello, I would like to book a private viewing of the ${name} at the boutique. ${url}`)}
          target="_blank"
          rel="noopener"
          className="link-line inline-flex items-center gap-2"
        >
          <CalendarClock className="size-4" strokeWidth={1.5} aria-hidden="true" /> Book a viewing
        </a>
      </div>

      <ul className="mt-8 grid gap-4 rounded-[0.35rem] bg-mist p-5 text-sm sm:grid-cols-2">
        <Assurance icon={<Wrench className="size-4" strokeWidth={1.5} />} title="Six-point inspection">
          Checked by our watchmakers in Dubai before listing.
        </Assurance>
        {warranty && (
          <Assurance icon={<ShieldCheck className="size-4" strokeWidth={1.5} />} title="Warranty">
            {warranty}
          </Assurance>
        )}
        <Assurance icon={<Truck className="size-4" strokeWidth={1.5} />} title="Insured delivery">
          {delivery ? `${delivery}. GCC and worldwide too.` : "Across the UAE, to the GCC and worldwide."}
        </Assurance>
        <Assurance icon={<RefreshCcw className="size-4" strokeWidth={1.5} />} title="Seven-day exchange">
          Exchange or credit note within seven days, subject to policy.
        </Assurance>
      </ul>

      <div className="mt-8 border-t border-stone">
        <Accordion title="Delivery and returns">
          <p>{delivery ? `Delivery: ${delivery}.` : "Delivery is complimentary within the UAE."} Every shipment is fully insured, and we deliver to the GCC and worldwide. You can also collect from the boutique at {site.address.short}.</p>
          <p>
            You have seven days from delivery to request a return or exchange. The watch must be unworn and in the condition you received it, in its original packaging with all inclusions and papers, and with proof of purchase. Once the return is accepted, we replace it with one of the exact specification or issue a credit note. Refunds are not given.{" "}
            <a href={site.policies[1].href} className="link-line">
              Read the refund policy
            </a>
          </p>
        </Accordion>
        <Accordion title="Authenticity and warranty">
          <p>
            Before it is listed, every watch passes a six-point inspection by our in-house watchmakers: case and bracelet, movement, dial and hands, crown and crystal, papers and serial numbers, and timekeeping.{" "}
            <Link href="/services#authentication" className="link-line">
              How we authenticate
            </Link>
          </p>
          {(warranty || certificate) && (
            <p>
              {warranty && <>Warranty: {warranty}. </>}
              {certificate && <>Certificate of authenticity: {certificate}.</>}
            </p>
          )}
        </Accordion>
        <Accordion title="Payment">
          <p>Pay securely at checkout by Visa, Mastercard or American Express.{!onRequest && product.price <= site.tabbyLimit ? " With Tabby, you can split this watch into four interest-free payments." : ` Tabby instalments are available on watches up to AED ${site.tabbyLimit.toLocaleString("en-AE")}.`}</p>
          <p>Emirates Skywards members earn 1 Mile for every AED {site.skywardsPerAed} spent, online or at the boutique.</p>
        </Accordion>
      </div>
    </div>
  );
}

function Assurance({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-0.5 grid size-7 flex-none place-items-center rounded-full border border-navy/20">
        {icon}
      </span>
      <span>
        <span className="block font-medium">{title}</span>
        <span className="text-ink-soft">{children}</span>
      </span>
    </li>
  );
}

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-stone">
      <summary className="flex items-center justify-between gap-6 py-5 font-medium">
        {title}
        <Plus className="chev size-4 flex-none" strokeWidth={1.4} aria-hidden="true" />
      </summary>
      <div className="measure space-y-3 pb-6 text-sm leading-relaxed text-ink-soft">{children}</div>
    </details>
  );
}
