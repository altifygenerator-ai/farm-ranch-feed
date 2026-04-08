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
      <Hero />

      {sections.map((section) => {
        if (section.type === "categories") {
          return (
            <section key={section.type} className="container-shell mt-10">
              <SectionHeading
                eyebrow={section.eyebrow}
                title={section.title}
                description={section.description}
              />
              <div className="mt-8">
                <CategoryGrid />
              </div>
            </section>
          );
        }

        {section.type === "products" ? (
  <section key={section.type} className="container-shell mt-14">
    <SectionHeading
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
    />
    <div className="mt-8">
      <ProductGrid limit={section.limit} />
    </div>
  </section>
) : null}

        if (section.type === "story") {
          return (
            <section key={section.type} className="container-shell mt-14">
              <div className="panel rounded-[2rem] p-8 md:p-10">
                <SectionHeading
                  eyebrow={section.eyebrow}
                  title={section.title}
                  description={section.description}
                />
                <div className="mt-8 grid gap-6 lg:grid-cols-3">
                  {section.cards.map((card) => (
                    <div key={card.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                      <h3 className="text-lg font-bold">{card.title}</h3>
                      <p className="mt-2 text-sm text-white/72">{card.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "cta") {
          return <CTA key={section.type} />;
        }

        return null;
      })}
    </div>
  );
}
