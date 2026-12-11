import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { JournalEntry } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { TOPICS, excerpt, topicOf } from "@/lib/journal";

export function Journal({ entries }: { entries: JournalEntry[] }) {
  const [lead, ...rest] = entries;
  if (!lead) return null;
  const cards = rest.slice(0, 3);
  const index = rest.slice(3, 6);

  return (
    <section aria-labelledby="journal-title" className="bg-white py-24 lg:py-32">
      <div className="shell">
        {/* Masthead */}
        <header className="border-t-2 border-navy">
          <h2 id="journal-title" className="display -ml-[0.04em] pt-4 text-[clamp(3.2rem,1rem+8vw,8.5rem)] leading-[0.86] tracking-[-0.04em]">
            The Journal
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-stone py-4">
            <p className="text-[0.9375rem] text-ink-soft">Buying guides, prices and brand stories from our team in Dubai</p>
            <nav aria-label="Journal topics">
              <ul className="flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <li key={t.key}>
                    <Link
                      href={`/journal?topic=${t.key}`}
                      className="inline-block rounded-full border border-navy/20 px-4 py-1.5 text-[0.8125rem] transition-colors hover:border-navy hover:bg-navy hover:text-ivory"
                    >
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        {/* Cover story */}
        <article className="group mt-12 grid items-center gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
          <a href={lead.url} className="relative block aspect-[4/3] overflow-hidden rounded-[0.35rem] bg-sand lg:col-span-7" tabIndex={-1} aria-hidden="true">
            {lead.image && (
              <ShopifyImage
                src={lead.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
              />
            )}
          </a>
          <div className="lg:col-span-5">
            <p className="spec text-ink-soft">
              {topicOf(lead).label}, {formatDate(lead.published)}
            </p>
            <h3 className="heading mt-4 text-[clamp(1.9rem,1.2rem+1.8vw,3.1rem)] leading-[1.05]">
              <a href={lead.url} className="hover:underline hover:decoration-1 hover:underline-offset-[0.18em]">
                {lead.title}
              </a>
            </h3>
            <p className="quote mt-6 text-[1.35rem] leading-[1.4] text-ink-soft">{excerpt(lead.summary, 190)}</p>
            <a href={lead.url} className="spec link-line mt-8 inline-flex items-center gap-1">
              Read the story <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Features */}
        {cards.length > 0 && (
          <ul className="mt-16 grid gap-x-[var(--gutter)] gap-y-12 border-t border-stone pt-12 md:grid-cols-3 lg:mt-24">
            {cards.map((e) => (
              <li key={e.url}>
                <article className="group">
                  <a href={e.url} className="relative block aspect-[3/2] overflow-hidden rounded-[0.35rem] bg-sand" tabIndex={-1} aria-hidden="true">
                    {e.image && (
                      <ShopifyImage
                        src={e.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quint)] group-hover:scale-[1.04]"
                      />
                    )}
                  </a>
                  <p className="spec mt-5 text-ink-soft">{topicOf(e).label}</p>
                  <h3 className="heading mt-2 text-[1.35rem] leading-snug">
                    <a href={e.url} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                      {e.title.replace(/\s+[–-]\s+Expert Review.*$/i, "")}
                    </a>
                  </h3>
                  <p className="spec mt-3 text-ink-faint">{formatDate(e.published)}</p>
                </article>
              </li>
            ))}
          </ul>
        )}

        {/* Also worth reading */}
        {index.length > 0 && (
          <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
            <div className="lg:col-span-3">
              <h3 className="heading text-xl">Also worth reading</h3>
              <Link href="/journal" className="spec link-line mt-3 inline-block">
                All guides and stories
              </Link>
            </div>
            <ul className="border-t border-navy lg:col-span-9">
              {index.map((e) => (
                <li key={e.url} className="border-b border-stone">
                  <a href={e.url} className="group grid items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[11rem_1fr_auto]">
                    <span className="spec text-ink-soft">{topicOf(e).label}</span>
                    <span className="heading text-[clamp(1.15rem,1rem+0.5vw,1.5rem)] leading-snug transition-transform duration-500 group-hover:translate-x-2">
                      {e.title.replace(/\s+[–-]\s+Expert Review.*$/i, "")}
                    </span>
                    <ArrowUpRight className="size-4 text-ink-soft max-sm:hidden" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
