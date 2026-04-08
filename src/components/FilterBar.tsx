type Props = {
  categories: { slug: string; name: string }[];
  active?: string;
};

export function FilterBar({ categories, active = "all" }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="/shop"
        className={`badge px-4 py-2 ${active === "all" ? "bg-white/12 text-white" : ""}`}
      >
        All Products
      </a>
      {categories.map((category) => (
        <a
          key={category.slug}
          href={`/category/${category.slug}`}
          className={`badge px-4 py-2 ${active === category.slug ? "bg-white/12 text-white" : ""}`}
        >
          {category.name}
        </a>
      ))}
    </div>
  );
}
