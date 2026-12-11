import type { Product } from "@/lib/types";
import { specGroups, summary } from "@/lib/product-facts";
import { ShopifyImage } from "../ui/ShopifyImage";
import { BezelRing } from "../ui/BezelRing";

/**
 * The specification, laid out as an inspection report: the watch held in the
 * scanner's aperture on one side, the listing's own figures on the other.
 */
export function SpecSheet({ product }: { product: Product }) {
  const groups = specGroups(product);
  const hero = product.images[0];
  const ref = product.specs.reference ?? product.reference;
  if (!groups.length) return null;

  return (
    <section aria-labelledby="spec-title" className="relative overflow-hidden bg-mist py-20 lg:py-28">
      <div className="shell grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <h2 id="spec-title" className="display text-4xl">
              The specification
            </h2>
            <p className="measure mt-5 text-ink-soft">{summary(product)}</p>
            {hero && (
              <div className="relative mx-auto mb-16 mt-16 w-[min(24rem,72%)] lg:ml-[8%]">
                <div className="aperture">
                  <div className="aperture-disc" />
                  <BezelRing tone="dark" numerals className="absolute inset-[-8%] size-[116%]" />
                  <div className="absolute inset-[-4%_12%]">
                    <ShopifyImage src={hero.src} alt="" fill sizes="(min-width: 1024px) 24rem, 70vw" className="watch-fit object-contain drop-shadow-[0_24px_30px_rgb(0_10_40/0.45)]" />
                  </div>
                </div>
                {ref && (
                  <p className="tnum spec absolute -bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-ink-soft">
                    Ref. <span className="text-ink">{ref}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          {groups.map((g) => (
            <div key={g.title} className="mb-12 last:mb-0">
              <h3 className="heading border-b border-navy pb-3 text-lg">{g.title}</h3>
              <dl>
                {g.rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[minmax(8rem,38%)_1fr] gap-4 border-b border-navy/12 py-4">
                    <dt className="spec text-ink-soft">{r.label}</dt>
                    <dd className={`text-pretty ${r.label === "Reference" ? "tnum" : ""}`}>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <p className="mt-10 text-sm text-ink-faint">Specifications are as stated on this listing. Ask an advisor if you need a detail that is not shown.</p>
        </div>
      </div>
    </section>
  );
}
