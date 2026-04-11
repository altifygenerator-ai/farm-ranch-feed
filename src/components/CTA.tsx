import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function CTA() {
  return (
    <section className="container-shell mt-14">
      <div className="panel-strong overflow-hidden rounded-[2rem]">
        <div className="grid items-stretch lg:grid-cols-2">
          <div className="relative min-h-[280px]">
            <img src="/images/CTA.jpg" alt="Greenhouse and flowers" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/55" />
          </div>
          <div className="p-8 md:p-12">
            <div className="eyebrow">Ready to stop in</div>
            <h2 className="section-title mt-3 font-black">Need feed, plants, or something for the barn?</h2>
            <p className="mt-4 max-w-xl text-white/75">
              Come check the current greenhouse stock, ask about feed, or browse the newest apparel and seasonal items.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className="btn-primary">
                Shop Products <ArrowRight size={18} />
              </Link>
              <a href={`tel:${site.contact.phoneHref}`} className="btn-secondary">
                <Phone size={18} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
