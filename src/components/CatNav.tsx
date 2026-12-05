import Link from "next/link";
import type { Category } from "@/lib/types";

export function CatNav({ categories, current }: { categories: Category[]; current?: string }) {
  return (
    <nav className="catnav" aria-label="Categories">
      {categories.map((c) => (
        <Link key={c.slug} href={`/category/${c.slug}`} className={c.slug === "coming-soon" ? "hot" : ""} aria-current={c.slug === current ? "page" : undefined}>
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
