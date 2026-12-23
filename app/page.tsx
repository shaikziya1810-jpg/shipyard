import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

const Reviews = dynamic(() => import("./components/Reviews"));

export const metadata: Metadata = {
  title: "ShipYard | Shop Sneakers, Audio & Gadgets",
  description:
    "Discover quality sneakers, audio products, wearables, and gadgets at ShipYard.",
};

export default function HomePage() {
  const categories = ["Sneakers", "Audio", "Wearables", "Gadgets"];

  return (
    <main>
      <nav className="navbar">
        <Link href="/" className="brand">
          Ship<span>Yard</span>.
        </Link>
        <Link href="#products" className="nav-link">
          Explore products →
        </Link>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">THE EVERYDAY GEAR STORE</span>
          <h1>
            Find your next
            <br />
            <span>favorite thing.</span>
          </h1>
          <p>
            Discover thoughtfully selected gear for your work, workouts,
            and everything in between.
          </p>
          <Link href="#products" className="hero-button">
            Explore the collection →
          </Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span>✦</span>
          <div className="hero-circle">SY</div>
          <span>✳</span>
        </div>
      </section>

      <section className="category-strip" aria-label="Product categories">
        {categories.map((category) => (
          <span className="category-pill" key={category}>
            {category}
          </span>
        ))}
      </section>

      <section className="catalog-section" id="products">
        <div className="section-head">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2 className="section-title">Explore the collection</h2>
          </div>
          <span className="section-count">{products.length} products</span>
        </div>

        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Reviews />

      <footer className="footer">
        <Link href="/" className="brand">
          Ship<span>Yard</span>.
        </Link>
        <p>Good gear. Everyday adventures.</p>
        <span>© {new Date().getFullYear()} ShipYard</span>
      </footer>
    </main>
  );
}
