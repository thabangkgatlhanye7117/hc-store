import type { Category, Product } from "@/lib/types";

// SAMPLE DATA. Replace with HC's real stock (or point lib/catalog.ts at a database).
const S = (sizes: Array<[string, number]>) => sizes.map(([size, stock]) => ({ size, stock }));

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
    storeId: STORE_ID, id: "p1", slug: "air-jordan-4-military-blue", brand: "Jordan", name: "Air Jordan 4 Retro",
    colorway: "Military Blue", price: 5499, condition: "new", status: "available",
    categories: ["jordan", "new-in"], sizes: S([["7", 1], ["8", 1], ["9", 1], ["10", 1]]),
    description: "Legit-checked pair, deadstock with original box and extra laces.",
    images:  ["/products/jordan-1.webp"], art: { body: "#e9ecef", sole: "#c9ced3", accent: "#2f6fe0" }, createdAt: "2026-12-02",
  },
  {
    
    storeId: STORE_ID, id: "p2", slug: "nike-air-max-95-neon", brand: "Nike", name: "Air Max 95",
    colorway: "Neon", price: 3899, condition: "pre-owned", grade: "9/10", status: "available",
    categories: ["nike", "new-in"], sizes: S([["8", 1], ["9", 1]]),
    description: "Light wear, professionally cleaned in the lab. Fresh insoles.",
    images: ["/products/nike-dunk.webp"], art: { body: "#5b5f66", sole: "#d7dadd", accent: "#c9f31d" }, createdAt: "2026-12-01",
  },
  {
    storeId: STORE_ID, id: "p3", slug: "adidas-samba-og-white", brand: "Adidas", name: "Samba OG",
    colorway: "Cloud White", price: 2299, condition: "new", status: "available",
    categories: ["adidas"], sizes: S([["6", 1], ["7", 2], ["8", 2], ["9", 1], ["10", 1]]),
    description: "The terrace classic. Brand new in box.",
    images: ["/products/yeezy-slide.webp"], art: { body: "#f4f1ea", sole: "#d8b27a", accent: "#1d1d1d" }, createdAt: "2026-11-24",
  },
  {
    storeId: STORE_ID, id: "p4", slug: "new-balance-530-silver", brand: "New Balance", name: "530",
    colorway: "Silver Navy", price: 2099, condition: "new", status: "available",
    categories: ["new-balance"], sizes: S([["7", 1], ["8", 1], ["9", 1], ["11", 1]]),
    description: "Clean daily runner with a retro build.",
    images: ["/products/on-running.webp"], art: { body: "#c9ccd1", sole: "#eceef0", accent: "#27406e" }, createdAt: "2026-11-20",
  },
  {
    storeId: STORE_ID, id: "p5", slug: "air-jordan-1-high-chicago", brand: "Jordan", name: "Air Jordan 1 High",
    colorway: "Chicago", price: 6999, condition: "pre-owned", grade: "8/10", status: "sold",
    categories: ["jordan"], sizes: S([["9", 0]]),
    description: "Sold. Ask us to source your size.",
    images: ["/products/new-balance.webp"], art: { body: "#d62828", sole: "#f3efe6", accent: "#161616" }, createdAt: "2026-11-10",
  },
  {
    storeId: STORE_ID, id: "p6", slug: "nike-dunk-low-panda", brand: "Nike", name: "Dunk Low",
    colorway: "Panda", price: 2799, condition: "new", status: "available",
    categories: ["nike"], sizes: S([["6", 1], ["8", 1], ["9", 1], ["10", 1]]),
    description: "The one everybody asks for. Sealed and legit-checked.",
    images: ["/products/new-balance-2.webp"], art: { body: "#f5f5f5", sole: "#ececec", accent: "#141414" }, createdAt: "2026-11-28",
  },
  {
    storeId: STORE_ID, id: "p7", slug: "asics-gel-kayano-14-cream", brand: "Asics", name: "Gel-Kayano 14",
    colorway: "Cream Silver", price: 3299, condition: "new", status: "available",
    categories: ["new-in"], sizes: S([["7", 1], ["8", 1], ["9", 1]]),
    description: "Y2K runner shape, cushy and clean.",
    images: ["/products/yeezy.webp"], art: { body: "#e8e2d4", sole: "#bfc3c9", accent: "#7f8791" }, createdAt: "2026-12-03",
  },
  {
    storeId: STORE_ID, id: "p8", slug: "salomon-xt-6-black", brand: "Salomon", name: "XT-6",
    colorway: "Black Phantom", price: 4299, condition: "new", status: "coming_soon", dropDate: "2026-12-09",
    categories: ["coming-soon"], sizes: S([["8", 1], ["9", 1], ["10", 1]]),
    description: "Landing next week. Message us to reserve your size.",
    images: ["/products/dunk-2.webp"], art: { body: "#1f2124", sole: "#3a3d42", accent: "#7c828a" }, createdAt: "2026-12-04",
  },
  
];
