import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/BuyBox";
import { ProductImage } from "@/components/ProductImage";
import { Stage } from "@/components/Stage";
import { getProduct, getProducts } from "@/lib/catalog";
import { SITE_URL, dropDate, rand } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const [a, b] = await Promise.all([getProducts(), getProducts({ category: "coming-soon" })]);
  return [...a, ...b].map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p) return {};
  return { title: `${p.brand} ${p.name} ${p.colorway}`, description: `${p.brand} ${p.name} ${p.colorway}, ${rand(p.price)}. ${p.description}` };
}

export default async function ProductPage({ params }: Props) {
  const p = await getProduct((await params).slug);
  if (!p) notFound();

  const ld = {
    "@context": "https://schema.org", "@type": "Product",
    name: `${p.brand} ${p.name} ${p.colorway}`, brand: { "@type": "Brand", name: p.brand },
    description: p.description,
    offers: {
      "@type": "Offer", priceCurrency: "ZAR", price: p.price, url: `${SITE_URL}/product/${p.slug}`,
      itemCondition: p.condition === "new" ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition",
      availability: p.status === "available" ? "https://schema.org/InStock" : p.status === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/PreOrder",
    },
  };

  return (
    <main className="wrap pdp" style={{ paddingTop: 12 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/category/all" className="link-u" style={{ display: "inline-block", padding: "8px 0" }}>← Back to the showroom</Link>
      <div className="pdp-grid">
        <div className="pdp-stage">
          <Stage lit={p.status === "sold" ? 0.45 : 1}><ProductImage product={p} priority sizes="(max-width:720px) 100vw, 560px" /></Stage>
        </div>
        <div>
          <div className="brand">{p.brand}</div>
          <h1>{p.name}</h1>
          <div className="sub" style={{ color: "var(--ink-dim)", marginTop: 2 }}>{p.colorway}</div>
          <div className="price">{rand(p.price)}</div>
          <div className="facts">
            <span className="fact">{p.condition === "new" ? "Brand new" : `Pre-owned ${p.grade ?? ""}`}</span>
            <span className="fact">Legit checked</span>
            {p.status === "coming_soon" && p.dropDate && <span className="fact">Drops {dropDate(p.dropDate)}</span>}
            {p.status === "sold" && <span className="fact">Sold</span>}
          </div>
          <p>{p.description}</p>
          <div className="buybar"><BuyBox product={p} /></div>
          <div className="trust">
            <div>Authenticity checked by HC before it reaches you</div>
            <div>Order on WhatsApp, we confirm size and delivery</div>
            <div>Can't find your size? We source it</div>
          </div>
        </div>
      </div>
    </main>
  );
}
