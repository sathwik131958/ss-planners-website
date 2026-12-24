import type { MetadataRoute } from "next";
import { href, languages } from "@/lib/i18n";
import { publishedProjects } from "@/lib/managed-projects";
import { navItems } from "@/lib/site";
import { siteUrl } from "@/lib/siteUrl";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects=await publishedProjects();
  const paths = [...navItems.map(([, path]) => path as string), ...projects.map((p) => `/projects/${p.slug}`)];
  const url = (lang: (typeof languages)[number], path: string) => `${siteUrl}${href(lang, path)}/`;

  return paths.flatMap((path) =>
    languages.map((lang) => ({
      url: url(lang, path),
      alternates: { languages: { en: url("en", path), te: url("te", path) } },
    })),
  );
}
