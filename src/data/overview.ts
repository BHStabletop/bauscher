import type { SettingKey } from "./settings";
import type { Lang } from "../i18n/ui";

type Localized = Record<Lang, string>;

interface Range {
  id: string;
  name: string;
  einsatz: SettingKey[];
  care?: boolean;
  image?: string;
  shop?: string;
  description: Localized;
  alt: Localized;
}

interface Group {
  id: string;
  title: Localized;
  intro: Localized;
  ranges: Range[];
}

export const overview = {
  de: {
    title: "Kollektionen",
    intro: "Hotelporzellan für Tisch, Buffet und Service. Ein Teller mit feinem Relief für das Bankett, eine stapelbare Schale für das Mittagsgeschäft. Entdecken Sie Kollektionen, die sich über Jahre ergänzen lassen.",
    description: "Hotelporzellan und Gastronomiegeschirr von BAUSCHER. Entdecken Sie stapelbare Teller, Schalen und Platten für Tisch, Buffet und Service.",
    browse: "Zur Übersicht",
    heroAlt: "Ein weißer PURITY RAYS Teller mit fächerförmigem Relief auf dunklem Holz.",
    navigation: "Bereiche der Kollektionsübersicht",
    further: "Weitere Kollektionen",
  },
  en: {
    title: "Collections",
    intro: "Hotel porcelain for the table, the buffet and service. A finely embossed plate for a banquet, a stackable bowl for the lunch rush. Explore collections you can add to for years.",
    description: "Hotel porcelain and restaurant tableware from BAUSCHER. Explore stackable plates, bowls and serving pieces for the table and buffet.",
    browse: "Browse the collections",
    heroAlt: "A white PURITY RAYS plate with a fan-like embossed rim on dark wood.",
    navigation: "Collection overview sections",
    further: "More collections",
  },
} as const;

// Catalogue 2027. Setting assignments follow the preview matrix pending product management approval.
export const groups: Group[] = [
  {
    id: "purity-familie",
    title: { de: "Die PURITY-Familie", en: "The PURITY family" },
    intro: { de: "Drei Varianten aus Noble China. Die Grundform bleibt, das Licht auf dem Teller verändert sich mit jedem Relief.", en: "Three variations in Noble China. Each starts with the same shape, while the relief changes how light falls across the plate." },
    ranges: [
      {
        id: "purity", name: "PURITY",
        einsatz: ["hotellerie", "restaurant"],
        image: "/images/startseite/purity.webp",
        description: { de: "Fahnenteller, Coupteller und ein abgestimmtes Kaffeeservice begleiten den Tag vom Frühstück bis zum mehrgängigen Menü.", en: "Rim plates, coupe plates and a matching coffee service take the table from breakfast through to a full dinner menu." },
        alt: { de: "Weißes PURITY-Gedeck mit Tasse und Tellern auf einem hellen Tisch.", en: "White PURITY plates and a cup on a pale table." },
      },
      {
        id: "purity-rays", name: "PURITY RAYS",
        einsatz: ["hotellerie", "restaurant"],
        shop: "purity",
        description: { de: "Feine Linien laufen fächerförmig über die Fahne des Tellers. Die glatte Mitte lässt dem Gericht Raum.", en: "Fine lines fan out across the rim. The smooth centre leaves an open space for plating." },
        alt: { de: "Zwei weiße Teller mit feinem Linienrelief und ein Glas Weißwein.", en: "Two white plates with fine linear relief beside a glass of white wine." },
      },
      {
        id: "purity-reflections", name: "PURITY REFLECTIONS",
        einsatz: ["hotellerie", "restaurant"],
        description: { de: "Facetten wie bei geschliffenem Glas fangen das Licht ein. Auf der Fahne rahmen sie das Gericht, bei der Coupform laufen sie zur Mitte hin aus.", en: "Facets catch the light like cut glass. They frame the food on rim plates and taper towards the centre on coupe plates." },
        alt: { de: "Ein weißer Teller mit facettiertem Rand und einem angerichteten Gericht auf dunklem Holz.", en: "A plated dish with a faceted white rim on a dark wooden table." },
      },
    ],
  },
  {
    id: "tischkollektionen",
    title: { de: "Tischkollektionen", en: "Table collections" },
    intro: { de: "Von der schmalen, geschwungenen Fahne bis zur geradlinigen Coupform. Wie soll Ihr Tisch gedeckt sein?", en: "From a finely curved rim to a clean coupe silhouette, explore the shapes that set the tone for a table." },
    ranges: [
      {
        id: "edge", name: "EDGE",
        einsatz: ["hotellerie", "restaurant", "systemgastronomie"],
        image: "/images/startseite/edge.webp",
        description: { de: "Die markanten Facetten sind in Weiß und mit der Glasur SEA erhältlich. Breite Stapelflächen geben den Tellern Halt, GN-kompatible Platten passen ans Buffet.", en: "Distinctive facets come in white or a SEA glaze. Generous stacking rims keep plates steady, and GN-compatible platters fit the buffet." },
        alt: { de: "Ein Gedeck aus hellen Tellern und einem Becher der Kollektion EDGE.", en: "A setting of pale EDGE plates and a beaker." },
      },
      {
        id: "scope", name: "SCOPE",
        einsatz: ["hotellerie", "restaurant"],
        image: "/images/startseite/scope.webp",
        description: { de: "Glatte Flächen treffen auf feines Stäbchenrelief. Teller, Schalen und Platten lassen sich in Weiß, GLOW GRAY und SEA zusammenstellen.", en: "Smooth surfaces pair with a fine linear relief. Mix plates, bowls and platters in white, GLOW GRAY and SEA." },
        alt: { de: "SCOPE-Teller und Tassen auf einem kleinen runden Tisch.", en: "SCOPE plates and cups on a small round table." },
      },
      {
        id: "country-house", name: "COUNTRY HOUSE",
        einsatz: ["restaurant"],
        description: { de: "Spürbare Drehrillen erinnern an die Arbeit an der Töpferscheibe. Teller, Schalen und Trinkschalen gibt es in GRAY, SEA und SAND.", en: "Turning grooves recall the potter’s wheel. Plates, bowls and drinking bowls come in GRAY, SEA and SAND glazes." },
        alt: { de: "Glasierte Schalen mit sichtbaren Drehrillen auf einem hellen Holztisch.", en: "Glazed bowls with visible turning grooves on a pale wooden table." },
      },
      {
        id: "options", name: "OPTIONS",
        einsatz: ["hotellerie", "restaurant", "systemgastronomie"],
        description: { de: "Runde und eckige Coupformen kommen ohne Fahne aus. So kann die Küche die gesamte Fläche des Tellers zum Anrichten nutzen.", en: "Round and angular coupe shapes leave out the rim, giving the kitchen the entire plate to work with." },
        alt: { de: "Eckige Schalen und ein runder Coupteller auf einem dunkel gedeckten Tisch.", en: "Angular bowls and a round coupe plate on a dark table." },
      },
      {
        id: "avantgarde", name: "AVANTGARDE",
        einsatz: ["hotellerie", "restaurant"],
        description: { de: "Breite, nach innen gewölbte Fahnen lenken den Blick auf die Speise. Tassen und Schalen greifen die klare Form der Teller auf.", en: "Wide, concave rims draw the eye towards the food. Cups and bowls echo the clean shapes of the plates." },
        alt: { de: "Weißer Teller mit breiter Fahne auf einer gedeckten Tafel.", en: "White wide-rimmed plate on a laid table." },
      },
      {
        id: "marie-christine", name: "MARIE CHRISTINE",
        einsatz: ["hotellerie", "restaurant"],
        description: { de: "Geschwungene Linien greifen barocke Formen auf. Die schmale Fahne lässt auf dem Teller viel Platz für das Gericht.", en: "Curved lines recall baroque tableware. A narrow rim leaves plenty of space for the dish." },
        alt: { de: "Angerichteter Teller mit geschwungenem Rand vor einem dunklen Vorhang.", en: "A plated dish with a scalloped rim in front of a dark curtain." },
      },
      {
        id: "mozart", name: "MOZART",
        einsatz: ["hotellerie", "restaurant"],
        description: { de: "Ein feines Ornamentrelief zieht sich durch das Service, vom Teller bis zur passenden Tasse für den Abschluss des Menüs.", en: "Delicate embossed ornament runs through the service, from the dinner plate to the matching cup that closes the meal." },
        alt: { de: "Weißer Reliefporzellanteller mit Besteck auf grauer Tischdecke.", en: "White embossed porcelain plate with cutlery on grey linen." },
      },
      {
        id: "maitre", name: "MAÎTRE",
        einsatz: ["hotellerie", "restaurant"],
        description: { de: "Die breite Fahne liegt beim Servieren sicher in der Hand. Platten, Schalen und eine große Auswahl an Tassen ergänzen die runden Teller.", en: "A broad rim gives servers a secure grip. Platters, bowls and a wide choice of cups complement the round plates." },
        alt: { de: "Weißes MAÎTRE-Porzellan und Weingläser auf einem hell gedeckten Tisch.", en: "White MAÎTRE porcelain and stemware on a brightly lit table." },
      },
      {
        id: "bonn-bistro", name: "BONN / BISTRO",
        einsatz: ["hotellerie", "restaurant", "systemgastronomie"],
        description: { de: "BONN deckt Frühstück und kleine Gerichte ab. Die BISTRO-Tassen und Kannen ergänzen das Gedeck vom Espresso bis zum Cappuccino.", en: "BONN covers breakfast and light meals. BISTRO cups and pots complete the setting for everything from espresso to cappuccino." },
        alt: { de: "Kaffeetasse und ein Teller mit Gebäck auf einem Holztisch.", en: "Coffee cup and a plate of pastry on a wooden table." },
      },
      {
        id: "b1100", name: "B1100",
        einsatz: ["gemeinschaftsverpflegung", "systemgastronomie"],
        description: { de: "Runde Coup- und Fahnenteller lassen sich mit eckigen Platten kombinieren. Die Stücke stapeln sich präzise und sparen Platz im Regal.", en: "Round coupe and rim plates sit alongside angular platters. The pieces stack precisely to save shelf space." },
        alt: { de: "Runder B1100-Teller und rechteckige Platte auf einem Holztisch.", en: "Round B1100 plate and rectangular platter on a wooden table." },
      },
      {
        id: "smart", name: "SMART",
        einsatz: [],
        description: { de: "Ein kompaktes Sortiment aus Hartporzellan für den täglichen Service. Zu den weißen Grundformen passen die Dekore MINEA, NORDIC, COAST und SALT.", en: "A compact hard-porcelain range for daily service. The white pieces pair with MINEA, NORDIC, COAST and SALT decorations." },
        alt: { de: "Graue und weiße Tassen mit passenden Untertassen und Tellern.", en: "Grey and white cups with matching saucers and plates." },
      },
    ],
  },
  {
    id: "buffet-service",
    title: { de: "Buffet & Service", en: "Buffet & service" },
    intro: { de: "Ofenfeste Formen, Mehrweggeschirr und die kleinen Stücke, die ein Gedeck vervollständigen.", en: "Oven-to-table dishes, reusable takeaway pieces and the small details that complete a place setting." },
    ranges: [
      {
        id: "gn-function", name: "GN-FUNCTION",
        einsatz: ["hotellerie", "gemeinschaftsverpflegung"],
        shop: "function",
        description: { de: "Die ofenfesten Schalen passen in gängige Chafing Dishes. So kommen Speisen aus dem Ofen direkt ans Buffet.", en: "Ovenproof trays fit a range of chafing dishes, so food can go straight from oven to buffet." },
        alt: { de: "Rechteckige Porzellanschalen mit warmen Speisen in einem Chafing Dish.", en: "Rectangular porcelain trays holding hot dishes in a chafing dish." },
      },
      {
        id: "luzifer", name: "LUZIFER",
        einsatz: ["restaurant", "gemeinschaftsverpflegung"],
        description: { de: "In den ofenfesten Formen aus Hartporzellan lassen sich Aufläufe und andere Ofengerichte backen und am Tisch servieren.", en: "Ovenproof hard-porcelain dishes take gratins and other baked specialities from the oven straight to the table." },
        alt: { de: "Weiße Auflaufformen und runde Förmchen zwischen Kräutern und Pilzen.", en: "White oven dishes and ramekins beside herbs and mushrooms." },
      },
      {
        id: "reusable", name: "REUSABLE / COFFEE2GO",
        einsatz: ["gemeinschaftsverpflegung", "systemgastronomie"],
        description: { de: "Transparente Deckel geben den Blick auf Speisen in den Mehrwegschalen frei. Den Kaffee für unterwegs nimmt der COFFEE2GO-Becher auf.", en: "Clear lids keep the contents of the reusable bowls in view. The COFFEE2GO cup is made for hot drinks on the move." },
        alt: { de: "Porzellanbecher mit Griffmanschette und Deckeln auf einer hellen Fläche.", en: "Porcelain takeaway cups with sleeves and lids on a pale surface." },
      },
      {
        id: "airflow", name: "AIRFLOW", care: true,
        einsatz: ["gemeinschaftsverpflegung"],
        description: { de: "Bogenförmige Griffmulden erleichtern das Portionieren und Abräumen. Im Stapel lassen die Aussparungen Luft zwischen den Teilen zirkulieren.", en: "Curved recesses make the pieces easier to handle during portioning and clearing. When stacked, the openings let air circulate between them." },
        alt: { de: "Gestapelte weiße AIRFLOW-Schalen mit bogenförmigen Aussparungen.", en: "Stacked white AIRFLOW bowls with curved recesses." },
      },
      {
        id: "accessoires", name: "ACCESSOIRES",
        einsatz: ["hotellerie", "restaurant"],
        description: { de: "Vom Eierbecher beim Frühstück bis zur Vase auf der Abendtafel ergänzen kleine Stücke aus weißem Noble China oder Hartporzellan das Gedeck.", en: "From egg cups at breakfast to a vase on the dinner table, small pieces in white Noble China or hard porcelain complete the setting." },
        alt: { de: "Weiße Vasen, Eierbecher und kleine Tischaccessoires auf dunklem Grund.", en: "White vases, egg cups and small table accessories against a dark background." },
      },
    ],
  },
];

export const furtherRanges: Pick<Range, "id" | "name" | "einsatz">[] = [
  { id: "dialog", name: "DIALOG", einsatz: [] },
  { id: "enjoy", name: "ENJOY", einsatz: [] },
  { id: "carat", name: "CARAT", einsatz: [] },
  { id: "dimension", name: "DIMENSION", einsatz: [] },
  { id: "relation-today", name: "RELATION TODAY", einsatz: [] },
  { id: "raffinesse", name: "RAFFINESSE", einsatz: [] },
  { id: "donna", name: "DONNA", einsatz: [] },
];
