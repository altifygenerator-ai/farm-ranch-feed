import Link from "next/link";
import { ArrowRight, MapPinned, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
  <div className="container-shell py-12 md:py-20">
    <div className="panel overflow-hidden rounded-[2rem]">
      <div className="grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative min-h-[520px]">
          <img
            src="/images/storefront.jpg"
            alt="Storefront"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 flex h-full flex-col justify-end p-8 md:p-12">
            <div className="max-w-xl space-y-6">

              <div className="eyebrow">What you will find here</div>

              <h1 className="text-4xl md:text-6xl font-black leading-tight">
                Built for growers, ranchers, and families.
              </h1>

              <p className="text-white/80 text-lg">
                Shop greenhouse flowers, veggie starts, feed, workwear, soil, animal care items, and seasonal goods all in one place.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a href="/shop" className="btn-primary">Shop Products →</a>
                <a href="tel:8703563916" className="btn-secondary">Call Now</a>
                <a href="#" className="btn-secondary">Get Directions</a>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-between p-8 md:p-12 space-y-8">

          {/* STORE DETAILS */}
          <div className="panel-strong p-6 rounded-2xl space-y-2">
            <div className="text-sm text-white/60">Store details</div>
            <div className="text-lg font-semibold">
              525 N 1st St, Glenwood, AR 71943
            </div>
            <div className="text-sm text-white/70">(870) 356-3916</div>
          </div>

          {/* WHY PEOPLE COME BACK */}
          <div className="panel-strong p-6 rounded-2xl space-y-2">
            <div className="text-sm text-white/60">Why people come back</div>
            <div className="text-sm text-white/75">
              Three greenhouses, a changing seasonal selection, and practical products for daily ranch and home use.
            </div>
          </div>

          {/* CTA */}
          <a href="/contact" className="btn-primary w-fit">
            Contact the Store →
          </a>

        </div>

      </div>
    </div>
  </div>
</section>);
}