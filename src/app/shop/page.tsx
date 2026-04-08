import { SectionHeading } from "@/components/SectionHeading";
import { ProductGrid } from "@/components/ProductGrid";
import { categories } from "@/lib/categories";
import { FilterBar } from "@/components/FilterBar";
import { site } from "@/lib/site";

export default function ShopPage() {
  return (
    <section className="container-shell py-10">
      <SectionHeading
        eyebrow="Shop"
        title="Products ready for display, updates, and future checkout."
        description="This page can later connect to inventory, a cart, or simple call-to-order flow."
      />
      <div className="mt-8">
        <FilterBar categories={categories} active="all" />
      </div>
      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/72">
        {site.contact.phone} • {site.contact.address}
      </div>
      <div className="mt-8">
        <ProductGrid />
      </div>
    </section>
  );
}
