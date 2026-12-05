export interface HeroTile {
  href: string;
  image: string;      // path inside /public, e.g. /hero/hero-1.jpg
  alt: string;
  label: string;      // small caps, top left
  tagline: string;    // big line, bottom left
  wide?: boolean;     // full-width tile. The others sit two per row
}

export const heroTiles: HeroTile[] = [
  { href: "/category/new-in", image: "/hero/hero-1.webp", alt: "Fresh pair unboxed", label: "New in the lab", tagline: "", wide: true },
  { href: "/category/adidas", image: "/hero/hero-2.webp", alt: "Wales Bonner Samba pair", label: "Adidas", tagline: "Rare drops, sourced." },
  { href: "/category/all", image: "/hero/hero-3.webp", alt: "Lacing up Off-White", label: "", tagline: "" },
  { href: "/category/jordan", image: "/hero/hero-4.webp", alt: "Jordan mural", label: "Jordan", tagline: "Built on heat.", wide: true },
  { href: "/category/jordan", image: "/hero/hero-5.webp", alt: "Purple Jordan 5", label: "Jordan 5", tagline: "" },
  { href: "/category/adidas", image: "/hero/hero-6.webp", alt: "Wales Bonner close-up", label: "Wales Bonner", tagline: "Every detail checked." },
];