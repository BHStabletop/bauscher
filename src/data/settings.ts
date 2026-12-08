import { getLocalizedPath, type Lang } from "../i18n/ui";

export const settingKeys = ["hotellerie", "restaurant", "gemeinschaftsverpflegung", "systemgastronomie"] as const;
export type SettingKey = typeof settingKeys[number];
type Copy = { name: string; benefit: string; heading: string; alt: string; slug: string };
type Setting = { image: string } & Record<Lang, Copy>;

export const settings: Record<SettingKey, Setting> = {
  hotellerie: {
    image: "/images/kollektionen/maitre.webp",
    de: { name: "Hotellerie", benefit: "Vom Frühstücksbuffet bis zum Bankett, den ganzen Tag im Einsatz.", heading: "Kollektionen für die Hotellerie", alt: "Ein gedeckter Tisch mit MAÎTRE-Tellern und Weingläsern.", slug: "hotellerie" },
    en: { name: "Hotels", benefit: "From breakfast buffet to banquet, in use all day.", heading: "Collections for hotels", alt: "A table set with MAÎTRE plates and wine glasses.", slug: "hotels" },
  },
  restaurant: {
    image: "/images/einsatzbereiche/restaurant.webp",
    de: { name: "Restaurant", benefit: "Klare Formen, die dem Gericht Raum geben.", heading: "Kollektionen für Restaurants", alt: "Hände richten ein Gericht auf einem weißen Teller an.", slug: "restaurant" },
    en: { name: "Restaurants", benefit: "Clean shapes that give the dish room.", heading: "Collections for restaurants", alt: "Hands adding the finishing touches to a dish on a white plate.", slug: "restaurants" },
  },
  gemeinschaftsverpflegung: {
    image: "/images/einsatzbereiche/airflow-tablett.webp",
    de: { name: "Gemeinschaftsverpflegung", benefit: "Robust und stapelbar für Zentralküche, Klinik und Betriebsrestaurant.", heading: "Kollektionen für die Gemeinschaftsverpflegung", alt: "Ein Tablett mit AIRFLOW-Geschirr, Brot, Aufschnitt und einem Becher.", slug: "gemeinschaftsverpflegung" },
    en: { name: "Contract catering", benefit: "Robust and stackable for central kitchens, hospitals and staff restaurants.", heading: "Collections for contract catering", alt: "A meal tray with AIRFLOW tableware, bread, cold cuts and a mug.", slug: "contract-catering" },
  },
  systemgastronomie: {
    image: "/images/einsatzbereiche/systemgastronomie.webp",
    de: { name: "Systemgastronomie", benefit: "Einheitliche Gedecke für viele Standorte, über Jahre nachkaufbar.", heading: "Kollektionen für die Systemgastronomie", alt: "Eine gefüllte EDGE-Schale mit GRADIENT-Dekor neben einem Becher.", slug: "systemgastronomie" },
    en: { name: "Chain restaurants", benefit: "Consistent settings across every site, available to reorder for years.", heading: "Collections for chain restaurants", alt: "Food served in an EDGE bowl with GRADIENT decoration beside a beaker.", slug: "chains" },
  },
};

export const settingCopy = {
  de: { title: "Wo setzen Sie Porzellan ein?", intro: "Wählen Sie Ihren Bereich und sehen Sie die Kollektionen, die sich dort im Alltag bewähren.", all: "Alle Kollektionen", filter: "Nach Einsatzbereich filtern", reset: "Alle", singular: "Kollektion", plural: "Kollektionen", empty: "Für diesen Bereich beraten wir Sie gern persönlich.", contact: "Kontakt aufnehmen" },
  en: { title: "Where will your porcelain be used?", intro: "Choose your setting to see the collections that prove themselves there every day.", all: "All collections", filter: "Filter by setting", reset: "All", singular: "collection", plural: "collections", empty: "For this setting, our team will be glad to advise you.", contact: "Contact us" },
} as const;

export const settingParam = { de: "einsatz", en: "setting" } as const;

export function collectionsPath(lang: Lang, key?: SettingKey) {
  const path = getLocalizedPath("/kollektionen/", lang);
  return key ? `${path}?${settingParam[lang]}=${settings[key][lang].slug}` : path;
}
