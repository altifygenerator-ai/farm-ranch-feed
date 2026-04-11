import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export default function AboutPage() {
  return (
    <section className="container-shell mt-20 md:mt-28">
      <SectionHeading
        eyebrow={site.about.eyebrow}
        title={site.about.title}
        description={site.about.description}
      />
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="panel rounded-[2rem] p-7">
          {site.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-white/75 not-italic">
              {paragraph}
            </p>
          ))}
          <div className="mt-6 grid gap-3">
            {site.about.bullets.map((bullet) => (
              <div key={bullet} className="badge w-fit px-4 py-2">
                {bullet}
              </div>
            ))}
          </div>
        </div>
        <div className="image-frame min-h-[320px]">
          <img src={site.about.image} alt={`${site.brand.name} store and greenhouse scene`} className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
