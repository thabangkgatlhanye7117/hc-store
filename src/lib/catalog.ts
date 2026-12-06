import { categories, products } from "@/data/products";
import type { Category, Product } from "./types";

/**
 * Data access layer. The UI only talks to these functions.
 * To move to Postgres later, re-implement them against the database and nothing else changes.
 */
export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  return categories.find((c) => c.slug === slug);
}

export async function getProducts(opts: { category?: string } = {}): Promise<Product[]> {
  const { category = "all" } = opts;
  const list = products.filter((p) => {
    if (category === "coming-soon") return p.status === "coming_soon";
    if (p.status === "coming_soon") return false;
    return category === "all" || p.categories.includes(category);
  });
  // available first, sold last, newest first
  return list.sort((a, b) => {
    if ((a.status === "sold") !== (b.status === "sold")) return a.status === "sold" ? 1 : -1;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getComingSoon(): Promise<Product[]> {
  return getProducts({ category: "coming-soon" });
}

/** Everything, including sold and coming soon. Used by search. */
export async function getAllProducts(): Promise<Product[]> {
  return products;
}