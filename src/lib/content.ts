import uiEn from "../i18n/en.json";
import uiRu from "../i18n/ru.json";
import { dateLocale, isLocale, locales, type Locale } from "../i18n/config";
import { findWorld, worlds, type WorldRecord } from "../data/worlds/registry";

export type ReleaseStatus = "unannounced" | "upcoming" | "published";

export interface LotCopy {
  order: string;
  name?: string;
  type: string;
}

export interface CharacterCopy {
  name: string;
  meta: string;
  traits: string[];
  bio: string;
  alts: Record<string, string>;
}

export interface ReleaseCopy {
  title: string;
  subtitle: string[];
  description: string;
  overviewTitle: string;
  residentsTitle: string;
  downloadTitle: string;
  lotHeading: string;
  charactersHeading: string;
  warningTitle: string;
  warning: string;
  lotFacts: string[];
  characterFacts: string[];
  downloadDetail: string;
  labels: Record<string, string>;
  characters: Record<string, CharacterCopy>;
}

const ui = { en: uiEn, ru: uiRu };

export function getUi(locale: Locale) {
  return ui[locale];
}

export function getWorld(locale: Locale, worldId: string) {
  const world = findWorld(worldId);
  if (!world) return null;
  return presentWorld(world, locale);
}

export function getRelease(locale: Locale, worldId: string, releaseId: string) {
  const world = findWorld(worldId);
  const release = world?.releases.find((entry) => entry.shared.id === releaseId);
  if (!world || !release) return null;
  return {
    ...release.shared,
    status: release.shared.status as ReleaseStatus,
    copy: release.translations[locale] as ReleaseCopy,
    theme: world.theme,
  };
}

export function getLotCopy(locale: Locale, worldId: string, lotId: string): LotCopy {
  const world = findWorld(worldId);
  const lots = world?.translations[locale].lots as Record<string, LotCopy> | undefined;
  const copy = lots?.[lotId];
  if (!copy) {
    throw new Error(`Missing ${locale} copy for lot ${lotId} in ${worldId}`);
  }
  return copy;
}

export function worldPaths() {
  return locales.flatMap((lang) => worlds.map((world) => ({ params: { lang, world: world.id } })));
}

export function releasePaths() {
  return locales.flatMap((lang) =>
    worlds.flatMap((world) =>
      world.releases.map((release) => ({
        params: { lang, world: world.id, release: release.shared.id },
      })),
    ),
  );
}

export function formatReleaseDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(dateLocale[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
}

export function requireLocale(value: string | undefined): Locale {
  if (!isLocale(value)) {
    throw new Error(`Unsupported locale: ${value ?? ""}`);
  }
  return value;
}

export function statusLabel(locale: Locale, status: ReleaseStatus): string {
  return ui[locale].statuses[status];
}

function presentWorld(world: WorldRecord, locale: Locale) {
  return {
    ...world.shared,
    id: world.id,
    theme: world.theme,
    copy: world.translations[locale],
  };
}
