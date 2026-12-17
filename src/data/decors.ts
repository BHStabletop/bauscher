export const decors = {
  de: {
    title: "Dekore",
    intro: "Sanfte Farbverläufe auf EDGE, blaue Blüten auf MARIE CHRISTINE. Entdecken Sie das passende Dekor für Ihren Tisch.",
    focus: "Fokusdekore",
    focusIntro: "Von feinen Perlenstrukturen bis zu farbigen Blütenrändern. Welches Muster passt zu Ihrem Gedeck?",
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
    focusIntro: "From delicate pearl textures to colourful floral rims, which pattern suits your table?",
    browse: "Explore the decors",
    all: "See all decors",
    shop: "https://www.bhs-tabletop.com/en-en/bauscher/",
    directory: "decors",
    catalogue: "https://www.bhs-tabletop.com/en-en/Brands%20-%20Collections/Bauscher/Alle%20Dekore/",
  },
} as const;

// GRADIENT and KIDS have their own landing pages at the root of the brand shop.
export const featuredDecors = [
  {
    name: "GRADIENT", slug: "gradient", brandLanding: true,
    description: {
      de: "Farbverläufe in SAGE und BEIGE folgen den Facetten von EDGE. Bei Tellern liegt die Farbe innen, bei Tassen außen.",
      en: "Gradients in SAGE and BEIGE follow the facets of EDGE. Colour sits inside the plates and on the outside of the cups.",
    },
    alt: {
      de: "Facettierte EDGE-Tassen und Teller mit zartem Farbverlauf.",
      en: "Faceted EDGE cups and plates with a soft colour gradient.",
    },
  },
  {
    name: "PEARLS", slug: "pearls",
    description: {
      de: "Auf PURITY zieht sich ein feines Muster wie kleine Perlen über die Fläche. Auf runden Tellern und eckigen Platten kommt die Struktur bis zum Rand zur Geltung.",
      en: "A fine pattern, reminiscent of tiny pearls, covers PURITY from edge to edge on round plates and angular platters.",
    },
    alt: {
      de: "Runde und eckige Gedecke in Grün, Blau und warmen Naturtönen.",
      en: "Round and square settings in green, blue and warm neutral tones.",
    },
  },
  {
    name: "SANDSTONE", slug: "sandstone",
    description: {
      de: "Eine seidenmatte Oberfläche mit leichtem Schimmer erinnert an Stein. Teller und Platten in BLACK, GRAY und BEIGE lassen sich Ton in Ton eindecken.",
      en: "A subtle sheen gives the satin-matt surface the look of stone. Plates and platters in BLACK, GRAY and BEIGE can be set tone on tone.",
    },
    alt: {
      de: "Gestapelte dunkle Teller mit gesprenkelter Steinoptik neben roten Kräuterblättern.",
      en: "Stacked dark plates with a speckled stone look beside red herb leaves.",
    },
  },
  {
    name: "MODERN RUSTIC", slug: "modern-rustic",
    description: {
      de: "Pinselstriche und Sprenkel geben den Coupformen eine handwerkliche Anmutung. Die Farben reichen von leuchtendem LAGOON bis zu erdigem SAND.",
      en: "Brushstrokes and speckles give the coupe shapes a hand-painted look. Colours range from vivid LAGOON to earthy SAND.",
    },
    alt: {
      de: "Gestapelte Schalen und Teller in Blau, Türkis und Erdtönen mit gesprenkelten Rändern.",
      en: "Stacked bowls and plates in blue, turquoise and earthy tones with speckled rims.",
    },
  },
  {
    name: "AMBRAS", slug: "ambras",
    description: {
      de: "Ein stilisiertes Blütenmuster in warmen Tönen säumt das Porzellan von MARIE CHRISTINE. Auf der Kaffeetafel verbindet es Kanne, Tasse und Teller.",
      en: "A stylised floral pattern in warm tones runs along the edges of MARIE CHRISTINE, tying together the pot, cups and plates on a coffee table.",
    },
    alt: {
      de: "Teetasse und Dessertteller mit rotem Blütenrand, darauf ein Windbeutel.",
      en: "A teacup and dessert plate with a red floral border, holding a cream puff.",
    },
  },
  {
    name: "NOSTALGIA", slug: "nostalgia",
    description: {
      de: "Blaue Blüten folgen dem gewellten Rand von MARIE CHRISTINE. Das Motiv findet sich auf Tellern ebenso wie auf Tassen und Untertassen.",
      en: "Blue flowers follow the scalloped edge of MARIE CHRISTINE, appearing on plates as well as cups and saucers.",
    },
    alt: {
      de: "Teller mit blauem Blütenrand und gewelltem Rand, darauf Törtchen mit Heidelbeeren.",
      en: "A scalloped plate with a blue floral border holding tartlets topped with blueberries.",
    },
  },
  {
    name: "ROSE BLOSSOM", slug: "rose-blossom",
    description: {
      de: "Ein feines Band in Altrosa rahmt die weißen Teller. Auf Tassen, Kannen und Zuckerdosen kehrt das Muster wieder.",
      en: "A fine band in dusty pink frames the white plates. The pattern continues around the cups, pots and sugar bowls.",
    },
    alt: {
      de: "Kaffeegedeck mit rosafarbenem Ornamentband neben Aprikosen.",
      en: "Coffee service with a dusty-pink patterned border beside apricots.",
    },
  },
  {
    name: "KIDS", slug: "kids", brandLanding: true,
    description: {
      de: "Kleine Illustrationen ziehen sich über Teller und Schalen. Zwischen den Motiven gibt es für die jüngsten Gäste bei jedem Bissen etwas zu entdecken.",
      en: "Small illustrations run across plates and bowls, giving younger guests something to discover with each bite.",
    },
    alt: {
      de: "Kinderteller mit Fuchsmotiv und Waldillustrationen, darauf Frikadellen.",
      en: "A children’s plate with a fox and woodland illustrations, holding meatballs.",
    },
  },
];
