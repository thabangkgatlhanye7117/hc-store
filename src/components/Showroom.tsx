"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { rand } from "@/lib/format";
import type { Product } from "@/lib/types";
import { BuyBox } from "./BuyBox";
import { ProductImage } from "./ProductImage";
import { Stage } from "./Stage";

export function Showroom({ products, title }: { products: Product[]; title: string }) {
  const [size, setSize] = useState<string>("");
  const [litId, setLitId] = useState<string>(products[0]?.id ?? "");
  const [reduce, setReduce] = useState(false);
  const refs = useRef(new Map<string, HTMLElement>());

  const sizes = useMemo(() => {
    const set = new Set<number>();
    products.forEach((p) => p.status === "available" && p.sizes.forEach((s) => s.stock > 0 && set.add(parseFloat(s.size))));
    return [...set].sort((a, b) => a - b).map(String);
  }, [products]);

  const shown = useMemo(
    () => (size ? products.filter((p) => p.sizes.some((s) => s.size === size && s.stock > 0)) : products),
    [products, size],
  );

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Light switches on for the shoe that is most in view
  useEffect(() => {
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set((e.target as HTMLElement).dataset.id!, e.intersectionRatio));
        let best = "", max = 0.3;
        ratios.forEach((r, id) => { if (r > max) { max = r; best = id; } });
        if (best) setLitId(best);
      },
      { threshold: [0, 0.25, 0.4, 0.55, 0.7, 0.85, 1] },
    );
    refs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [shown]);

  return (
    <>
      <div className="showroom-top">
        <h1>{title}<span className="count">{shown.length} pairs</span></h1>
        {sizes.length > 0 && (
          <div className="size-filter" role="group" aria-label="Filter by UK size">
            <button className="chip" aria-pressed={size === ""} onClick={() => setSize("")}>All</button>
            {sizes.map((s) => (
              <button key={s} className="chip" aria-pressed={size === s} onClick={() => setSize(size === s ? "" : s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <div className="showroom">
        {shown.length === 0 && <p className="empty">Nothing on the wall in that size right now. Message us and we'll source it.</p>}
        {shown.map((p, i) => (
          <section key={p.id} className="shelf-screen" data-id={p.id}
            ref={(el) => { if (el) refs.current.set(p.id, el); else refs.current.delete(p.id); }}
            aria-label={`${p.brand} ${p.name}`}>
            <div className="shelf-art">
              <Link href={`/product/${p.slug}`} aria-label={`View ${p.brand} ${p.name}`} style={{ position: "absolute", inset: 0, zIndex: 2 }} />
              <Stage className="tall" lit={reduce || litId === p.id ? (p.status === "sold" ? 0.45 : 1) : 0}>
                <ProductImage product={p} priority={i === 0} />
              </Stage>
              {p.status === "sold" && <span className="tag sold">SOLD</span>}
            </div>
            <div className="shelf-info">
              <div className="row">
                <div>
                  <div className="brand">{p.brand} · {p.condition === "new" ? "New" : `Pre-owned ${p.grade ?? ""}`}</div>
                  <h2>{p.name}</h2>
                  <div className="sub">{p.colorway}</div>
                </div>
                <div className="price">{rand(p.price)}</div>
              </div>
              <div style={{ marginTop: 12 }}><BuyBox product={p} compact /></div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
