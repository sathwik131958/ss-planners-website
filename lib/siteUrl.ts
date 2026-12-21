import site from "@/data/site.json";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public address used in the sitemap and link previews. Netlify provides URL at build time. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercel && `https://${vercel}`) || process.env.URL || site.siteUrl
).replace(/\/$/, "");
