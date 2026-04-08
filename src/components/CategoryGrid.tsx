import Link from "next/link";
import { categories } from "@/lib/categories";

export function CategoryGrid() {
  return (
    <div className="grid-auto">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/category/${category.slug}`}
          className="panel rounded-3xl p-5 transition hover:-translate-y-1 hover:bg-white/10"
        >
          <div className="text-3xl">{category.icon}</div>
          <div className="mt-4 text-lg font-bold">{category.name}</div>
          <p className="mt-2 text-sm text-white/70">{category.description}</p>
          <div className="mt-4 text-sm font-semibold text-[var(--site-accent)]">
            View category →
          </div>
        </Link>
      ))}
    </div>
  );
}
