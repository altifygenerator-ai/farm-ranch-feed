import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export default function FaqPage() {
  return (
    <section className="container-shell py-10">
      <SectionHeading eyebrow={site.faq.eyebrow} title={site.faq.title} />
      <div className="mt-8 grid gap-4">
        {site.faq.items.map(([q, a]) => (
          <div key={q} className="panel rounded-3xl p-6">
            <h3 className="text-lg font-bold">{q}</h3>
            <p className="mt-2 text-white/72">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
