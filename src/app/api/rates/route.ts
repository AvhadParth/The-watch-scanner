import { FALLBACK_EUR_PER_USD } from "@/lib/format";

/** Daily EUR/USD reference rate from the ECB (via Frankfurter). The AED/USD peg is fixed, so only EUR needs a live rate. */
export const revalidate = 43200;

export async function GET() {
  try {
    const res = await fetch("https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR", { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`rates ${res.status}`);
    const data = (await res.json()) as { date: string; rates: { EUR: number } };
    return Response.json({ eurPerUsd: data.rates.EUR, date: data.date, source: "ECB" });
  } catch {
    return Response.json({ eurPerUsd: FALLBACK_EUR_PER_USD, date: null, source: "fallback" });
  }
}
