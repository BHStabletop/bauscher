export const decors = {
  de: {
    title: "Dekore",
    intro: "Sanfte Farbverläufe auf EDGE, blaue Blüten auf MARIE CHRISTINE. Entdecken Sie das passende Dekor für Ihren Tisch.",
    focus: "Fokusdekore",
    browse: "Zu den Fokusdekoren",
    all: "Alle Dekore im Sortiment",
    shop: "https://www.bhs-tabletop.com/de-de/bauscher/",
    directory: "dekore",
    catalogue: "https://www.bhs-tabletop.com/de-de/Marken-Kollektionen/Bauscher/Alle%20Dekore/",
  },
  en: {
    title: "Decors",
    intro: "A soft wash of colour on EDGE, blue flowers along the rim of MARIE CHRISTINE. Explore the decors for your table.",
    focus: "Featured decors",
    browse: "Explore the decors",
    all: "See all decors",
    shop: "https://www.bhs-tabletop.com/en-en/bauscher/",
    directory: "decors",
    catalogue: "https://www.bhs-tabletop.com/en-en/Brands%20-%20Collections/Bauscher/Alle%20Dekore/",
  },
} as const;

// GRADIENT and KIDS have their own landing pages at the root of the brand shop.
export const featuredDecors = [
  { name: "GRADIENT", slug: "gradient", brandLanding: true },
  { name: "PEARLS", slug: "pearls" },
  { name: "SANDSTONE", slug: "sandstone" },
  { name: "MODERN RUSTIC", slug: "modern-rustic" },
  { name: "AMBRAS", slug: "ambras" },
  { name: "NOSTALGIA", slug: "nostalgia" },
  { name: "ROSE BLOSSOM", slug: "rose-blossom" },
  { name: "KIDS", slug: "kids", brandLanding: true },
];
