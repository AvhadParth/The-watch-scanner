import Image from "next/image";
import { site } from "@/lib/site";
import tabby from "../../../public/images/brand/tabby.png";
import skywards from "../../../public/images/brand/skywards.png";

/** Verifiable trust signals, each linking to its source where one exists. */
export function ProofStrip() {
  const items = [
    {
      key: "google",
      body: (
        <a href={site.reviewsUrl} target="_blank" rel="noopener" className="group block">
          <span className="heading text-2xl">{site.rating.score}</span>
          <span className="ml-2 tracking-[0.2em] text-champagne" aria-hidden="true">★★★★★</span>
          <span className="spec mt-1 block text-ivory/60 group-hover:underline">{site.rating.count} Google reviews</span>
        </a>
      ),
    },
    {
      key: "chrono24",
      body: (
        <a href={site.chrono24Url} target="_blank" rel="noopener" className="group block">
          <span className="block text-sm font-semibold">Chrono24 Trusted Seller</span>
          <span className="spec mt-1 block text-ivory/60 group-hover:underline">Verified by Chrono24</span>
        </a>
      ),
    },
    {
      key: "delivery",
      body: (
        <>
          <span className="block text-sm font-semibold">Insured delivery</span>
          <span className="spec mt-1 block text-ivory/60">UAE, GCC and worldwide</span>
        </>
      ),
    },
    {
      key: "tabby",
      body: (
        <>
          <Image src={tabby} alt="Tabby" className="h-5 w-auto" />
          <span className="spec mt-1.5 block text-ivory/60">Four interest-free payments up to AED 15,000</span>
        </>
      ),
    },
    {
      key: "skywards",
      body: (
        <div className="flex items-center gap-3">
          <Image src={skywards} alt="" className="size-7" />
          <span>
            <span className="block text-sm font-semibold">Emirates Skywards</span>
            <span className="spec mt-0.5 block text-ivory/60">1 mile for every AED 3</span>
          </span>
        </div>
      ),
    },
  ];
  return (
    <section aria-label="Why buy from us" data-header-theme="dark" className="on-dark border-t border-ivory/10 bg-midnight text-ivory">
      <ul className="shell grid grid-cols-2 md:grid-cols-5">
        {items.map((it, i) => (
          <li
            key={it.key}
            className={`flex min-h-28 items-center py-5 pr-4 md:px-6 ${i > 0 ? "md:border-l md:border-ivory/10" : "md:pl-0"} ${i % 2 === 1 ? "max-md:border-l max-md:border-ivory/10 max-md:pl-5" : ""} ${i >= 2 ? "max-md:border-t max-md:border-ivory/10" : ""} ${i === 4 ? "max-md:col-span-2 max-md:border-l-0 max-md:pl-0" : ""}`}
          >
            <div>{it.body}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
