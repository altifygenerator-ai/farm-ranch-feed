import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export default function ContactPage() {
  return (
    <section className="container-shell py-10">
      <SectionHeading
        eyebrow={site.contactPage.eyebrow}
        title={site.contactPage.title}
        description={site.contactPage.description}
      />
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="panel rounded-[2rem] p-7">
          <h3 className="text-xl font-bold">Store info</h3>
          <p className="mt-4 text-white/75">{site.contact.address}</p>
          <p className="mt-2 text-white/75">{site.contact.phone}</p>
          <p className="mt-2 text-white/75">{site.contact.hours}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={site.contact.directionsUrl} target="_blank" rel="noreferrer" className="btn-primary">
              Get Directions
            </a>
            <a href={`tel:${site.contact.phoneHref}`} className="btn-secondary">
              Call Now
            </a>
          </div>
        </div>

        <form className="panel rounded-[2rem] p-7 space-y-4">
          <h3 className="text-xl font-bold">{site.contactPage.formTitle}</h3>
          <input className="input" placeholder="Your name" />
          <input className="input" placeholder="Your phone or email" />
          <textarea className="textarea min-h-[140px]" placeholder="What are you looking for?" />
          <button className="btn-primary" type="button">
            {site.contactPage.formButton}
          </button>
        </form>
      </div>
    </section>
  );
}
