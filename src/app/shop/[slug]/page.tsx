import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { categories } from "@/lib/categories";
import { site } from "@/lib/site";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) return notFound();

  const category = categories.find((c) => c.slug === product.category);

  return (
    <section className="container-shell py-10">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
        <ArrowLeft size={16} /> Back to shop
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="image-frame aspect-[4/3]">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="panel rounded-[2rem] p-7">
          <div className="eyebrow">{category?.name ?? "Product"}</div>
          <h1 className="section-title mt-3 font-black">{product.name}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="badge">{product.stockStatus}</span>
            {product.price ? <span className="badge">{product.price}</span> : null}
            {product.salePrice ? <span className="badge line-through">{product.salePrice}</span> : null}
          </div>
          <p className="mt-5 text-white/76">{product.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="badge">
                {tag}
              </span>
            ))}
          </div>

          {product.sections?.length ? (
            <div className="mt-8 grid gap-4">
              {product.sections.map((section) => (
                <div key={section.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h2 className="text-base font-bold">{section.title}</h2>
                  {section.description ? <p className="mt-2 text-sm text-white/72">{section.description}</p> : null}
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {section.images.map((image) => (
                      <div key={image} className="image-frame aspect-[4/3]">
                        <img src={image} alt={section.title} className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${site.contact.phoneHref}`} className="btn-primary">
              <Phone size={18} /> Call to Ask About It
            </a>
            <a href={`tel:${site.contact.phoneHref}`} className="btn-secondary">
              Check Availability
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
