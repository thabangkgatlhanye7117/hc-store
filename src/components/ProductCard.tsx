import Link from "next/link";
import { dropDate, rand } from "@/lib/format";
import type { Product } from "@/lib/types";
import { ProductImage } from "./ProductImage";
import { Stage } from "./Stage";

export function ProductCard({ product }: { product: Product }) {
  const soon = product.status === "coming_soon";
  return (
    <Link href={`/product/${product.slug}`} className="card">
      <div className="stage-box">
        <Stage plain lit={product.status === "sold" ? 0.5 : 1}>
          <ProductImage product={product} sizes="(max-width:720px) 62vw, 280px" />
        </Stage>
        {soon && product.dropDate && <span className="drop-date">{dropDate(product.dropDate)}</span>}
        {!soon && product.status === "sold" && <span className="tag sold">SOLD</span>}
        {!soon && product.status === "available" && product.condition === "new" && Date.now() - new Date(product.createdAt).getTime() < 14 * 864e5 && <span className="tag">NEW</span>}
      </div>
      <div className="meta">
        <div className="brand">{product.brand}</div>
        <div className="name">{product.name} {product.colorway}</div>
        <div className="price">{rand(product.price)}</div>
      </div>
    </Link>
  );
}
