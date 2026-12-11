/**
 * Business facts, taken from the live site (www.thewatchscanner.com).
 * Keep this the single source for contact details, hours and policy lines.
 */
export const STORE_ORIGIN = "https://www.thewatchscanner.com";

export const site = {
  name: "The Watch Scanner",
  description:
    "Authenticated pre-owned and unworn Rolex, Patek Philippe, Audemars Piguet and more in Dubai. Prices in AED, insured UAE delivery, boutique at Nikki Beach.",
  phone: "+971 4 265 4010",
  phoneHref: "tel:+97142654010",
  whatsapp: "+971 56 566 1166",
  whatsappNumber: "971565661166",
  email: "contact@thewatchscanner.com",
  address: {
    line1: "Nikki Beach Resort, Pearl Jumeirah",
    line2: "Jumeirah 1, Dubai, UAE",
    short: "Nikki Beach, Pearl Jumeirah",
  },
  hours: [
    { days: "Monday to Saturday", short: "Mon–Sat", time: "11:00–19:00" },
    { days: "Sunday", short: "Sun", time: "13:00–18:00" },
  ],
  mapsUrl: "https://maps.app.goo.gl/JrvuisQ1AomVptZx6",
  reviewsUrl:
    "https://www.google.com/maps/place/The+Watch+Scanner/@25.2482477,55.2573797,16z/data=!4m8!3m7!1s0x3e5f43f990793191:0xf9d398545e0bf24e!8m2!3d25.2482477!4d55.2573797!9m1!1b1!16s%2Fg%2F11ldhc_tqk",
  chrono24Url: "https://www.chrono24.ae/dealer/thewatchscanner/index.htm",
  rating: { score: "5.0", count: 507 },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/thewatchscanner" },
    { label: "TikTok", href: "https://www.tiktok.com/@thewatchscanner" },
    { label: "YouTube", href: "https://www.youtube.com/@TheWatchScanner" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/thewatchscanner" },
  ],
  policies: [
    { label: "Privacy policy", href: `${STORE_ORIGIN}/policies/privacy-policy` },
    { label: "Refund policy", href: `${STORE_ORIGIN}/policies/refund-policy` },
    { label: "Terms of service", href: `${STORE_ORIGIN}/policies/terms-of-service` },
  ],
  /** Tabby: up to AED 15,000, four interest-free payments (live-site FAQ). */
  tabbyLimit: 15000,
  /** Emirates Skywards: 1 mile per AED 3 (live-site FAQ). */
  skywardsPerAed: 3,
};

/** "Brands we buy", as listed on the live sell-your-watch page. */
export const BRANDS_WE_BUY = [
  "Rolex",
  "Audemars Piguet",
  "Patek Philippe",
  "Cartier",
  "Vacheron Constantin",
  "Hublot",
  "Tudor",
  "Breitling",
  "Bvlgari",
  "Chopard",
  "Valusis",
  "Valuchi",
  "Venezianico",
  "Swatch",
  "Concord",
  "Eagle Eye",
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const COUNTRIES = [
  "United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman", "Lebanon",
  "United Kingdom", "United States", "Canada", "Australia", "New Zealand", "Austria", "Belgium",
  "Czechia", "Denmark", "Finland", "France", "Germany", "Ireland", "Italy", "Netherlands",
  "Norway", "Poland", "Portugal", "Spain", "Sweden", "Switzerland", "China", "Hong Kong SAR",
  "Japan", "Malaysia", "Singapore", "South Korea",
];

export const GCC = ["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman"];
