export type Condition = "Unworn" | "Pre-owned" | "New";

export interface ProductImage {
  src: string;
  width: number;
  height: number;
}

export interface ProductSpecs {
  brand: string | null;
  model: string | null;
  reference: string | null;
  year: string | null;
  condition: string | null;
  caseSize: string | null;
  caseMaterial: string | null;
  dial: string | null;
  movement: string | null;
  bracelet: string | null;
  waterResistance: string | null;
  functions: string | null;
  caseThickness: string | null;
  inclusions: string | null;
  warranty: string | null;
  certificate: string | null;
  delivery: string | null;
  serviceHistory: string | null;
}

export interface Product {
  id: number;
  handle: string;
  title: string;
  fullTitle: string;
  brand: string;
  brandHandle: string;
  model: string | null;
  reference: string | null;
  year: number | null;
  condition: Condition;
  conditionNote: string | null;
  price: number;
  compareAtPrice: number | null;
  available: boolean;
  variantId: number;
  variants: { id: number; title: string; price: number; available: boolean }[];
  images: ProductImage[];
  caseMaterial: string | null;
  caseSize: number | null;
  movement: string | null;
  strap: string | null;
  gender: "Men" | "Women" | null;
  officialRetailer: boolean;
  collections: string[];
  order: Record<string, number>;
  tags: string[];
  specs: ProductSpecs;
  publishedAt: string;
  createdAt: string;
}

/** The light shape sent to the browser for cards, search, cart and wishlist. */
export interface ProductSummary {
  handle: string;
  title: string;
  brand: string;
  model: string | null;
  reference: string | null;
  year: number | null;
  condition: Condition;
  conditionNote: string | null;
  price: number;
  compareAtPrice: number | null;
  available: boolean;
  variantId: number;
  caseSize: number | null;
  caseMaterial: string | null;
  officialRetailer: boolean;
  image: ProductImage | null;
  image2: ProductImage | null;
}

export interface Brand {
  handle: string;
  title: string;
  count: number;
  available: number;
  officialRetailer: boolean;
  storeCollection: boolean;
}

export interface CollectionMeta {
  handle: string;
  title: string;
  count: number;
}

export interface JournalEntry {
  title: string;
  url: string;
  published: string;
  image: string | null;
  summary: string;
  tags: string[];
}
