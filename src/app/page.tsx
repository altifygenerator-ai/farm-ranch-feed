import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { CategoryGrid } from "@/components/CategoryGrid";
import { ProductGrid } from "@/components/ProductGrid";
import { CTA } from "@/components/CTA";
import { site } from "@/lib/site";

export default function HomePage() {
  const sections = site.home.sections;

  return (
    <div>
      {/* HERO */}
      <div className="mb-20 md:mb-28">
        <Hero />
      </div>

      {sections.map((section) => {
        // ======================
        // CATEGORIES
        // ======================
        if (section.type === "categories") {
          return (
            <section
              key={section.type}
              className="container-shell mt-20 md:mt-28 space-y-6"
            >
              <SectionHeading
                eyebrow={section.eyebrow}
                title={section.title}
                description={section.description}
              />

              <div className="pt-6">
                <CategoryGrid />
              </div>
            </section>
          );
        }

        // ======================
        // PRODUCTS
        // ======================
        if (section.type === "products") {
          return (
            <section
              key={section.type}
              className="container-shell mt-20 md:mt-28 space-y-6"
            >
              <SectionHeading
                eyebrow={section.eyebrow}
                title={section.title}
                description={section.description}
              />

              <div className="pt-6">
                <ProductGrid limit={section.limit} />
              </div>
            </section>
          );
        }

        // ======================
        // STORY (FIXED + SEPARATED)
        // ======================
        if (section.type === "story") {
          return (
            <section
              key={section.type}
              className="container-shell mt-24 md:mt-32"
            >
              {/* inset wrapper = prevents visual clash */}
              <div className="px-2 md:px-6">

                <div className="panel-strong rounded-[1.5rem] p-8 md:p-12 space-y-8 mt-6">
                  
                  {/* HEADER */}
                  <div className="max-w-2xl space-y-4">
                    <SectionHeading
                      eyebrow={section.eyebrow}
                      title={section.title}
                      description={section.description}
                    />
                  </div>

                  {/* CARDS */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 pt-4">
                    {section.cards.map((card) => (
                      <div
                        key={card.title}
                        className="panel rounded-2xl p-6 space-y-3 transition hover:-translate-y-1"
                      >
                        <h3 className="text-lg font-bold">
                          {card.title}
                        </h3>
                        <p className="text-sm text-white/70">
                          {card.description}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </section>
          );
        }

        // ======================
        // CTA
        // ======================
        if (section.type === "cta") {
          return (
            <div key={section.type} className="mt-24 md:mt-32">
              <CTA />
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}