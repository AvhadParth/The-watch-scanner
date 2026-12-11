import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import movement from "../../../public/images/brand/movement.webp";
import { BRANDS_WE_BUY, site, whatsappLink } from "@/lib/site";
import { ValuationForm } from "@/components/sell/ValuationForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WhatsAppIcon, StarMark } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Sell or trade in your watch in Dubai",
  description:
    "Tell us about your watch and get a free valuation within 24 hours. Sell, consign or trade in at The Watch Scanner, Nikki Beach, Dubai. No obligation to sell.",
  alternates: { canonical: "/sell-your-watch" },
};

const STEPS = [
  { when: "Now", title: "Tell us about it, with a few photos", body: "Fill in the form or message us. Clear photos in daylight let us value the watch accurately, and the reference number helps." },
  { when: "Within 24 hours", title: "We reply with a valuation", body: "Based on the exact reference, its condition, what comes with it and what the same watch sells for today. You’re free to say no." },
  { when: "At the boutique", title: "We check the watch in person", body: "Bring it with your photo ID. We confirm its condition and agree the price with you." },
  { when: "Done", title: "Get paid, or trade up", body: "Sell and you’re paid as soon as we agree a price. Consign and you’re paid when it sells. Trade in and its value goes towards your next watch." },
];

const FACTORS = [
  { title: "The exact reference", body: "Two watches that look alike can be priced very differently." },
  { title: "Condition", body: "Case, bracelet, dial and crystal, any polishing, any replaced parts." },
  { title: "Box and papers", body: "They confirm the watch and make it easier to sell on." },
  { title: "Service history", body: "Records from the brand or a qualified watchmaker." },
  { title: "Today’s market", body: "What the same reference is selling for now." },
];

const WAYS = [
  {
    name: "Sell",
    how: "We make you an offer. If you accept, we buy the watch from you.",
    paid: "As soon as we agree a price, once we’ve checked the watch in person.",
    best: "Want a fixed price and no waiting.",
  },
  {
    name: "Consign",
    how: "We sell it for you, in the boutique and online, at a price we agree together.",
    paid: "When the watch sells. How long that takes depends on the model and the price.",
    best: "Are aiming for a higher price and don’t mind waiting.",
  },
  {
    name: "Trade in",
    how: "Your watch counts towards one from our stock. You pay the difference, if there is one.",
    paid: "Its value comes off your next watch, once we’ve agreed both values at the boutique.",
    best: "Want a different watch, in one step.",
  },
];

const FAQ = [
  { q: "How do I sell my watch in Dubai?", a: `Send us a few clear photos and the reference number on WhatsApp, or fill in the form on this page. We come back with a valuation, and if you’re happy with it, we arrange a time at our boutique at ${site.address.line1}, Jumeirah 1 to check the watch in person and complete the sale.` },
  { q: "Do I have to accept the valuation?", a: "No. The valuation is an offer, and you’re free to say no or to think it over." },
  { q: "Should I sell, consign or trade in my watch?", a: "Sell outright if you want a fixed price and no waiting. Consign if you’re aiming for a higher price and don’t mind waiting for a buyer. Trade in if you want to change to a different watch from our stock in one step. If you’re not sure, ask us and we’ll talk you through the options for your watch." },
  { q: "How long does a valuation take?", a: "Within 24 hours. Clear photos and the reference number help us get it right." },
  { q: "When will I be paid?", a: "As soon as we agree a price, once we’ve checked the watch in person at the boutique." },
  { q: "Does it matter if I don’t have the box and papers?", a: "Send us the photos anyway and tell us what you have. The original box, papers and any service records help us confirm the watch and usually make it easier to sell, so they can affect the offer." },
  { q: "Which brands do you buy?", a: "We mostly buy the brands we sell, including Rolex, Audemars Piguet, Patek Philippe, Valusis and Cartier. If your brand isn’t listed on this page, message us anyway." },
  { q: "Can I bring my watch to the boutique?", a: `Yes. Our boutique is at ${site.address.line1}, Jumeirah 1, open ${site.hours.map((h) => `${h.short} ${h.time}`).join(", ")}. Message us before you come so the right person is there to look at your watch.` },
];

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function SellPage({ searchParams }: Props) {
  const sp = await searchParams;
  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string).slice(0, 80) : "");
  const intent = ["Sell", "Consign", "Trade in"].includes(str("intent")) ? str("intent") : "Sell";

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Split hero: the movement photograph and the promise on one side, the form on the other */}
      <section data-header-theme="solid" className="relative lg:grid lg:min-h-[calc(100svh+2rem)] lg:grid-cols-2" aria-labelledby="sell-h1">
        <div className="on-dark relative isolate flex min-h-[34rem] flex-col justify-end overflow-clip bg-midnight text-ivory lg:min-h-0">
          <Image src={movement} alt="" fill preload fetchPriority="high" sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover object-[70%_50%] opacity-70" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(0_16_48/0.35)_0%,rgb(0_16_48/0.15)_40%,rgb(0_16_48/0.9)_100%)]" />
          <div className="px-[var(--gutter)] pb-12 pt-[calc(var(--header-h)+2rem)] lg:sticky lg:bottom-0 lg:pb-16 lg:pl-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))] lg:pr-12">
            <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Sell & Trade" }]} dark />
            <h1 id="sell-h1" className="display mt-6 max-w-[11ch] text-[clamp(2.5rem,1.3rem+3.4vw,4.4rem)] leading-[0.98]">
              Your next chapter starts with your watch.
            </h1>
            <p className="measure mt-6 text-ivory/80">Tell us about your watch and get a free valuation within 24 hours. You decide what happens next, with no obligation to sell.</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/80">
              <li>
                <a href={site.reviewsUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-ivory">
                  <StarMark className="size-3 text-champagne" /> {site.rating.score} from {site.rating.count} Google reviews
                </a>
              </li>
              <li>
                <a href={site.chrono24Url} target="_blank" rel="noopener" className="hover:text-ivory">
                  Chrono24 Trusted Seller
                </a>
              </li>
              <li>In-house authentication</li>
            </ul>
          </div>
        </div>

        <div id="valuation" className="scroll-mt-[var(--header-h)] bg-mist px-[var(--gutter)] py-14 lg:pb-20 lg:pr-[max(var(--gutter),calc((100vw-var(--max))/2+var(--gutter)))] lg:pl-12 lg:pt-[calc(var(--header-h)+3rem)]">
          <div className="mx-auto max-w-[36rem] lg:mx-0">
            <ValuationForm initialBrand={str("brand")} initialRef={str("ref")} initialIntent={intent} />
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
              <span>Prefer to talk?</span>
              <a href={whatsappLink("Hello, I'd like a valuation for my watch.")} target="_blank" rel="noopener" className="link-line inline-flex items-center gap-2 text-ink">
                <WhatsAppIcon /> WhatsApp
              </a>
              <a href={site.phoneHref} className="link-line tnum text-ink">
                {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next: a true sequence, so it is numbered */}
      <section aria-labelledby="next-title" className="py-24 lg:py-32">
        <div className="shell">
          <div className="grid-12 items-end gap-y-6">
            <h2 id="next-title" className="display col-span-12 text-4xl lg:col-span-7">
              From a few photos to an agreed price
            </h2>
            <p className="col-span-12 text-ink-soft lg:col-span-4 lg:col-start-9">Four steps, and you can stop after any of them.</p>
          </div>
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative border-t border-navy pt-6">
                <span aria-hidden="true" className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-navy" />
                <p className="tnum spec flex items-baseline gap-3 text-ink-soft">
                  <span className="display text-3xl text-ink">{i + 1}</span>
                  {s.when}
                </p>
                <h3 className="mt-4 text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How we value */}
      <section aria-labelledby="value-title" className="bg-sand py-24 lg:py-32">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="value-title" className="display text-4xl">
              How we value a watch
            </h2>
            <p className="measure mt-6 text-ink-soft">No formula and no guesswork. These five things move the price, and we’ll tell you which ones mattered for yours.</p>
            <p className="measure mt-6 border-l-2 border-champagne pl-4 text-sm">Have an asking price in mind? Add it to the form. It helps us come back with a realistic answer.</p>
          </div>
          <dl className="col-span-12 lg:col-span-7 lg:col-start-6">
            {FACTORS.map((f) => (
              <div key={f.title} className="grid gap-2 border-b border-navy/15 py-7 first:pt-0 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8">
                <dt className="heading text-2xl">{f.title}</dt>
                <dd className="text-ink-soft sm:pt-1.5">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sell, consign or trade in */}
      <section id="ways" aria-labelledby="ways-title" className="scroll-mt-[var(--header-h)] py-24 lg:py-32">
        <div className="shell">
          <div className="grid-12 items-end gap-y-6">
            <h2 id="ways-title" className="display col-span-12 text-4xl lg:col-span-7">
              Sell, consign or trade in?
            </h2>
            <p className="col-span-12 text-ink-soft lg:col-span-4 lg:col-start-9">Three ways to turn your watch into its value. Not sure? Ask us and we’ll talk you through it.</p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[0.5rem] border border-stone bg-stone lg:grid-cols-3">
            {WAYS.map((w) => (
              <article key={w.name} className="flex flex-col bg-ivory p-7 lg:p-9">
                <h3 className="display text-3xl">{w.name}</h3>
                <dl className="mt-8 flex-1 space-y-6 text-sm">
                  <div>
                    <dt className="spec text-ink-soft">How it works</dt>
                    <dd className="mt-1.5 text-base">{w.how}</dd>
                  </div>
                  <div>
                    <dt className="spec text-ink-soft">When you’re paid</dt>
                    <dd className="mt-1.5 text-base">{w.paid}</dd>
                  </div>
                  <div>
                    <dt className="spec text-ink-soft">Best if you</dt>
                    <dd className="mt-1.5 text-base">{w.best}</dd>
                  </div>
                </dl>
                <Link href={`/sell-your-watch?intent=${encodeURIComponent(w.name)}#valuation`} className="btn btn-outline mt-9 self-start">
                  Value it to {w.name.toLowerCase()}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brands we buy */}
      <section aria-labelledby="buy-title" className="border-t border-stone py-20 lg:py-24">
        <div className="shell grid-12 gap-y-8">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="buy-title" className="display text-3xl">
              Brands we buy
            </h2>
            <p className="mt-3 text-ink-soft">Pick yours to start a valuation.</p>
          </div>
          <ul className="col-span-12 flex flex-wrap gap-2 lg:col-span-8">
            {[...BRANDS_WE_BUY, "Another brand"].map((b) => (
              <li key={b}>
                <Link href={`/sell-your-watch?brand=${encodeURIComponent(b)}#valuation`} className="inline-block rounded-full border border-navy/20 px-5 py-2.5 transition-colors hover:border-navy hover:bg-navy hover:text-ivory">
                  {b}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions */}
      <section aria-labelledby="sell-faq" className="bg-mist py-24 lg:py-32">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="sell-faq" className="display text-4xl">
              Questions about selling
            </h2>
            <p className="mt-4 text-ink-soft">Anything else? Message us and a specialist will answer.</p>
            <a href={whatsappLink("Hello, I have a question about selling my watch.")} target="_blank" rel="noopener" className="btn btn-primary mt-8">
              <WhatsAppIcon /> Ask us on WhatsApp
            </a>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            {FAQ.map((f) => (
              <details key={f.q} className="group border-b border-navy/15">
                <summary className="flex items-start justify-between gap-6 py-6 text-lg font-medium">
                  {f.q}
                  <Plus className="chev mt-1 size-5 flex-none" strokeWidth={1.3} aria-hidden="true" />
                </summary>
                <p className="measure pb-7 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
