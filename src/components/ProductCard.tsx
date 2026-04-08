import Link from "next/link";
import { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const hasImage = product.image && product.image.trim() !== "";

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group panel flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:bg-white/10"
    >
      {/* ONLY render image if it actually exists */}
      {hasImage && (
        <div className="aspect-[4/3] w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-tight">
            {product.name}
          </h3>
          {product.price && (
            <span className="shrink-0 text-sm font-semibold text-[var(--site-accent)]">
              {product.price}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-white/70">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="badge">{product.stockStatus}</span>
          {product.seasonal && <span className="badge">Seasonal</span>}
          {product.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="badge">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
