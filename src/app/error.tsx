"use client";

import Link from "next/link";
import { useEffect } from "react";
import { whatsappLink } from "@/lib/site";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="grid min-h-[70svh] place-items-center px-[var(--gutter)] pb-20 pt-[calc(var(--header-h)+3rem)]">
      <div className="max-w-xl text-center">
        <h1 className="display text-5xl">This page didn’t load</h1>
        <p className="mx-auto mt-5 max-w-md text-ink-soft">Something went wrong on our side. Try again, or go back to the collection. If it keeps happening, message us and we’ll help.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            Try again
          </button>
          <Link href="/collections/shop-all" className="btn btn-outline">
            Browse all watches
          </Link>
        </div>
        <a href={whatsappLink(`Hello, a page on your site didn't load${error.digest ? ` (ref ${error.digest})` : ""}.`)} target="_blank" rel="noopener" className="link-line mt-8 inline-block text-sm">
          Message us on WhatsApp
        </a>
      </div>
    </section>
  );
}
