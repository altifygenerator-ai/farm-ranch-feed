export type HomeSection =
  | { type: "hero" }
  | {
      type: "categories";
      eyebrow: string;
      title: string;
      description: string;
    }
  | {
      type: "products";
      eyebrow: string;
      title: string;
      description: string;
      limit?: number;
    }
  | {
      type: "story";
      eyebrow: string;
      title: string;
      description: string;
      cards: { title: string; description: string }[];
    }
  | { type: "cta" };

export const site = {
  brand: {
    name: "Farm and Ranch Feed",
    shortName: "Farm and Ranch Feed",
    tagline: "Your local stop for feed, plants, apparel, and animal care in Glenwood.",
    description:
      "Family owned and operated with three greenhouses, a wide selection of plants, livestock feed, garden supplies, clothing, and more.",
    logo: "/images/logo.jpg",
    backgroundImage: "/images/hero/barn.jpg",
  },
  theme: {
    bgColor: "#0b0a08",
    overlay: "rgba(7, 7, 7, 0.78)",
    primary: "#c65a2a",
    accent: "#d8a86a",
    success: "#6f8b4e",
    text: "#f7f1e7",
    muted: "rgba(247, 241, 231, 0.72)",
    surface: "rgba(14, 12, 10, 0.78)",
    surfaceStrong: "rgba(18, 16, 12, 0.92)",
  },
  contact: {
    phone: "(870) 356-3916",
    phoneHref: "8703563916",
    address: "525 N 1st St, Glenwood, AR 71943",
    city: "Glenwood, Arkansas",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=525+N+1st+St,+Glenwood,+AR+71943",
    hours: "Call for current hours",
    email: "hello@example.com",
  },
  navigation: [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ],
  home: {
    hero: {
      eyebrow: "Local • Family Owned • Greenhouse Season",
      title: "Farm and Ranch Feed",
      subtitle: "Plants, feed, apparel, and ranch essentials all in one stop.",
      body:
        "Your local stop for greenhouse plants, feed, soil, animal care, workwear, and seasonal favorites in Glenwood.",
      badges: ["Family Owned", "Local Pickup", "Plants & Feed", "Seasonal Stock"],
      primaryCta: { label: "Shop Products", href: "/shop" },
      secondaryCta: { label: "Call Now", href: "tel:8703563916" },
      tertiaryCta: { label: "Get Directions", href: "https://www.google.com/maps/search/?api=1&query=525+N+1st+St,+Glenwood,+AR+71943" },
    },
    sections: [
      {
        type: "categories",
        eyebrow: "Shop by category",
        title: "Everything from greenhouse plants to feed and workwear.",
        description: "Find what you need with easy navigation to seasonal plants, feed, garden supplies, and ranch essentials.",
      },
      {
        type: "products",
        eyebrow: "Featured products",
        title: "Some of our favorite picks for plants, feed, and ranch supplies.",
        description: "Highlights from the greenhouse, feed section, and ranch supplies",
        limit: 6,
      },
      {
        type: "story",
        eyebrow: "About the store",
        title: "Local help, seasonal inventory, and practical products.",
        description:
          "Three greenhouses, rotating seasonal color, and everyday products for farm, home, and garden.",
        cards: [
          {
            title: "Three greenhouses",
            description:
              "The greenhouse side can stay fresh with seasonal plant updates and new photo sections.",
          },
          {
            title: "Family owned and operated",
            description: "Local feel, local service, and a setup that keeps the store easy to trust.",
          },
          {
            title: "Built to grow",
            description:
              "Giving your farm or ranch a local stop for feed, plants, and supplies with room to grow into e-commerce or inventory management later on.",
          },
        ],
      },
      { type: "cta" },
    ] satisfies HomeSection[],
  },
  about: {
    eyebrow: "About",
    title: "A local store with greenhouse color and ranch-ready essentials.",
    description:
      "From hometown roots to a focus on seasonal plants and practical products, Farm and Ranch Feed is built to be a local favorite for everything from greenhouse color to feed and ranch supplies.",
    paragraphs: [
      "Farm and Ranch Feed is built around the kind of store people actually use: greenhouse plants, feed, clothing, garden supplies, and useful animal care items all under one roof.",
      "The site can spotlight seasonal inventory without needing a full cart system on day one, and later the same product structure can connect to inventory, checkout, or online ordering.",
    ],
    bullets: [
      "Easy to update for seasonal products",
      "Built for local pickup and call-to-order",
      "Ready for future e-commerce or admin controls",
    ],
    image: "/images/storefront2.jpg",
  },
  gallery: {
    eyebrow: "Gallery",
    title: "Storefront, greenhouse, plants, boots, and seasonal displays.",
    description: "A photo-led page to keep the business feeling active and current.",
    images: [
      "/images/gallery-1.jpg",
      "/images/gallery-2.jpg",
      "/images/gallery-3.jpg",
      "/images/gallery-4.jpg",
      "/images/gallery-5.jpg",
      "/images/gallery-6.jpg",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Helpful answers for customers.",
    items: [
      ["Do you sell plants seasonally?", "Yes. This site is built to highlight greenhouse stock and seasonal plant runs."],
      ["Can inventory be updated later?", "Yes. The product data is structured so it can connect to a backend later."],
      ["Can the store work without e-commerce?", "Yes. The current setup works as a clean product catalog and can still lead customers to call or visit."],
    ],
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Come by, call, or send a message.",
    description: "Keep this page simple and useful with map, phone, address, and a form.",
    formTitle: "Send a message",
    formButton: "Send Message",
  },
  footer: {
    description:
      "Family owned and operated with a strong mix of greenhouse, feed, apparel, and animal care products.",
  },
};

export function getShareText() {
  return `${site.brand.name} — ${site.brand.tagline}`;
}
