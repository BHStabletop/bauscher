import { collectionsPath, settingCopy, settingKeys, settingParam, settings, type SettingKey } from "../data/settings";
import { getLangFromUrl, type Lang } from "../i18n/ui";
import { trackSetting } from "./settingTracking";

function initFilter(root: HTMLElement) {
  const lang = getLangFromUrl(new URL(location.href));
  const copy = settingCopy[lang];
  const toolbar = root.querySelector<HTMLElement>("[data-setting-filter]")!;
  const buttons = [...toolbar.querySelectorAll<HTMLButtonElement>("button")];
  const cards = [...root.querySelectorAll<HTMLElement>("[data-einsatz]")];
  const groups = [...root.querySelectorAll<HTMLElement>("[data-range-group]")];
  const shortcuts = [...root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const languageLinks = [...document.querySelectorAll<HTMLAnchorElement>(".catalog-header .languages a[hreflang]")];
  const heading = root.querySelector<HTMLElement>("[data-results-heading]")!;
  const count = root.querySelector<HTMLElement>("[data-results-count]")!;
  const empty = root.querySelector<HTMLElement>("[data-empty-results]")!;

  function readKey(url: URL) {
    return settingKeys.find(key => settings[key][lang].slug === url.searchParams.get(settingParam[lang]));
  }

  function render(key?: SettingKey) {
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.value === (key ?? "alle")));
    let hits = 0;
    for (const card of cards) {
      card.hidden = Boolean(key && !card.dataset.einsatz?.split(" ").includes(key));
      if (!card.hidden) hits++;
    }
    for (const group of groups) group.hidden = !group.querySelector("[data-einsatz]:not([hidden])");
    for (const link of shortcuts) {
      const target = document.getElementById(link.hash.slice(1));
      if (target) link.hidden = Boolean(target.closest("[hidden]"));
    }
    for (const link of languageLinks) link.href = collectionsPath(link.hreflang as Lang, key);
    heading.textContent = key ? settings[key][lang].heading : copy.all;
    count.textContent = `${hits} ${hits === 1 ? copy.singular : copy.plural}`;
    empty.hidden = hits > 0;
  }

  toolbar.addEventListener("click", event => {
    const button = event.target instanceof Element ? event.target.closest("button") : null;
    if (!button || button.getAttribute("aria-pressed") === "true") return;
    const key = settingKeys.find(id => id === button.value);
    const url = new URL(location.href);
    if (key) url.searchParams.set(settingParam[lang], settings[key][lang].slug);
    else url.searchParams.delete(settingParam[lang]);
    url.hash = "";
    history.pushState(null, "", url);
    render(key);
    trackSetting("einsatz_filter", key ?? "alle");
  });
  const sync = () => render(readKey(new URL(location.href)));
  window.addEventListener("popstate", sync);
  window.addEventListener("pageshow", sync);
  sync();
  toolbar.hidden = false;
}

const overview = document.querySelector<HTMLElement>("[data-collections]");
if (overview) initFilter(overview);
