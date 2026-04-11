import { notFound } from "next/navigation";
import { categories } from "@/lib/categories";
import { getCategoryProducts } from "@/lib/products";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { FilterBar } from "@/components/FilterBar";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const category = categories.find((c) => c.slug === slug);
  if (!category) return notFound();

  const items = getCategoryProducts(category.slug);

  return (
    <section className="container-shell py-10">
      <SectionHeading
        eyebrow="Category"
        title={category.name}
        description={category.description}
      />
      <div className="mt-8">
        <FilterBar categories={categories} active={category.slug} />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.length ? (
          items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))
        ) : (
          <div className="panel rounded-3xl p-6">No items yet.</div>
        )}
      </div>
    </section>
  );
}