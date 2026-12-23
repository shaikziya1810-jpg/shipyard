// app/components/ProductCard.tsx
import Link from "next/link";
import Image from "next/image";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art" style={{ background: product.accent }}>
        <Image
          src={`/shipyard${product.image}`}
          alt={product.name}
          width={400}
          height={300}
          sizes="(max-width: 768px) 100vw, 33vw"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}