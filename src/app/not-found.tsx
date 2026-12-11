import Link from "next/link";
import { BezelRing } from "@/components/ui/BezelRing";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-clip px-[var(--gutter)] pb-20 pt-[calc(var(--header-h)+3rem)]">
      <BezelRing tone="dark" numerals className="pointer-events-none absolute left-1/2 top-1/2 w-[min(46rem,120vw)] -translate-x-1/2 -translate-y-1/2 opacity-25" />
      <div className="relative max-w-xl text-center">
        <p className="tnum spec text-ink-soft">404</p>
        <h1 className="display mt-4 text-5xl">This page isn’t here</h1>
        <p className="mx-auto mt-5 max-w-md text-ink-soft">
          The link may be old, or the watch may have sold. Search the collection, or tell us what you’re looking for and we’ll try to find it.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/collections/shop-all" className="btn btn-primary">
            Browse all watches
          </Link>
          <a href={whatsappLink("Hello, I'm looking for a watch.")} target="_blank" rel="noopener" className="btn btn-outline">
            <WhatsAppIcon /> Ask us to find it
          </a>
        </div>
      </div>
    </section>
  );
}
