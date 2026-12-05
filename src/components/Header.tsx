"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="HC Sneaker Lab home">
      <Image src="/brand/logo.png" alt="" width={40} height={40} priority style={{ borderRadius: "50%" }} />
      <span className="logo-text">HIDDEN<small>CONCEPTS</small></span>
    </Link>
  );
} 

export function Header() {
  const { lines, setOpen } = useCart();
  return (
    <header className="header">
     
      <Logo />
      <div className="right">
        <Link href="/category/all" className="icon-btn" aria-label="Browse sneakers">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        </Link>
        <button className="icon-btn" onClick={() => setOpen(true)} aria-label={`Open bag, ${lines.length} items`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8a3 3 0 016 0" /></svg>
          {lines.length > 0 && <span className="badge">{lines.length}</span>}
        </button>
      </div>
    </header>
  );
}
