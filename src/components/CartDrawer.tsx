"use client";
import { useState } from "react";
import { getCheckoutProvider, newOrderRef } from "@/lib/checkout";
import { rand } from "@/lib/format";
import { SneakerArt } from "./SneakerArt";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { lines, total, open, setOpen, remove } = useCart();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const provider = getCheckoutProvider();

  async function go() {
    setBusy(true); setErr("");
    const res = await provider.checkout({ ref: newOrderRef(), lines, total, createdAt: new Date().toISOString() });
    setBusy(false);
    if (res.kind === "redirect") window.location.href = res.url;
    else setErr(res.message);
  }

  return (
    <>
      <div className="scrim" data-open={open} onClick={() => setOpen(false)} />
      <aside className="drawer" data-open={open} aria-hidden={!open} aria-label="Your bag" role="dialog">
        <header>
          <h2>Your bag</h2>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close bag">✕</button>
        </header>
        <div className="items">
          {lines.length === 0 && <p className="empty">Your bag is empty.</p>}
          {lines.map((l, i) => (
            <div className="line-item" key={l.productId + l.size + i}>
              <div className="thumb"><SneakerArt art={l.art} /></div>
              <div>
                <div className="t">{l.name.startsWith(l.brand) ? l.name : `${l.brand} ${l.name}`}</div>
                <div className="s">UK {l.size}</div>
                <button className="rm" onClick={() => remove(l.productId, l.size)}>Remove</button>
              </div>
              <div style={{ fontWeight: 800 }}>{rand(l.price)}</div>
            </div>
          ))}
        </div>
        {lines.length > 0 && (
          <footer>
            <div className="total"><span>Total</span><span>{rand(total)}</span></div>
            <button className="btn primary block" disabled={busy} onClick={go}>{provider.label}</button>
            {err ? <p className="note" style={{ color: "#ff8b7a" }}>{err}</p> : <p className="note">{provider.hint}</p>}
          </footer>
        )}
      </aside>
    </>
  );
}
