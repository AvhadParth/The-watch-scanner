import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import boutique from "../../../public/images/brand/boutique.webp";
import { site, whatsappLink } from "@/lib/site";
import { BoutiqueFilm } from "./BoutiqueFilm";
import { BoutiqueStatus } from "./BoutiqueStatus";
import { WhatsAppIcon } from "../ui/icons";

export function Boutique() {
  return (
    <section aria-labelledby="boutique-title" className="bg-ivory pb-24 lg:pb-32">
      {/* The room itself, edge to edge */}
      <div className="boutique-photo relative h-[min(92svh,56rem)] min-h-[34rem] overflow-hidden" data-header-theme="dark">
        <Image
          src={boutique}
          alt="Inside The Watch Scanner boutique at Nikki Beach: arched display niches, a sculpted fabric ceiling and the beach terrace beyond"
          fill
          sizes="100vw"
          className="object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_16_48/0.92)_0%,rgb(0_16_48/0.55)_38%,rgb(0_16_48/0.1)_62%,rgb(0_16_48/0.35)_100%)]" aria-hidden="true" />

        <div className="shell relative flex h-full flex-col justify-end pb-10 pt-[calc(var(--header-h)+2rem)] text-ivory lg:pb-14">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
            <div className="lg:col-span-7">
              <BoutiqueStatus className="spec text-ivory/90" />
              <h2 id="boutique-title" className="display mt-5 text-[clamp(2.3rem,1.3rem+2.8vw,3.9rem)]">
                See it on the wrist at Nikki Beach.
              </h2>
              <p className="measure mt-6 text-ivory/80">
                See any watch in person at our boutique on Pearl Jumeirah. Walk in, or book a private viewing and tell us which pieces you&rsquo;d like to see.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink("Hello, I'd like to book a private viewing at the Nikki Beach boutique.")} target="_blank" rel="noopener" className="btn btn-light">
                  <WhatsAppIcon /> Book a private viewing
                </a>
                <a href={site.mapsUrl} target="_blank" rel="noopener" className="btn btn-outline-light">
                  Get directions
                </a>
              </div>
            </div>
            <figure className="max-lg:hidden lg:col-span-4 lg:col-start-9">
              <BoutiqueFilm className="aspect-[16/9] rounded-[0.35rem] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]" />
              <figcaption className="spec mt-3 text-ivory/70">Inside the boutique</figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* The practical part */}
      <div className="shell">
        <dl className="grid border-b border-stone sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-stone py-7 sm:pr-6 max-lg:border-b lg:border-r lg:pr-8">
            <dt className="spec text-ink-faint">Where</dt>
            <dd className="mt-3">
              <span className="heading block text-xl">{site.address.short}</span>
              <span className="mt-1 block text-[0.9375rem] text-ink-soft">{site.address.line2}</span>
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="spec link-line mt-4 inline-flex items-center gap-1">
                Open in Maps <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div className="border-stone py-7 max-lg:border-b sm:pl-6 lg:border-r lg:px-8">
            <dt className="spec text-ink-faint">Opening hours</dt>
            <dd className="tnum mt-3 space-y-1.5">
              {site.hours.map((h) => (
                <span key={h.short} className="flex justify-between gap-4 text-[0.9375rem]">
                  <span>{h.days}</span>
                  <span className="text-ink-soft">{h.time}</span>
                </span>
              ))}
            </dd>
          </div>
          <div className="border-stone py-7 max-sm:border-b sm:pr-6 lg:border-r lg:px-8">
            <dt className="spec text-ink-faint">Call the boutique</dt>
            <dd className="mt-3">
              <a href={site.phoneHref} className="heading block text-xl hover:opacity-70">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="mt-1 block text-[0.9375rem] text-ink-soft hover:text-ink">
                {site.email}
              </a>
            </dd>
          </div>
          <div className="py-7 sm:pl-6 lg:pl-8">
            <dt className="spec text-ink-faint">WhatsApp</dt>
            <dd className="mt-3">
              <a href={whatsappLink("Hello, I have a question for the boutique.")} target="_blank" rel="noopener" className="heading block text-xl hover:opacity-70">
                {site.whatsapp}
              </a>
              <span className="mt-1 block text-[0.9375rem] text-ink-soft">Book a viewing or ask about a piece</span>
            </dd>
          </div>
        </dl>
        <BoutiqueFilm className="mt-8 aspect-[16/9] rounded-[0.35rem] lg:hidden" />
      </div>
    </section>
  );
}
