export const locales = ["en", "ru"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookie = "reveal-lang";

export const localeStorageKey = "reveal-lang";

export const htmlLang: Record<Locale, string> = {
  en: "en",
  ru: "ru",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ru: "ru_RU",
};

export const dateLocale: Record<Locale, string> = {
  en: "en-GB",
  ru: "ru-RU",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "ru";
}

export function localeFromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;
  const tags = header
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase())
    .filter((tag): tag is string => Boolean(tag));
  for (const tag of tags) {
    if (tag.startsWith("ru")) return "ru";
    if (tag.startsWith("en")) return "en";
  }
  return defaultLocale;
}

export function worldPath(locale: Locale, world = "henford"): string {
  return `/${locale}/${world}/`;
}

export function releasePath(locale: Locale, releaseId: string, world = "henford"): string {
  return `/${locale}/${world}/${releaseId}/`;
}

export function swapLocale(pathname: string, locale: Locale): string {
  const next = pathname.replace(/^\/(en|ru)(?=\/|$)/, `/${locale}`);
  return next.endsWith("/") ? next : `${next}/`;
}
