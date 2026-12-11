import type { Metadata } from "next";
import Link from "next/link";
import { journal } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { TOPICS, excerpt, topicOf } from "@/lib/journal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShopifyImage } from "@/components/ui/ShopifyImage";

export const metadata: Metadata = {
  title: "The Journal: watch buying guides, prices and brand stories",
  description: "Buying guides, current prices, watch education and brand stories from The Watch Scanner team in Dubai.",
  alternates: { canonical: "/journal" },
};


type Props = { searchParams: Promise<{ topic?: string }> };

export default async function JournalPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  const active = TOPICS.find((t) => t.key === topic);
  const entries = active ? journal.filter((e) => topicOf(e).key === active.key) : journal;
  const [lead, ...rest] = entries;

  return (
    <div className="pb-24 pt-[calc(var(--header-h)+1.5rem)]">
      <div className="shell">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]} />
        <header className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b border-navy pb-6">
          <h1 className="display text-6xl">The Journal</h1>
          <p className="max-w-sm text-ink-soft">Buying guides, prices, watch education and brand stories, from our team in Dubai.</p>
        </header>

        <nav aria-label="Topics" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {[{ key: "", label: "All" }, ...TOPICS].map((t) => {
              const current = (active?.key ?? "") === t.key;
              return (
                <li key={t.key || "all"}>
                  <Link
                    href={t.key ? `/journal?topic=${t.key}` : "/journal"}
                    aria-current={current ? "page" : undefined}
                    className={`inline-block rounded-full border px-4 py-2 text-sm transition-colors ${current ? "border-navy bg-navy text-ivory" : "border-navy/20 hover:border-navy"}`}
                  >
                    {t.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {lead && (
          <article className="group mt-12 grid gap-8 lg:grid-cols-12">
            <a href={lead.url} className="relative block aspect-[16/10] overflow-hidden rounded-[0.35rem] bg-sand lg:col-span-7">
              {lead.image && (
                <ShopifyImage src={lead.image} alt="" fill preload sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]" />
              )}
            </a>
            <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
              <p className="spec text-ink-soft">
                {topicOf(lead).label}, {formatDate(lead.published)}
              </p>
              <h2 className="heading mt-3 text-[clamp(1.6rem,1rem+1.3vw,2.4rem)] leading-tight text-balance">
                <a href={lead.url} className="hover:underline hover:decoration-1 hover:underline-offset-8">
                  {lead.title}
                </a>
              </h2>
              <p className="mt-4 text-ink-soft">{excerpt(lead.summary, 220)}</p>
              <a href={lead.url} className="link-line mt-6 self-start text-sm">
                Read the article
              </a>
            </div>
          </article>
        )}

        <ul className="mt-20 grid gap-x-[var(--gutter)] gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((e, i) => (
            <li key={e.url} className={i % 7 === 0 ? "lg:col-span-2" : ""}>
              <article className="group">
                <a href={e.url} className={`relative block overflow-hidden rounded-[0.35rem] bg-sand ${i % 7 === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                  {e.image && (
                    <ShopifyImage
                      src={e.image}
                      alt=""
                      fill
                      sizes={i % 7 === 0 ? "(min-width: 1024px) 62vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"}
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
                    />
                  )}
                </a>
                <p className="spec mt-5 text-ink-soft">
                  {topicOf(e).label}, {formatDate(e.published)}
                </p>
                <h2 className="heading mt-2 text-2xl leading-snug">
                  <a href={e.url} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                    {e.title}
                  </a>
                </h2>
                {i % 7 === 0 && <p className="measure mt-3 text-ink-soft">{excerpt(e.summary)}</p>}
              </article>
            </li>
          ))}
        </ul>
        {!entries.length && <p className="mt-16 text-ink-soft">No articles in this topic yet.</p>}
      </div>
    </div>
  );
}
