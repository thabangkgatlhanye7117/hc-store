"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartLine, Product } from "@/lib/types";

interface CartCtx {
  lines: CartLine[];
  total: number;
  open: boolean;
  setOpen(v: boolean): void;
  add(product: Product, size: string): void;
  remove(productId: string, size: string): void;
  clear(): void;
}
const Ctx = createContext<CartCtx | null>(null);
const KEY = "hc-bag-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines, ready]);

  const add = useCallback((p: Product, size: string) => {
    setLines((cur) => {
      const stock = p.sizes.find((s) => s.size === size)?.stock ?? 0;
      const have = cur.filter((l) => l.productId === p.id && l.size === size).length;
      if (have >= stock) return cur; // one-off stock: can't add more than exist
      return [...cur, { productId: p.id, slug: p.slug, brand: p.brand, name: p.name, size, price: p.price, image: p.images[0], art: p.art }];
    });
    setOpen(true);
  }, []);
  const remove = useCallback((id: string, size: string) => {
    setLines((cur) => {
      const i = cur.findIndex((l) => l.productId === id && l.size === size);
      return i < 0 ? cur : cur.filter((_, k) => k !== i);
    });
  }, []);
  const clear = useCallback(() => setLines([]), []);
  const total = useMemo(() => lines.reduce((s, l) => s + l.price, 0), [lines]);

  return <Ctx.Provider value={{ lines, total, open, setOpen, add, remove, clear }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
