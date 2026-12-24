import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/siteUrl";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: site.hideFromSearch ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/", disallow: ["/admin/", "/api/admin/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
