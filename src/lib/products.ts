export type Product = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  price?: string;
  salePrice?: string;
  stockStatus: "In stock" | "Limited" | "Call for availability";
  featured?: boolean;
  seasonal?: boolean;
  image: string;
  gallery: string[];
  tags: string[];
  sections?: {
    title: string;
    description?: string;
    images: string[];
  }[];
};

export const products: Product[] = [
  {
    slug: "premium-potting-mix",
    name: "Premium Potting Mix",
    category: "soil-garden",
    shortDescription: "A dependable mix for containers, baskets, and greenhouse starts.",
    description:
      "Great for flowers, vegetables, and potted plants. Built for everyday garden use and easy watering.",
    price: "$9.99",
    stockStatus: "In stock",
    featured: true,
    image: "/images/products/potting-mix.jpg",
    gallery: ["/images/products/potting-mix.jpg"],
    tags: ["soil", "garden", "containers"],
    sections: [
      {
        title: "Made for containers",
        description: "Useful for pots, baskets, and a wide range of home garden use.",
        images: ["/images/products/potting-mix.jpg"],
      },
    ],
  },
  {
    slug: "hanging-basket-flowers",
    name: "Seasonal Hanging Basket",
    category: "plants",
    shortDescription: "Bright seasonal color for porches, patios, and storefronts.",
    description:
      "Rotating hanging baskets from the greenhouse with seasonal bloom colors and strong visual appeal.",
    price: "$24.99",
    stockStatus: "Limited",
    featured: true,
    seasonal: true,
    image: "/images/products/hanging-basket.jpg",
    gallery: ["/images/products/hanging-basket.jpg"],
    tags: ["flowers", "seasonal", "greenhouse"],
    sections: [
      {
        title: "Seasonal greenhouse color",
        images: ["/images/products/hanging-basket.jpg"],
      },
    ],
  },
  {
    slug: "veg-starter-tray",
    name: "Vegetable Starter Tray",
    category: "plants",
    shortDescription: "Ready-to-plant veggie starts for the spring and summer garden.",
    description:
      "A practical greenhouse staple for gardeners who want to get moving fast with healthy starts.",
    price: "$6.99",
    stockStatus: "In stock",
    featured: true,
    seasonal: true,
    image: "/images/products/veg-starts.jpg",
    gallery: ["/images/products/veg-starts.jpg"],
    tags: ["veggies", "starts", "greenhouse"],
  },
  {
    slug: "muck-boots",
    name: "Muck Boots",
    category: "apparel",
    shortDescription: "Rugged boots for wet days, chores, and all-around farm life.",
    description:
      "Durable waterproof boots with a work-ready feel and easy pull-on convenience.",
    price: "$119.99",
    stockStatus: "In stock",
    featured: true,
    image: "/images/products/muck-boots.jpg",
    gallery: ["/images/products/muck-boots.jpg"],
    tags: ["boots", "workwear", "apparel"],
  },
  {
    slug: "chicken-feed",
    name: "Chicken Feed",
    category: "feed",
    shortDescription: "Farmstead feed for backyard flocks and regular feeding routines.",
    description:
      "A store staple for poultry keepers looking for dependable feed on the shelf.",
    price: "Call for pricing",
    stockStatus: "Call for availability",
    image: "/images/products/chicken-feed.jpg",
    gallery: ["/images/products/chicken-feed.jpg"],
    tags: ["poultry", "feed", "barn"],
  },
  {
    slug: "animal-medicine-kit",
    name: "Animal Medicine Kit",
    category: "animal-health",
    shortDescription: "Basic health supplies for ranch and homestead animal care.",
    description:
      "Useful for stocking the barn with common care items and animal health basics.",
    price: "Call for pricing",
    stockStatus: "Call for availability",
    image: "/images/products/animal-health.jpg",
    gallery: ["/images/products/animal-health.jpg"],
    tags: ["health", "care", "barn"],
  },
  {
    slug: "flowering-rose-bush",
    name: "Flowering Rose Bush",
    category: "plants",
    shortDescription: "Beautiful rose varieties for yards, beds, and front porches.",
    description:
      "Popular greenhouse color with strong visual appeal and a classic garden look.",
    price: "$19.99",
    stockStatus: "Limited",
    seasonal: true,
    image: "/images/products/roses.jpg",
    gallery: ["/images/products/roses.jpg"],
    tags: ["roses", "flowers", "outdoor"],
  },
  {
    slug: "gift-item-display",
    name: "Gift Item Display",
    category: "seasonal",
    shortDescription: "Rotating gift and seasonal merchandise display.",
    description:
      "A flexible category for seasonal displays, home items, and local-store favorites.",
    price: "Varies",
    stockStatus: "In stock",
    image: "/images/products/gifts.jpg",
    gallery: ["/images/products/gifts.jpg"],
    tags: ["gift", "seasonal", "store"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategoryProducts(categorySlug: string) {
  return products.filter((p) => p.category === categorySlug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
