"use client";

import { useId, useState } from "react";
import { ShopifyImage } from "@/components/ui/ShopifyImage";
import type { ProductImage } from "@/lib/types";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "../ui/icons";

const WAYS = [
  { name: "Sell", how: "We make you an offer. Accept it and we buy the watch outright.", paid: "Paid as soon as we agree a price" },
  { name: "Consign", how: "We sell it for you, in the boutique and online, at a price we agree together.", paid: "Paid when the watch sells" },
  { name: "Trade in", how: "Its value goes towards a watch from our stock. You pay any difference.", paid: "Credited against your next watch" },
] as const;

const STEPS = [
  { title: "Send the details", body: "The reference and a few clear photos, here or on WhatsApp." },
  { title: "Get a valuation", body: "We come back with a figure within 24 hours." },
  { title: "Bring it in", body: "Our watchmakers inspect it at Nikki Beach, or we collect." },
  { title: "Done", body: "Paid, listed on consignment or credited, as you chose." },
];

export function SellTrade({ brands, piece }: { brands: string[]; piece: ProductImage }) {
  const [way, setWay] = useState<(typeof WAYS)[number]["name"]>("Sell");
  const id = useId();
  const current = WAYS.find((w) => w.name === way)!;

  return (
    <section data-header-theme="dark" aria-labelledby="sell-title" className="on-dark relative overflow-hidden bg-deep text-ivory">
      <div className="shell grid-12 items-center gap-y-20 py-24 lg:py-32">
        <div className="col-span-12 lg:col-span-6">
          <h2 id="sell-title" className="display text-[clamp(2.3rem,1.3rem+2.8vw,3.9rem)]">
            Your next chapter starts with your watch.
          </h2>
          <p className="measure mt-7 text-ivory/70">
            Sell it, consign it or trade it in against a piece from our stock. The valuation is free, and you&rsquo;re free to say no.
          </p>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-[0.35rem] bg-ivory/12 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="bg-deep p-5 sm:p-6">
                <span className="tnum text-[0.8125rem] text-champagne">{String(i + 1).padStart(2, "0")}</span>
                <p className="heading mt-3 text-xl">{s.title}</p>
                <p className="mt-1.5 text-[0.9375rem] text-ivory/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* The valuation slip */}
        <div className="relative col-span-12 lg:col-span-5 lg:col-start-8">
          <div className="relative mx-auto w-[min(100%,27rem)] pt-[8rem] sm:pt-[9.5rem]">
            <div className="pointer-events-none absolute left-1/2 top-0 z-[2] aspect-[1000/1375] w-[11rem] -translate-x-1/2 drop-shadow-[0_30px_25px_rgb(0_0_0/0.45)] sm:w-[13rem]">
              <ShopifyImage src={piece.src} alt="" fill sizes="13rem" className="object-contain" />
            </div>
            <form action="/sell-your-watch#valuation" method="get" className="slip relative z-[1] rounded-[0.5rem] bg-ivory text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]">
              <div className="px-6 pb-6 pt-[7.75rem] sm:px-8 sm:pt-[8.75rem]">
                <h3 className="heading text-center text-2xl">Free valuation</h3>
                <p className="mt-1 text-center text-[0.875rem] text-ink-soft">Reply within 24 hours, no obligation</p>

                <fieldset className="mt-6">
                  <legend className="sr-only">What would you like to do?</legend>
                  <div className="grid grid-cols-3 rounded-full bg-mist p-1">
                    {WAYS.map((w) => (
                      <label key={w.name} className="relative cursor-pointer">
                        <input type="radio" name="intent" value={w.name} checked={way === w.name} onChange={() => setWay(w.name)} className="peer sr-only" aria-describedby={`${id}-how`} />
                        <span className="block rounded-full py-2.5 text-center text-[0.875rem] text-ink-soft transition-colors duration-300 peer-checked:bg-navy peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                          {w.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <p id={`${id}-how`} aria-live="polite" className="mt-4 min-h-[3rem] text-center text-[0.9375rem] text-ink-soft">
                  {current.how} <span className="text-ink">{current.paid}.</span>
                </p>

                <div className="mt-5 grid gap-3">
                  <label className="sr-only" htmlFor={`${id}-brand`}>
                    Brand
                  </label>
                  <select id={`${id}-brand`} name="brand" className="field" defaultValue="">
                    <option value="" disabled>
                      Brand
                    </option>
                    {brands.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                    <option>Another brand</option>
                  </select>
                  <label className="sr-only" htmlFor={`${id}-ref`}>
                    Reference number, if you have it
                  </label>
                  <input id={`${id}-ref`} name="ref" className="field" placeholder="Reference, if you have it" autoComplete="off" />
                </div>
              </div>

              {/* tear-off stub */}
              <div className="slip-stub flex flex-wrap items-center justify-between gap-3 px-6 py-5 sm:px-8">
                <button className="btn btn-primary">Continue to valuation</button>
                <a href={whatsappLink(`Hello, I'd like a valuation for my watch (${way.toLowerCase()}).`)} target="_blank" rel="noopener" className="spec inline-flex items-center gap-1.5 text-ink-soft hover:text-ink">
                  <WhatsAppIcon className="size-3.5" /> Or use WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
