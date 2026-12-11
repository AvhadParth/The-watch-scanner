import { site } from "@/lib/site";
import { skywardsMiles } from "@/lib/product-facts";

export function SkywardsLine({ aed }: { aed: number }) {
  const miles = skywardsMiles(aed, site.skywardsPerAed);
  if (!miles) return null;
  return <p className="tnum">Earn {miles.toLocaleString("en-AE")} Emirates Skywards Miles</p>;
}
