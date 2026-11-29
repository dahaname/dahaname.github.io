import { defineMiddleware } from "astro:middleware";
import { defaultWorldId } from "./data/worlds/registry";
import { isLocale, localeCookie, localeFromAcceptLanguage, worldPath } from "./i18n/config";

export const onRequest = defineMiddleware((context, next) => {
  if (context.url.pathname !== "/" || context.isPrerendered) return next();

  const saved = context.cookies.get(localeCookie)?.value;
  const locale = isLocale(saved)
    ? saved
    : localeFromAcceptLanguage(context.request.headers.get("accept-language"));

  context.cookies.set(localeCookie, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return context.redirect(worldPath(locale, defaultWorldId));
});
