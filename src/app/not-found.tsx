import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap empty">
      <h1 style={{ fontSize: 28 }}>This pair isn't on the wall</h1>
      <p>It may have sold, or the link is off.</p>
      <Link className="btn primary" href="/category/all">Back to the showroom</Link>
    </main>
  );
}
