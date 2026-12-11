import Link from "next/link";
import { Plus } from "lucide-react";

export const FAQ = [
  { q: "Can I buy a Rolex in Dubai without a waiting list?", a: "Yes. The Watch Scanner sells unworn and pre-owned Rolex watches in Dubai that are in stock and ready to buy now, with no waiting list, including the Submariner, Daytona, GMT-Master II and Datejust. Every listing shows the reference and condition, with the price or, for rarer pieces, a price on request by WhatsApp.", link: ["Shop Rolex", "/collections/rolex"] },
  { q: "How do I know a pre-owned watch from The Watch Scanner is genuine?", a: "Every watch passes a six-point inspection by our in-house watchmakers in Dubai before it is listed, covering the movement, case, bracelet and papers. Each listing then states the reference, year, condition and what is included. The Watch Scanner is also a Chrono24 Trusted Seller.", link: ["How we authenticate", "/services#authentication"] },
  { q: "How do I sell or trade in my watch in Dubai?", a: "Send a few photos and the reference of your watch on WhatsApp and you get a valuation within 24 hours. You can sell it outright, consign it, or trade it in against a watch from our stock, and you are paid as soon as we agree a price.", link: ["Sell your watch", "/sell-your-watch"] },
  { q: "Can I pay for a luxury watch in instalments?", a: "Yes. Tabby splits eligible purchases of up to AED 15,000 into four interest-free payments. For any watch you can also pay by Visa, Mastercard or American Express." },
  { q: "Do you deliver outside the UAE?", a: "Yes. We deliver from Dubai across the UAE, to the GCC and worldwide, and every delivery is fully insured." },
  { q: "Do I earn Emirates Skywards Miles when I buy a watch?", a: "Yes. Emirates Skywards members earn 1 Skywards Mile for every AED 3 spent with us, online or at the boutique. Platinum and Gold members get preferred rates." },
  { q: "Where is the boutique, and when is it open?", a: "The boutique is at Nikki Beach Resort & Spa Dubai on Pearl Jumeirah. It is open Monday to Saturday from 11:00 to 19:00 and on Sunday from 13:00 to 18:00. You can walk in, or book a private viewing on WhatsApp.", link: ["Plan your visit", "/visit-us"] },
];

export function Faq() {
  return (
    <section id="questions" aria-labelledby="faq-title" className="border-t border-stone py-24 lg:py-32">
      <div className="shell grid-12 gap-y-10">
        <h2 id="faq-title" className="display col-span-12 text-4xl lg:col-span-4">
          Buying a watch in Dubai, answered.
        </h2>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-stone">
              <summary className="flex items-start justify-between gap-6 py-6 text-lg font-medium">
                {f.q}
                <Plus className="chev mt-1 size-5 flex-none" strokeWidth={1.3} aria-hidden="true" />
              </summary>
              <div className="measure pb-7 text-ink-soft">
                <p>{f.a}</p>
                {f.link && (
                  <Link href={f.link[1]} className="spec link-line mt-4 inline-block text-ink">
                    {f.link[0]}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
