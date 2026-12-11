import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import movement from "../../../public/images/brand/movement.webp";
import { site, whatsappLink } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BezelRing } from "@/components/ui/BezelRing";
import { WhatsAppIcon, StarMark } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Watch services in Dubai: servicing, authentication, valuations",
  description:
    "Servicing, polishing, authentication and valuations by our own watchmakers in Dubai, plus help to sell, consign or trade in your watch. Visit the boutique at Nikki Beach.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  { title: "Sell your watch", body: "A valuation on WhatsApp, based on what the same watch sells for today.", href: "/sell-your-watch", cta: "Start a valuation" },
  { title: "Trade in or consign", body: "Trade against any watch in our stock, or let us sell yours for you.", href: "/sell-your-watch#ways", cta: "Compare the options" },
  { title: "Servicing, cleaning and polishing", body: "By our watchmakers in Dubai, to the manufacturer’s standards.", wa: "Hello, I'd like to ask about servicing my watch.", cta: "Ask about servicing" },
  { title: "Authentication", body: "The six-point inspection every watch we sell passes.", href: "#authentication", cta: "See what we check" },
  { title: "Collection valuations", body: "What your watches are worth today, and what to buy or sell next.", wa: "Hello, I'd like a valuation of my collection.", cta: "Ask for a valuation" },
  { title: "Partner rewards", body: "Benefits for Skywards, Amex Centurion, Esaad and Fazaa members.", wa: "Hello, I'd like to know about partner rewards.", cta: "Ask about rewards" },
];

const POINTS = [
  { title: "Case and bracelet", body: "Reference, finishing and case details checked against the manufacturer’s specifications for the production year." },
  { title: "Movement", body: "Calibre, finishing, engravings and serial numbers inspected under a loupe and microscope." },
  { title: "Dial, hands and markers", body: "Checked for originality: factory, service or aftermarket. Any difference is noted." },
  { title: "Crown, pushers and crystal", body: "Originality and condition documented for every external part and seal." },
  { title: "Papers and serial numbers", body: "Box, papers and warranty card checked against the serial and reference numbers on the watch." },
  { title: "Timekeeping", body: "Rate, amplitude and beat error measured on a timegrapher in all six positions, to confirm the movement runs as it should." },
];

const PROCESS = [
  { title: "Inspection", body: "Each watch goes through the six-point inspection in our workshop, carried out by our watchmakers." },
  { title: "Records", body: "Findings, provenance and service history are recorded for each watch." },
  { title: "Listing", body: "The watch is photographed and listed. Ask us for the inspection findings on any watch." },
  { title: "Guarantee", body: "Every watch we sell comes with our authenticity guarantee." },
];

export default function ServicesPage() {
  return (
    <>
      <section aria-labelledby="services-h1" className="bg-mist pt-[calc(var(--header-h)+1.5rem)]">
        <div className="shell pb-20 lg:pb-28">
          <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <div className="grid-12 mt-8 items-end gap-y-8">
            <h1 id="services-h1" className="display col-span-12 text-6xl lg:col-span-7">
              Watch services in Dubai
            </h1>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <p className="text-ink-soft">Servicing, polishing, authentication and valuations by our own watchmakers, plus help to sell, consign or trade in your watch.</p>
              <a href={whatsappLink("Hello, I'd like to ask about a service.")} target="_blank" rel="noopener" className="btn btn-primary mt-6">
                <WhatsAppIcon /> Ask about a service
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The services, as an index */}
      <section aria-labelledby="choose-title" className="py-20 lg:py-28">
        <div className="shell">
          <h2 id="choose-title" className="sr-only">
            Choose a service
          </h2>
          <ul className="border-t border-navy">
            {SERVICES.map((s) => {
              const inner = (
                <>
                  <span className="display text-3xl transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-2 lg:text-4xl">{s.title}</span>
                  <span className="text-ink-soft">{s.body}</span>
                  <span className="link-line justify-self-start text-sm lg:justify-self-end">{s.cta}</span>
                </>
              );
              const cls = "group grid items-baseline gap-3 border-b border-navy/15 py-8 lg:grid-cols-[1.1fr_1fr_auto] lg:gap-10";
              return (
                <li key={s.title}>
                  {s.href ? (
                    <Link href={s.href} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={whatsappLink(s.wa!)} target="_blank" rel="noopener" className={cls}>
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="bg-sand py-20 lg:py-28">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="how-title" className="display text-4xl">
              From a message to the boutique
            </h2>
            <p className="measure mt-5 text-ink-soft">Most services start with a WhatsApp message. Tell us what you need and send a photo of the watch.</p>
          </div>
          <ol className="col-span-12 grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {[
              { when: "Now", title: "Send a message and a photo", body: "Tell us the watch, the reference if you have it, and what you’d like done." },
              { when: "Next", title: "We reply with the next step", body: "A specialist tells you how we can help and what happens next." },
              { when: "At the boutique", title: "Bring the watch in", body: "We look at it in person and agree the details with you." },
            ].map((s, i) => (
              <li key={s.title} className="border-t border-navy pt-5">
                <p className="tnum spec flex items-baseline gap-3 text-ink-soft">
                  <span className="display text-3xl text-ink">{i + 1}</span>
                  {s.when}
                </p>
                <h3 className="mt-3 font-medium">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Authentication */}
      <section id="authentication" aria-labelledby="auth-title" data-header-theme="dark" className="on-dark relative scroll-mt-[var(--header-h)] overflow-clip bg-midnight py-24 text-ivory lg:py-32">
        <BezelRing tone="light" numerals className="pointer-events-none absolute -left-[22vw] -top-[10vw] w-[48vw] opacity-20" />
        <div className="shell relative grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="auth-title" className="display text-5xl">
              How we authenticate every watch
            </h2>
            <p className="measure mt-6 text-ivory/75">Every watch sold by The Watch Scanner passes a six-point inspection before it’s listed. Our own watchmakers carry it out in-house, and it’s the foundation of every sale.</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/75">
              <li className="inline-flex items-center gap-1.5">
                <StarMark className="size-3 text-champagne" /> {site.rating.score} from {site.rating.count} Google reviews
              </li>
              <li>
                <a href={site.chrono24Url} target="_blank" rel="noopener" className="hover:text-ivory">
                  Chrono24 Trusted Seller
                </a>
              </li>
            </ul>
            <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-[0.5rem]">
              <Image src={movement} alt="A watch held open at the case back, showing its movement" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover opacity-85" />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="heading text-2xl">Six points of inspection</h3>
            <dl className="mt-6 border-t border-ivory/25">
              {POINTS.map((p) => (
                <div key={p.title} className="grid gap-2 border-b border-ivory/12 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                  <dt className="font-medium">{p.title}</dt>
                  <dd className="text-ivory/70">{p.body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-14">
              <h3 className="heading text-2xl">The market rewards detail</h3>
              <p className="measure mt-4 text-ivory/70">
                A genuine case paired with a service dial. An unpolished case with an aftermarket bezel insert. A movement overhauled with non-original parts. These aren’t fake watches, but they aren’t what most buyers are paying for. That’s why we check every part. Ask us about any watch and we’ll tell you what we found before you buy.
              </p>
            </div>
          </div>
        </div>
        <div className="shell relative mt-20">
          <h3 className="heading text-2xl">From workshop to wrist</h3>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="border-t border-champagne/60 pt-5">
                <p className="display text-3xl text-champagne">{i + 1}</p>
                <h4 className="mt-3 font-medium">{s.title}</h4>
                <p className="mt-2 text-sm text-ivory/70">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link href="/collections/shop-all" className="btn btn-light">
              Shop all watches
            </Link>
            <a href={whatsappLink("Hello, I have a question about a watch.")} target="_blank" rel="noopener" className="btn btn-outline-light">
              <WhatsAppIcon /> Ask about a watch
            </a>
          </div>
        </div>
      </section>

      {/* Delivery, returns and payment */}
      <section id="delivery" aria-labelledby="delivery-title" className="scroll-mt-[var(--header-h)] py-24 lg:py-32">
        <div className="shell grid-12 gap-y-12">
          <h2 id="delivery-title" className="display col-span-12 text-4xl lg:col-span-4">
            Delivery, returns and payment
          </h2>
          <dl className="col-span-12 grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            <div>
              <dt className="heading text-xl">Insured delivery</dt>
              <dd className="mt-3 text-ink-soft">Every delivery is fully insured, across the UAE, to the GCC and worldwide. Delivery within the UAE is complimentary on our listings, and each listing states its delivery terms. You can also collect from the boutique.</dd>
            </div>
            <div>
              <dt className="heading text-xl">Returns and exchanges</dt>
              <dd className="mt-3 text-ink-soft">
                You have seven days from delivery to request a return or exchange. The watch must be unworn and as you received it, in its original packaging with all inclusions and papers. Once accepted, we replace it with one of the exact specification or issue a credit note. Refunds are not given.{" "}
                <a href={site.policies[1].href} className="link-line">
                  Refund policy
                </a>
              </dd>
            </div>
            <div>
              <dt className="heading text-xl">Payment</dt>
              <dd className="mt-3 text-ink-soft">Pay by Visa, Mastercard or American Express at our secure checkout. Tabby splits eligible purchases of up to AED {site.tabbyLimit.toLocaleString("en-AE")} into four interest-free payments.</dd>
            </div>
            <div>
              <dt className="heading text-xl">Emirates Skywards</dt>
              <dd className="mt-3 text-ink-soft">Members earn 1 Skywards Mile for every AED {site.skywardsPerAed} spent with us, online or at the boutique.</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
