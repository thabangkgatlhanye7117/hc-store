"use client";
import { useState } from "react";
import { waLink } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";

export function BuyBox({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { add, lines } = useCart();
  const [size, setSize] = useState<string>("");
  const inBag = (s: string) => lines.filter((l) => l.productId === product.id && l.size === s).length;
  const left = (s: string, stock: number) => stock - inBag(s);

  if (product.status === "sold") {
    return (
      <a className="btn block" target="_blank" rel="noopener"
        href={waLink(`Hi HC, the ${product.brand} ${product.name} ${product.colorway} is sold. Can you source my size?`)}>
        Sold. Ask us to source it
      </a>
    );
  }
  if (product.status === "coming_soon") {
    return (
      <a className="btn primary block" target="_blank" rel="noopener"
        href={waLink(`Hi HC, I'd like to reserve the ${product.brand} ${product.name} ${product.colorway} when it drops.`)}>
        Reserve on WhatsApp
      </a>
    );
  }
  return (
    <div className="buybox">
      <div className="label-sm" id={`sz-${product.id}-${compact ? "c" : "f"}`}>Select size (UK)</div>
      <div className="sizes" role="radiogroup" aria-labelledby={`sz-${product.id}-${compact ? "c" : "f"}`}>
        {product.sizes.map((s) => (
          <button key={s.size} className="chip" role="radio" aria-checked={size === s.size}
            disabled={left(s.size, s.stock) <= 0} onClick={() => setSize(s.size)}>
            {s.size}
          </button>
        ))}
      </div>
      <button className="btn primary block" disabled={!size} onClick={() => { add(product, size); setSize(""); }}>
        {size ? `Add UK ${size} to bag` : "Choose a size"}
      </button>
    </div>
  );
}
