import type { Metadata } from "next";
import  { SearchBox } from "@/components/SearchBox";
import { getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage() {
  const products = await getAllProducts();
  return <SearchBox products={products} />;
}