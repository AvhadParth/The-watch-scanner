import type { JournalEntry } from "./types";

/** The store's articles carry no tags, so topics are read from their titles. */
export const TOPICS = [
  { key: "brand-stories", label: "Brand stories", test: /introducing|discover the brand/i },
  { key: "prices", label: "Prices and collecting", test: /price|cost|market/i },
  { key: "buying-guides", label: "Buying guides", test: /guide|top \d|best|how to|choose|\bvs\b|picks|shortlist/i },
  { key: "education", label: "Watch education", test: /./ },
] as const;

export const topicOf = (e: JournalEntry) => TOPICS.find((t) => t.test.test(e.title))!;

export const excerpt = (s: string, n = 150) => (s.length > n ? `${s.slice(0, n).replace(/\s+\S*$/, "")}…` : s);

const STOP = /^(top|best|the|how|is|are|a|an|\d+)$/i;
/** Newest first, but never two stories about the same house in a row of picks. */
export function pickVaried(entries: JournalEntry[], n: number) {
  const seen = new Set<string>();
  const out: JournalEntry[] = [];
  for (const e of entries) {
    const key = e.title.split(/\s+/).find((w) => !STOP.test(w))?.toLowerCase() ?? e.url;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(e);
    if (out.length === n) break;
  }
  return out;
}
