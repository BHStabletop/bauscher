export const languages = {
  de: "Deutsch",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "de";

export const ui = {
  de: {
    "site.title": "BAUSCHER | BHS tabletop",
    "site.description":
      "BAUSCHER – eine Marke der BHS tabletop AG. Platzhaltertext – der finale Text folgt mit dem Design.",

    // Navigation
    "nav.home": "Startseite",
    "nav.collections": "Kollektionen",
    "nav.decors": "Dekore",
    "nav.about": "Über die Marke",
    "nav.references": "Referenzen",
    "nav.contact": "Kontakt",
    "nav.menu": "Menü öffnen",
    "nav.close": "Menü schließen",
    "nav.main": "Hauptnavigation",

    // Startseite
    "home.hero": "BAUSCHER",
    "home.intro.heading": "Headline Platzhalter",
    "home.intro.body":
      "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von BAUSCHER, ihren Kollektionen und dem, was die Marke auszeichnet.",
    "home.intro.cta": "Mehr zur Marke",
    "home.collections.heading": "Kollektionen",
    "home.collections.cta": "Zur Kollektionsübersicht",
    "home.feed.heading": "#MyBauscherMoment",
    "home.feed.body":
      "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von BAUSCHER, ihren Kollektionen und dem, was die Marke auszeichnet.",
    "home.feed.cta": "Mehr auf Instagram",
    "home.contact.heading": "Headline Platzhalter",
    "home.contact.body":
      "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von BAUSCHER, ihren Kollektionen und dem, was die Marke auszeichnet.",
    "home.contact.cta": "Kontakt aufnehmen",

    // Slider
    "slider.prev": "Zurück",
    "slider.next": "Weiter",
    "feed.prev": "Vorherige Instagram-Beiträge",
    "feed.next": "Weitere Instagram-Beiträge",

    // Kontakt
    "contact.email": "hallo@bauscher.example",

    // Footer
    "footer.copy": "© 2026 BHS tabletop AG",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.cookieSettings": "Cookie-Einstellungen",
    "footer.instagram": "BAUSCHER auf Instagram",

    // Cookie banner
    "cookie.title": "Cookie-Einstellungen",
    "cookie.analytics": "Mit Ihrer Zustimmung verwenden wir Google Analytics über den Google Tag Manager, um zu erfahren, wie unsere Website genutzt wird.",
    "cookie.text":
      "Wir speichern Ihre Auswahl in diesem Browser. Sie können sie jederzeit über die Cookie-Einstellungen am Seitenende ändern. Mehr dazu in unserer",
    "cookie.privacyLink": "Datenschutzerklärung",
    "cookie.acceptAll": "Alle akzeptieren",
    "cookie.rejectAll": "Nur notwendige",

    // Legal
    "impressum.eyebrow": "Rechtliches",
    "impressum.title": "Impressum",
    "datenschutz.eyebrow": "Rechtliches",
    "datenschutz.title": "Datenschutzerklärung",

    // Instagram
    "instagram.title": "Instagram",
    "instagram.subtitle": "Aktuelle Beiträge direkt aus unserem Instagram-Account.",
    "instagram.loading": "Beiträge werden geladen …",
    "instagram.empty": "Aktuell sind keine Beiträge verfügbar.",
    "instagram.error": "Instagram-Beiträge konnten gerade nicht geladen werden.",
    "instagram.cta": "Mehr auf Instagram",
  },
  en: {
    "site.title": "BAUSCHER | BHS tabletop",
    "site.description":
      "BAUSCHER – a brand of BHS tabletop AG. Placeholder text – final copy will follow with the design.",

    "nav.home": "Home",
    "nav.collections": "Collections",
    "nav.decors": "Decors",
    "nav.about": "About the brand",
    "nav.references": "References",
    "nav.contact": "Contact",
    "nav.menu": "Open menu",
    "nav.close": "Close menu",
    "nav.main": "Main navigation",

    "home.hero": "BAUSCHER",
    "home.intro.heading": "Headline placeholder",
    "home.intro.body":
      "Placeholder text – final copy will follow with the design. This is where a short description of BAUSCHER, its collections and what makes the brand special will go.",
    "home.intro.cta": "More about the brand",
    "home.collections.heading": "Collections",
    "home.collections.cta": "See all collections",
    "home.feed.heading": "#MyBauscherMoment",
    "home.feed.body":
      "Placeholder text – final copy will follow with the design. This is where a short description of BAUSCHER, its collections and what makes the brand special will go.",
    "home.feed.cta": "More on Instagram",
    "home.contact.heading": "Headline placeholder",
    "home.contact.body":
      "Placeholder text – final copy will follow with the design. This is where a short description of BAUSCHER, its collections and what makes the brand special will go.",
    "home.contact.cta": "Get in touch",

    "slider.prev": "Previous",
    "slider.next": "Next",
    "feed.prev": "Previous Instagram posts",
    "feed.next": "More Instagram posts",

    "contact.email": "hallo@bauscher.example",

    "footer.copy": "© 2026 BHS tabletop AG",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy",
    "footer.cookieSettings": "Cookie settings",
    "footer.instagram": "BAUSCHER on Instagram",

    "cookie.title": "Cookie settings",
    "cookie.analytics": "With your consent, we use Google Analytics through Google Tag Manager to understand how people use our website.",
    "cookie.text":
      "We save your choice in this browser. You can change it at any time using the cookie settings at the bottom of the page. Learn more in our",
    "cookie.privacyLink": "privacy policy",
    "cookie.acceptAll": "Accept all",
    "cookie.rejectAll": "Necessary only",

    "impressum.eyebrow": "Legal",
    "impressum.title": "Legal Notice",
    "datenschutz.eyebrow": "Legal",
    "datenschutz.title": "Privacy Policy",

    "instagram.title": "Instagram",
    "instagram.subtitle": "Latest posts straight from our Instagram account.",
    "instagram.loading": "Loading posts …",
    "instagram.empty": "No posts are available right now.",
    "instagram.error": "Instagram posts couldn't be loaded right now.",
    "instagram.cta": "More on Instagram",
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  const cleanPath = path.replace(/^\/(de|en)(?=\/|$)/, "") || "/";
  return lang === defaultLang ? cleanPath : `/en${cleanPath}`;
}
