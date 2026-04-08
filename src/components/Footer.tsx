import Link from "next/link";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/65">
      <div className="container-shell py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold">{site.brand.name}</h3>
            <p className="mt-3 max-w-sm text-sm text-muted">{site.footer.description}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Quick Links</h3>
            <div className="mt-3 grid gap-2">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-white/75 hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">Visit</h3>
            <p className="mt-3 text-sm text-muted">{site.contact.address}</p>
            <p className="mt-2 text-sm text-muted">{site.contact.phone}</p>
            <p className="mt-2 text-sm text-muted">{site.contact.hours}</p>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-sm text-white/45">
          © {new Date().getFullYear()} {site.brand.name}. Built to grow into full e-commerce.
        </div>
      </div>
    </footer>
  );
}
