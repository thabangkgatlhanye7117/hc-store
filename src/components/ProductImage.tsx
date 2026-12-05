import Image from "next/image";
import type { Product } from "@/lib/types";
import { SneakerArt } from "./SneakerArt";

export function ProductImage({ product, priority = false, sizes = "(max-width:720px) 90vw, 500px" }: { product: Pick<Product, "images" | "art" | "brand" | "name">; priority?: boolean; sizes?: string }) {
  const title = `${product.brand} ${product.name}`;
  if (product.images[0]) {
    return (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
       <Image src={product.images[0]} alt={title} fill sizes={sizes} priority={priority} style={{ objectFit: "contain", objectPosition: "center" }} />
      </div>
    );
  }
  return <SneakerArt art={product.art} title={title} />;
}
