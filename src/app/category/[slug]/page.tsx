import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatNav } from "@/components/CatNav";
import { Showroom } from "@/components/Showroom";
import { getCategories, getCategory, getProducts } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCategory((await params).slug);
  return c ? { title: c.label, description: c.blurb } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();
  const [cats, products] = await Promise.all([getCategories(), getProducts({ category: slug })]);
  return (
    <>
      <CatNav categories={cats} current={slug} />
      <Showroom products={products} title={category.label} />
    </>
  );
}
