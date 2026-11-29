import { defineConfig } from "astro/config";
import { defaultLocale, locales } from "./src/i18n/config";

export default defineConfig({
  site: "https://dahaname.github.io",
  trailingSlash: "always",
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: "manual",
  },
});
