"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { site } from "@/lib/site";

/* Google reviews as published on the live site. Quotes are verbatim; where a review goes on, it is cut at a full sentence and marked with an ellipsis. */
const REVIEWS: { name: string; text: string; trimmed?: boolean }[] = [
  { name: "Kevin Pham", text: "I’d been looking for my dream watch for years. Filippo, Hadi, and Khaled at The Watch Scanner found it for me in a matter of hours. I still can’t believe how fast they made it happen.", trimmed: true },
  { name: "Jasper Pelayo", text: "Thank you for the good deal! 🤝" },
  { name: "Alan Higgins", text: "Just back from the team at Watch Scanner in Nicki Beach. A massive thank you to Khaled, Nikola and the team for making my first Rolex purchase so memorable.", trimmed: true },
  { name: "Hakob Martirosyan", text: "Excellent service at The Watch Scanner! The guys got me the exact model I was looking for in very short time" },
  { name: "Omar Hamada", text: "An exceptional experience from start to finish. I recently purchased a watch from Watch Scanner, and I genuinely couldn’t be happier.", trimmed: true },
  { name: "Daniella General", text: "Sold patek watch with thenm with a good price 👌🏻 such a vip expi 🥰" },
];

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`tracking-[0.12em] text-[#b08a3e] ${className}`} aria-hidden="true">
      ★★★★★
    </span>
  );
}

function Card({ r }: { r: (typeof REVIEWS)[number] }) {
  return (
    <figure className="flex h-full w-[min(82vw,21rem)] flex-col rounded-[0.5rem] border border-stone bg-white p-5">
      <figcaption className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-[0.875rem] text-ivory" aria-hidden="true">
          {r.name[0]}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[0.9375rem] font-medium">{r.name}</span>
          <span className="flex items-center gap-2 text-[0.75rem] text-ink-faint">
            <Stars className="text-[0.75rem]" />
            <span className="sr-only">5 stars,</span> Google
          </span>
        </span>
      </figcaption>
      <blockquote className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
        {r.trimmed ? `${r.text.replace(/[.!]$/, "")}…` : r.text}
      </blockquote>
    </figure>
  );
}

export function Testimonials() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="reviews-title" className="overflow-hidden border-y border-stone bg-mist py-14 lg:py-16">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <h2 id="reviews-title" className="heading text-xl">
            Google reviews
          </h2>
          <p className="flex items-center gap-2.5 text-[0.9375rem]">
            <span className="heading text-xl">{site.rating.score}</span>
            <Stars />
            <span className="text-ink-soft">
              from <span className="tnum">{site.rating.count}</span> reviews
            </span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a href={site.reviewsUrl} target="_blank" rel="noopener" className="spec link-line">
            Read them all on Google
          </a>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="icon-btn border border-navy/20 motion-reduce:hidden"
            aria-label={paused ? "Play the reviews" : "Pause the reviews"}
          >
            {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* A slow ribbon of reviews: pauses on hover, focus or the button; a plain scroller when motion is reduced. */}
      <div className="review-ribbon mt-8" data-paused={paused}>
        <ul className="review-track" aria-label="Recent Google reviews">
          {REVIEWS.map((r) => (
            <li key={r.name}>
              <Card r={r} />
            </li>
          ))}
          {REVIEWS.map((r) => (
            <li key={`${r.name}-again`} aria-hidden="true" className="motion-reduce:hidden">
              <Card r={r} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
