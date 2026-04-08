import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export default function GalleryPage() {
  return (
    <section className="container-shell py-10">
      <SectionHeading
        eyebrow={site.gallery.eyebrow}
        title={site.gallery.title}
        description={site.gallery.description}
      />
      <div className="mt-8 grid-auto">
        {site.gallery.images.map((src, index) => (
          <div key={src} className="image-frame aspect-[4/3]">
            <img src={src} alt={`${site.brand.name} gallery image ${index + 1}`} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
