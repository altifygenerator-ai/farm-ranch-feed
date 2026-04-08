export type Category = {
  slug: string;
  name: string;
  description: string;
  icon: string;
};

export const categories: Category[] = [
  {
    slug: "plants",
    name: "Plants & Greenhouse",
    description: "Flowers, veggie starts, shrubs, hanging baskets, and seasonal greenhouse favorites.",
    icon: "🌿",
  },
  {
    slug: "feed",
    name: "Livestock Feed",
    description: "Feed, barn essentials, and the everyday supplies folks come in for.",
    icon: "🐄",
  },
  {
    slug: "soil-garden",
    name: "Soil & Garden",
    description: "Soil, mulch, plant care, pots, and the basics for outdoor growing.",
    icon: "🪴",
  },
  {
    slug: "apparel",
    name: "Apparel & Boots",
    description: "Workwear, muck boots, and practical apparel for farm and ranch life.",
    icon: "👢",
  },
  {
    slug: "animal-health",
    name: "Animal Health",
    description: "Animal medicine, supplements, and care items for ranch and homestead needs.",
    icon: "💊",
  },
  {
    slug: "seasonal",
    name: "Seasonal & Gifts",
    description: "Gift items, seasonal displays, and rotating favorites from the store.",
    icon: "🎁",
  },
];
