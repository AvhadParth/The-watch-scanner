import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import boutique from "../../../public/images/brand/boutique.webp";
import tray from "../../../public/images/brand/boutique-tray.webp";
import { STORE_ORIGIN, site, whatsappLink } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BezelRing } from "@/components/ui/BezelRing";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ContactForm } from "@/components/visit/ContactForm";

export const metadata: Metadata = {
  title: "Visit the boutique at Nikki Beach, Dubai",
  description: `Ask about a watch, book a private viewing or visit The Watch Scanner boutique at ${site.address.line1}, Dubai. Open ${site.hours.map((h) => `${h.short} ${h.time}`).join(", ")}.`,
  alternates: { canonical: "/visit-us" },
};

/** Coordinates of the boutique, from its Google Maps listing. */
const COORDS = { lat: 25.2482477, lng: 55.2573797 };

export default function VisitPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: site.name,
    image: `${STORE_ORIGIN}/images/brand/boutique.webp`,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", streetAddress: site.address.line1, addressLocality: "Dubai", addressCountry: "AE" },
    geo: { "@type": "GeoCoordinates", latitude: COORDS.lat, longitude: COORDS.lng },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "19:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "13:00", closes: "18:00" },
    ],
    aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.score, reviewCount: site.rating.count },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section aria-labelledby="visit-h1" className="relative overflow-clip pt-[calc(var(--header-h)+1.5rem)]">
        <div className="shell">
          <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Visit us" }]} />
          <div className="grid-12 mt-8 gap-y-12 pb-20 lg:pb-28">
            <div className="col-span-12 lg:col-span-5">
              <h1 id="visit-h1" className="display text-6xl">
                Visit or contact us
              </h1>
              <p className="measure mt-6 text-md text-ink-soft">Ask about a watch, book a viewing at the boutique or ask us anything else. An advisor replies to every message.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={whatsappLink("Hello, I'd like to book a private viewing at the boutique.")} target="_blank" rel="noopener" className="btn btn-primary">
                  <WhatsAppIcon /> Book a private viewing
                </a>
                <a href={site.mapsUrl} target="_blank" rel="noopener" className="btn btn-outline">
                  Get directions
                </a>
              </div>

              <dl className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                <div>
                  <dt className="spec flex items-center gap-2 text-ink-soft">
                    <MapPin className="size-3.5" strokeWidth={1.5} aria-hidden="true" /> Boutique
                  </dt>
                  <dd className="mt-2">
                    {site.name}
                    <br />
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </dd>
                </div>
                <div>
                  <dt className="spec text-ink-soft">Opening hours</dt>
                  <dd className="mt-2">
                    <table className="tnum w-full text-left">
                      <tbody>
                        {site.hours.map((h) => (
                          <tr key={h.days}>
                            <th scope="row" className="py-0.5 pr-4 font-normal">
                              {h.days}
                            </th>
                            <td className="py-0.5">{h.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </dd>
                </div>
                <div>
                  <dt className="spec flex items-center gap-2 text-ink-soft">
                    <WhatsAppIcon className="size-3.5" /> WhatsApp
                  </dt>
                  <dd className="mt-2">
                    <a href={whatsappLink("Hello,")} target="_blank" rel="noopener" className="link-line tnum">
                      {site.whatsapp}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="spec flex items-center gap-2 text-ink-soft">
                    <Phone className="size-3.5" strokeWidth={1.5} aria-hidden="true" /> Phone
                  </dt>
                  <dd className="mt-2">
                    <a href={site.phoneHref} className="link-line tnum">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="spec flex items-center gap-2 text-ink-soft">
                    <Mail className="size-3.5" strokeWidth={1.5} aria-hidden="true" /> Email
                  </dt>
                  <dd className="mt-2">
                    <a href={`mailto:${site.email}`} className="link-line">
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative col-span-12 lg:col-span-6 lg:col-start-7">
              <div className="arch relative aspect-[4/5] w-full">
                <Image
                  src={boutique}
                  alt="Inside The Watch Scanner boutique at Nikki Beach: arched display niches, a sculpted fabric ceiling and the beach terrace beyond"
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              {/* The location read as an instrument: real coordinates inside the bezel */}
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener"
                className="group absolute -bottom-10 -left-4 grid size-44 place-items-center rounded-full bg-navy text-ivory shadow-[0_30px_50px_-20px_rgb(0_16_48/0.6)] sm:-left-10 sm:size-52"
                aria-label="Open the boutique location in Google Maps"
              >
                <BezelRing tone="light" className="absolute inset-2 transition-transform duration-[1.6s] ease-[var(--ease-out-quint)] group-hover:rotate-[30deg]" />
                <span className="tnum relative text-center text-xs leading-relaxed">
                  <span className="block text-ivory/60">Nikki Beach</span>
                  {COORDS.lat.toFixed(4)}° N
                  <br />
                  {COORDS.lng.toFixed(4)}° E
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="message-title" className="bg-mist py-20 lg:py-28">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="message-title" className="display text-4xl">
              Send a message
            </h2>
            <p className="measure mt-5 text-ink-soft">An advisor will reply by email. For a quicker answer, message us on WhatsApp.</p>
            <div className="relative mt-10 hidden aspect-[4/5] w-3/4 overflow-hidden rounded-[0.5rem] lg:block">
              <Image src={tray} alt="Watches presented on a navy tray beside a Watch Scanner bag in the boutique" fill sizes="20vw" className="object-cover" />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
