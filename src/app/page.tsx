import Link from "next/link";
import { CatNav } from "@/components/CatNav";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { Stage } from "@/components/Stage";
import { getCategories, getComingSoon, getProducts } from "@/lib/catalog";
import { rand, waLink } from "@/lib/format";
import Image from "next/image";
import { heroTiles } from "@/data/hero";

const services = [
  { icon: "✓", title: "Legit check", text: "Send us photos or bring the pair in. We check authenticity before you buy or sell.", msg: "Hi HC, I'd like a legit check on a pair." },
  { icon: "✦", title: "Sneaker care", text: "Deep clean and restoration so your pairs look their best.", msg: "Hi HC, I'd like to book a sneaker clean." },
  { icon: "⌕", title: "Source a pair", text: "Can't find your size or grail? We hunt it down for you.", msg: "Hi HC, can you source a pair for me?" },
  { icon: "↺", title: "Sell with us", text: "Got pairs to move? We list, sell and handle the buyers.", msg: "Hi HC, I want to sell my sneakers." },
];

export default async function Home() {
  const [cats, all, soon] = await Promise.all([getCategories(), getProducts(), getComingSoon()]);
  const hero = all.find((p) => p.status === "available") ?? all[0];
  const justDropped = all.filter((p) => p.status !== "sold").slice(0, 8);
  const tiles = cats.filter((c) => ["jordan", "nike", "adidas", "new-balance"].includes(c.slug));

  return (
    <>
      <CatNav categories={cats} />
      <main className="wrap">
        <section className="section" style={{ paddingTop: 14 }} aria-label="Featured">
  <div className="hero-grid">
    {heroTiles.map((t, i) => (
      <Link key={t.image} href={t.href} className={`hero-tile${t.wide ? " wide" : ""}`}>
        <Image src={t.image} alt={t.alt} fill priority={i === 0}
          sizes={t.wide ? "(max-width:720px) 100vw, 1100px" : "(max-width:720px) 50vw, 550px"} />
        <span className="label">{t.label}</span>
        <span className="tagline">{t.tagline}</span>
      </Link>
    ))}
  </div>
</section>

        <section className="section" aria-label="Just dropped">
          <div className="section-head"><h2>Just Dropped</h2><Link href="/category/new-in" className="link-u">View All</Link></div>
          <div className="rail">{justDropped.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>

        {soon.length > 0 && (
          <section className="section" aria-label="Coming soon">
            <div className="section-head"><h2>Coming Soon</h2><Link href="/category/coming-soon" className="link-u">View All</Link></div>
            <div className="rail">{soon.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </section>
        )}

        <section className="section" aria-label="Services">
          <div className="section-head"><h2>The Lab</h2></div>
          <div className="services">
            {services.map((s) => (
              <a key={s.title} className="service" href={waLink(s.msg)} target="_blank" rel="noopener">
                <span className="dot">{s.icon}</span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="tag-line">A lab focused on making you walk smart.</div>
          <p>Sneaker care · Reselling · Legit checks · Buy, sell, source.</p>
          <p><a href="https://instagram.com/hiddenconceptssneakerlab" target="_blank" rel="noopener" className="link-u">Instagram</a></p>
          <p><a href="https://bullasoft-studio.vercel.app" target="_blank" rel="noopener" className="link-u">Powered by Bullasoft</a></p>
        
        </div>
      </footer>
    </>
  );
}
