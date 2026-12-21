import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import pages from "@/data/pages.json";
import { href, type Lang, t } from "./i18n";
import { site } from "./site";

export type PageKey = keyof typeof pages;

export function buildMetadata(lang: Lang, route: string, title: string, description: string): Metadata {
  const fullTitle = `${title} | ${site.businessName}`;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `${href(lang, route)}/`,
      languages: { en: `${href("en", route)}/`, te: `${href("te", route)}/` },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${href(lang, route)}/`,
      siteName: site.businessName,
      locale: lang === "te" ? "te_IN" : "en_IN",
      type: "website",
      // Link previews (e.g. a WhatsApp forward) use the home banner once it has been added.
      ...(existsSync(path.join(process.cwd(), "public/images/hero.jpg")) && { images: ["/images/hero.jpg"] }),
    },
  };
}

export function pageMetadata(page: PageKey, lang: Lang, route: string): Metadata {
  return buildMetadata(lang, route, t(pages[page].metaTitle, lang), t(pages[page].description, lang));
}
