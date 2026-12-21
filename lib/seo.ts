import type { Metadata } from "next";
import pages from "@/data/pages.json";
import { href, type Lang, t } from "./i18n";
import { site } from "./site";

export type PageKey = keyof typeof pages;

export function buildMetadata(lang: Lang, path: string, title: string, description: string): Metadata {
  const fullTitle = `${title} | ${site.businessName}`;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `${href(lang, path)}/`,
      languages: { en: `${href("en", path)}/`, te: `${href("te", path)}/` },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${href(lang, path)}/`,
      siteName: site.businessName,
      locale: lang === "te" ? "te_IN" : "en_IN",
      type: "website",
    },
  };
}

export function pageMetadata(page: PageKey, lang: Lang, path: string): Metadata {
  return buildMetadata(lang, path, t(pages[page].metaTitle, lang), t(pages[page].description, lang));
}
