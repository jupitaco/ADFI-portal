import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "fr", "pt"],

  // Used when no locale matches
  defaultLocale: "en",
  // pathnames: {
  //   "/": "/",
  //   "/pathnames": {
  //     en: "/pathnames",
  //     fr: "/pfadnamen",
  //     pt: "/patnamen",
  //   },
  // },
  // pathnames: {
  //   "/contact": {
  //     en: "/contact-me",
  //     fr: "/contactez-moi",
  //     pt: "/kontaktiere-mich",
  //   },
  // },
  pathnames: {
    "/": "/",
    "/pathnames": {
      en: "/pathnames",
      fr: "/pfadnamen",
      pt: "/patnamen",
    },
    "/country/:slug": {
      en: "/country/:slug",
      fr: "/pays/:slug",
      pt: "/pais/:slug",
    },
    "/indicator/:slug": {
      en: "/indicator/:slug",
      fr: "/indicateur/:slug",
      pt: "/indicador/:slug",
    },
  },
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
