# Surprise calendar

A bilingual map of upcoming reveals. English and Russian share one layout. Text lives in translation files. Images, coordinates, authors, and download URLs live in shared data. Henford-on-Bagley is the first world. The site opens that world directly. There is no city picker.

## Pages

- `/` sends a visitor to `/en/henford/` or `/ru/henford/`.
- A saved choice wins. Otherwise the browser language is used. Anything that is not Russian falls back to English.
- `/{locale}/{world}/` is the world map.
- `/{locale}/{world}/{release}/` is one lot page.
- The EN / RU switch keeps the current page and does not replay the map intro.

The choice is stored in `localStorage` and in the `reveal-lang` cookie.

## Add a translation

User-facing copy is not written in components.

Interface strings:

- `src/i18n/en.json`
- `src/i18n/ru.json`

World names, the plaque, and lot labels:

- `src/data/worlds/henford/translations/en.json`
- `src/data/worlds/henford/translations/ru.json`

Lot page title, resident copy, and download notes:

- `src/data/worlds/henford/releases/01/en.json`
- `src/data/worlds/henford/releases/01/ru.json`

Keep the same keys in every language. Leave a biography empty until the real text exists. Do not invent facts to fill a gap. Empty biography, trait, fact, and warning fields are left off the page.

Shared data stays language-neutral:

- `src/data/worlds/henford/world.json` — map, plaque position, lot coordinates, release ids, dates
- `src/data/worlds/henford/releases/01/release.json` — authors, date, status, images, download URL

Set `downloadUrl` to the file address when the package is ready. The button stays disabled until then.

## Add a world

1. Copy `src/data/worlds/henford/` to `src/data/worlds/<world-id>/`.
2. Give the world its own map, lots, and release folders. A lot with `releaseId: null` stays closed.
3. Register it in `src/data/worlds/registry.ts` with `id`, `theme`, shared JSON, and translations. Set `default: true` on only one world. The root URL opens that world. The map does not ask the visitor to pick a city.
4. Add a theme file if the country should not use the Henford look. See below.

`getStaticPaths` reads the registry, so a new world appears at `/{locale}/{world-id}/` without a new page file.

## Add a release date to a closed card

In the world’s `world.json`, set that lot’s `releaseDate` to an ISO date (`2026-11-29`). Leave it `null` while the date is unknown. A date is shown on the closed card only. The page formats it with `Intl.DateTimeFormat` for the active language.

## Add a theme

Spacing, type sizes, the page gutter, and the content width live in `src/styles/foundation.css`. Those stay the same for every country.

Colours and fonts for one country live in `src/styles/themes/<theme>.css` under `[data-theme="<theme>"]`. Henford uses Dublin greens, gold, and cream. A new country gets its own file and a `theme` name on its registry record. `Base.astro` puts that name on `<html data-theme>`. Import the new file from `src/styles/global.css`.

## Add a language

1. Add the locale code to `locales` in `src/i18n/config.ts`. `astro.config.ts` reads that list.
2. Add `htmlLang`, `ogLocale`, and `dateLocale` entries in the same file.
3. Copy `src/i18n/en.json` to `src/i18n/<locale>.json` and translate every value.
4. Copy each world’s `translations/en.json` and each release’s `en.json` the same way.
5. Register the new JSON files in `src/data/worlds/registry.ts`.
6. Teach `isLocale` and the root redirect in `src/pages/index.astro` to accept the new code.

No page component needs a copy for the new language. Routes are `/{locale}/{world}/` and `/{locale}/{world}/{release}/`.

## Add a lot

Add a lot object to `world.json` with `x`, `y`, `width`, `height`, `releaseDate`, and `releaseId` (`null` until it has a page). Add matching `order` and `type` strings under `lots` in every world translation file. An opened lot can also have `name`.

For a new release, copy `releases/01/` to the next id, point the lot’s `releaseId` at it, and add the folder to that world in `src/data/worlds/registry.ts`.

A lot page shows only the blocks that have content: an overview image, residents, download facts, a warning, and a download button. Each resident takes a list of images, so one person can have a portrait, an outfit, or both. `imageSide` is `start` or `end` and flips the photo from one row to the next.

## Before publishing

Set `site` in `astro.config.ts` to the public origin. Canonical URLs, `hreflang`, and Open Graph tags use it.

```sh
npm install
npm run dev
npm run build
```
