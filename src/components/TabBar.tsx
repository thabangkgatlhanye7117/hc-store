"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHATSAPP_NUMBER } from "@/lib/format";
import { useCart } from "./CartProvider";

const ic = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function TabBar() {
  const path = usePathname();
  const { lines, setOpen } = useCart();
  return (
    <nav className="tabbar" aria-label="Main">
      <Link href="/" aria-current={path === "/" ? "page" : undefined}>
        <svg {...ic}><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home
      </Link>
      <Link href="/category/all" aria-current={path.startsWith("/category") || path.startsWith("/product") ? "page" : undefined}>
        <svg {...ic}><path d="M4 6h16M4 12h16M4 18h16" /></svg>Showroom
      </Link>
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi HC Sneaker Lab, I have a question.")}`} target="_blank" rel="noopener">
        <svg {...ic}><path d="M21 12a9 9 0 01-13.5 7.8L3 21l1.3-4.3A9 9 0 1121 12z" /></svg>Chat
      </a>
      <button onClick={() => setOpen(true)} aria-label="Open bag">
        <svg {...ic}><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8a3 3 0 016 0" /></svg>Bag
        {lines.length > 0 && <span className="badge">{lines.length}</span>}
      </button>
    </nav>
  );
}
