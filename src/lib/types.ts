export type ProductStatus = "available" | "sold" | "coming_soon";
export type Condition = "new" | "pre-owned";

export interface SizeStock {
  /** UK size label, e.g. "8" or "8.5" */
  size: string;
  /** units available. Resale pairs are usually 1 */
  stock: number;
}

export interface Product {
  /** Tenant id. Every row carries it so this can become multi-tenant later */
  storeId: string;
  id: string;
  slug: string;
  brand: string;
  name: string;
  colorway: string;
  /** Rand, whole number */
  price: number;
  condition: Condition;
  /** e.g. "9/10" for pre-owned */
  grade?: string;
  status: ProductStatus;
  /** ISO date, only for coming_soon */
  dropDate?: string;
  /** Category slugs this product appears under (besides "all") */
  categories: string[];
  sizes: SizeStock[];
  description: string;
  /** Real photos: transparent cut-outs in /public/products. Leave empty to use the placeholder art */
  images: string[];
  /** Only used by the placeholder art */
  art: { body: string; sole: string; accent: string };
  createdAt: string;
}

export interface Category {
  slug: string;
  label: string;
  blurb: string;
}

export interface CartLine {
  productId: string;
  slug: string;
  brand: string;
  name: string;
  size: string;
  price: number;
  image?: string;
  art: Product["art"];
}

export interface Order {
  ref: string;
  lines: CartLine[];
  total: number;
  createdAt: string;
}
