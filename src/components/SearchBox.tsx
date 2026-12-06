"use client";
import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ");

export function SearchBox({ products, initial = "" }: { products: Product[]; initial?: string }) {
  const [q, setQ] = useState(initial);

  const index = useMemo(
    () => products.map((p) => ({ p, hay: norm([p.brand, p.name, p.colorway, p.condition, ...p.categories].join(" ")) })),
    [products]
  );

  const terms = norm(q).split(" ").filter(Boolean);
  const results = terms.length ? index.filter(({ hay }) => terms.every((t) => hay.includes(t))).map(({ p }) => p) : [];

  return (
    <section className="search">
      <input
        className="search-input"
        type="search"
        autoFocus
        value={q}
        placeholder="Search brand, model, colourway…"
        onChange={(e) => {
          setQ(e.target.value);
          history.replaceState(null, "", e.target.value ? `?q=${encodeURIComponent(e.target.value)}` : "/search");
        }}
        aria-label="Search sneakers"
      />
      {terms.length === 0 && <p className="search-hint">Try “jordan”, “dunk”, “blue” or “new balance”.</p>}
      {terms.length > 0 && results.length === 0 && (
        <p className="search-hint">No pairs found for “{q}”. Message us and we’ll source it.</p>
      )}
      <div className="search-grid">
        {results.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}