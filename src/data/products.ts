import type { Category, Product } from "@/lib/types";

// SAMPLE DATA. Replace with HC's real stock (or point lib/catalog.ts at a database).
const S = (sizes: Array<[string, number]>) => sizes.map(([size, stock]) => ({ size, stock }));

// Only used when a product has no photo (images: []). Real photos ignore it.
const NO_ART = { body: "#d9dcdc", sole: "#b8bdbd", accent: "#8a9292" };

export const STORE_ID = "hc";

export const categories: Category[] = [
  { slug: "all", label: "All Sneakers", blurb: "Everything on the wall right now." },
  { slug: "new-in", label: "New In", blurb: "Just landed in the lab." },
  { slug: "jordan", label: "Jordan", blurb: "Jumpman, all the heat." },
  { slug: "nike", label: "Nike", blurb: "Dunks, Air Max and more." },
  { slug: "adidas", label: "Adidas", blurb: "Three stripes, terrace classics." },
  { slug: "new-balance", label: "New Balance", blurb: "Dad shoes done right." },
  { slug: "coming-soon", label: "Coming Soon", blurb: "Locked in and arriving soon." },
];

export const products: Product[] = [
  {
    storeId: STORE_ID, id: "p1", slug: "air-jordan-1-high-og-university-blue", brand: "Jordan", name: "Air Jordan 1 High OG",
    colorway: "University Blue", price: 4999, condition: "new", status: "available",
    categories: ["jordan", "new-in"], sizes: S([["7", 1], ["8", 1], ["9", 1], ["10", 1]]),
    description: "Legit-checked pair, deadstock with original box.",
    images: ["/products/jordan-1.webp"], art: NO_ART, createdAt: "2026-12-05",
  },
  {
    storeId: STORE_ID, id: "p2", slug: "nike-sb-dunk-low-jarritos", brand: "Nike", name: "SB Dunk Low",
    colorway: "Jarritos", price: 7999, condition: "new", status: "available",
    categories: ["nike", "new-in"], sizes: S([["8", 1], ["9", 1]]),
    description: "Hemp canvas collab. Hard to find, legit-checked.",
    images: ["/products/dunk-2.webp"], art: NO_ART, createdAt: "2026-12-04",
  },
  {
    storeId: STORE_ID, id: "p3", slug: "adidas-yeezy-slide-azure", brand: "Adidas", name: "Yeezy Slide",
    colorway: "Azure", price: 2499, condition: "new", status: "available",
    categories: ["adidas", "new-in"], sizes: S([["7", 1], ["8", 2], ["9", 2], ["10", 1], ["11", 1]]),
    description: "Moulded foam slide, brand new.",
    images: ["/products/yeezy-slide.webp"], art: NO_ART, createdAt: "2026-12-03",
  },
  {
    storeId: STORE_ID, id: "p4", slug: "adidas-yeezy-boost-700-inertia", brand: "Adidas", name: "Yeezy Boost 700",
    colorway: "Inertia", price: 5499, condition: "pre-owned", grade: "8/10", status: "sold",
    categories: ["adidas"], sizes: S([["9", 0]]),
    description: "Sold. Ask us to source your size.",
    images: ["/products/yeezy.webp"], art: NO_ART, createdAt: "2026-11-20",
  },
  {
    storeId: STORE_ID, id: "p5", slug: "nike-dunk-low-grey-fog", brand: "Nike", name: "Dunk Low",
    colorway: "Grey Fog", price: 2799, condition: "new", status: "available",
    categories: ["nike"], sizes: S([["6", 1], ["8", 1], ["9", 1], ["10", 1]]),
    description: "Clean two-tone daily pair. Sealed and legit-checked.",
    images: ["/products/nike-dunk.webp"], art: NO_ART, createdAt: "2026-11-28",
  },
  {
    storeId: STORE_ID, id: "p6", slug: "new-balance-9060-baby-blue", brand: "New Balance", name: "9060",
    colorway: "Baby Blue", price: 3499, condition: "new", status: "available",
    categories: ["new-balance", "new-in"], sizes: S([["7", 1], ["8", 1], ["9", 1], ["11", 1]]),
    description: "Chunky suede and mesh runner, brand new in box.",
    images: ["/products/new-balance.webp"], art: NO_ART, createdAt: "2026-12-02",
  },
  {
    storeId: STORE_ID, id: "p7", slug: "on-cloudmonster-2-black", brand: "On", name: "Cloudmonster 2",
    colorway: "Black / White", price: 3999, condition: "new", status: "coming_soon", dropDate: "2026-12-09",
    categories: ["coming-soon"], sizes: S([["8", 1], ["9", 1], ["10", 1]]),
    description: "Landing next week. Message us to reserve your size.",
    images: ["/products/on-running.webp"], art: NO_ART, createdAt: "2026-12-04",
  },
  {
    storeId: STORE_ID, id: "p8", slug: "new-balance-1906r-silver-metallic", brand: "New Balance", name: "1906R",
    colorway: "Silver Metallic", price: 3299, condition: "new", status: "coming_soon", dropDate: "2026-12-12",
    categories: ["coming-soon"], sizes: S([["7", 1], ["8", 1], ["9", 1]]),
    description: "Limited pair, arriving soon.",
    images: ["/products/new-balance-2.webp"], art: NO_ART, createdAt: "2026-12-04",
  },
];