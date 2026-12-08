import type { SettingKey } from "../data/settings";

export function trackSetting(event: "einsatz_kachel_klick" | "einsatz_filter", einsatz: SettingKey | "alle") {
  try {
    if (localStorage.getItem("cookie-consent") !== "accepted") return;
  } catch {
    return;
  }
  const tracker = window as Window & { dataLayer?: unknown[] };
  (tracker.dataLayer ??= []).push({ event, einsatz });
}
