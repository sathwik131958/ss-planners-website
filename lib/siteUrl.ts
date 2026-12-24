const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public address used in the sitemap and link previews. Netlify provides URL at build time. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercel && `https://${vercel}`) || process.env.URL || process.env.ADMIN_ORIGIN || "http://localhost:3000"
).replace(/\/$/, "");
