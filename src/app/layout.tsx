import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { TabBar } from "@/components/TabBar";
import { SITE_URL } from "@/lib/format";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "HC Sneaker Lab | Walk smart", template: "%s | HC Sneaker Lab" },
  description: "Legit-checked sneakers, sneaker care, buying, selling and sourcing. A lab focused on making you walk smart.",
  openGraph: { siteName: "HC Sneaker Lab", type: "website" },
};
export const viewport: Viewport = { themeColor: "#1e2626", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <CartProvider>
          <Header />
          {children}
          <TabBar />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
