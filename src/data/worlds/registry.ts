import henfordWorld from "./henford/world.json";
import henfordEn from "./henford/translations/en.json";
import henfordRu from "./henford/translations/ru.json";
import henfordRelease01 from "./henford/releases/01/release.json";
import henfordRelease01En from "./henford/releases/01/en.json";
import henfordRelease01Ru from "./henford/releases/01/ru.json";
import type { Locale } from "../../i18n/config";

export interface ReleaseRecord {
  shared: typeof henfordRelease01;
  translations: Record<Locale, typeof henfordRelease01En>;
}

export interface MapAttribution {
  name: string;
  url: string;
}

type WorldShared = Omit<typeof henfordWorld, "mapAttribution"> & {
  mapAttribution?: MapAttribution;
};

type WorldCopy = Omit<typeof henfordEn, "mapCredit"> & {
  mapCredit?: string;
};

export interface WorldRecord {
  id: string;
  default: boolean;
  theme: string;
  shared: WorldShared;
  translations: Record<Locale, WorldCopy>;
  releases: ReleaseRecord[];
}

export const worlds: WorldRecord[] = [
  {
    id: "henford",
    default: true,
    theme: "henford",
    shared: henfordWorld,
    translations: { en: henfordEn, ru: henfordRu },
    releases: [
      {
        shared: henfordRelease01,
        translations: { en: henfordRelease01En, ru: henfordRelease01Ru },
      },
    ],
  },
];

export const defaultWorldId = worlds.find((world) => world.default)?.id ?? worlds[0].id;

export function findWorld(worldId: string): WorldRecord | undefined {
  return worlds.find((world) => world.id === worldId);
}
