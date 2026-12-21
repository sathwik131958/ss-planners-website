import type { MetadataRoute } from "next";
import { href, languages } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { navItems } from "@/lib/site";
import { siteUrl } from "@/lib/siteUrl";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navItems.map(([, path]) => path as string), ...projects.map((p) => `/projects/${p.slug}`)];
  const url = (lang: (typeof languages)[number], path: string) => `${siteUrl}${href(lang, path)}/`;

  return paths.flatMap((path) =>
    languages.map((lang) => ({
      url: url(lang, path),
      alternates: { languages: { en: url("en", path), te: url("te", path) } },
    })),
  );
}
