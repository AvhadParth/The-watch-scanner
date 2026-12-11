import type { Product } from "./types";

/** Tidy a value from the store's spec table: fix mis-encoded dashes and stray punctuation. */
export function clean(v: string | null | undefined) {
  if (!v) return null;
  const s = v
    .replace(/‚Äì|â€“/g, "–")
    .replace(/‚Äô|â€™/g, "’")
    .replace(/\s+/g, " ")
    .replace(/\.$/, "")
    .trim();
  return s || null;
}

const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Lower-case the first letter only when it starts an ordinary word, so "AP Blue" stays as written. */
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecGroup {
  title: string;
  rows: SpecRow[];
}

/** Every spec the listing actually states, grouped. Nothing is filled in or guessed. */
export function specGroups(p: Product): SpecGroup[] {
  const s = p.specs;
  const g = (title: string, rows: [string, string | null | undefined][]): SpecGroup => ({
    title,
    rows: rows.map(([label, v]) => ({ label, value: clean(v) ?? "" })).filter((r) => r.value),
  });
  return [
    g("Identity", [
      ["Brand", p.brand],
      ["Model", s.model],
      ["Reference", s.reference ?? p.reference],
      ["Year", s.year],
      ["Condition", s.condition],
    ]),
    g("Case and dial", [
      ["Case size", s.caseSize],
      ["Case material", s.caseMaterial ? sentence(s.caseMaterial.toLowerCase()) : null],
      ["Thickness", s.caseThickness],
      ["Dial", s.dial],
      ["Water resistance", s.waterResistance],
    ]),
    g("Movement and bracelet", [
      ["Movement", s.movement],
      ["Functions", s.functions],
      ["Bracelet or strap", s.bracelet],
    ]),
    g("Included", [
      ["Box and papers", s.inclusions],
      ["Warranty", s.warranty],
      ["Certificate of authenticity", s.certificate],
      ["Service history", s.serviceHistory],
    ]),
  ].filter((grp) => grp.rows.length);
}

/**
 * A plain-language summary assembled only from the listing's own facts.
 * The store's listings carry a spec table and no written description, so this says no more than that.
 */
export function summary(p: Product) {
  const s = p.specs;
  const cond = p.condition === "Unworn" ? "an unworn" : p.condition === "Pre-owned" ? "a pre-owned" : "a new";
  const parts: string[] = [];
  const material = clean(s.caseMaterial)?.toLowerCase();
  const size = clean(s.caseSize);
  let first = `${sentence(cond)} ${p.brand} ${clean(s.model) ?? p.title}`;
  if (p.year) first += ` from ${p.year}`;
  if (size || material) first += `, ${[size, material].filter(Boolean).join(" in ")}`;
  parts.push(first + ".");
  const dial = clean(s.dial);
  const bracelet = clean(s.bracelet);
  if (dial && bracelet) parts.push(`${sentence(dial)} dial, on ${lowerFirst(bracelet)}.`);
  else if (dial) parts.push(`${sentence(dial)} dial.`);
  const inc = clean(s.inclusions);
  if (inc) parts.push(`Included: ${inc}.`);
  return parts.join(" ");
}

export const skywardsMiles = (aed: number, perAed: number) => Math.floor(aed / perAed);
