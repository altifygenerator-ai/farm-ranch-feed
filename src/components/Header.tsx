import Link from "next/link";
import { Menu, Phone, Search } from "lucide-react";
import { site } from "@/lib/site";
import { categories } from "@/lib/categories";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-12 w-12 overflow-hidden rounded-full border border-white/10 bg-white/95 p-1">
            <img src={site.brand.logo} alt={`${site.brand.name} logo`} className="h-full w-full object-contain" />
          </div>
          <div>
            <div className="text-[1.05rem] font-extrabold tracking-tight">{site.brand.shortName}</div>
            <div className="text-xs text-muted">{site.contact.city}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {site.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-white/80 hover:text-white">
              {item.label}
            </Link>
          ))}
          <div className="relative group">
            <button className="flex items-center gap-2 text-sm text-white/80 hover:text-white">
              Shop Categories <Menu size={16} />
            </button>
            <div className="invisible absolute right-0 top-full mt-3 w-[280px] rounded-2xl border border-white/10 bg-black/90 p-3 opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100">
              <div className="grid gap-1">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/8 hover:text-white"
                  >
                    {c.icon} {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${site.contact.phoneHref}`} className="btn-secondary text-sm">
            <Phone size={16} /> Call Now
          </a>
          <Link href="/shop" className="btn-primary text-sm">
            <Search size={16} /> Shop Products
          </Link>
        </div>
      </div>
    </header>
  );
}
