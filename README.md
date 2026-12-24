# SS Planners & Constructions

A mobile-first, English and Telugu website built to turn visitors into calls, WhatsApp chats,
estimates and site visits. Public project management now uses a Next.js server and Supabase.
See [Admin setup and deployment](docs/ADMIN_SETUP.md) before deploying.

## Run it

Needs Node 20.19 or newer.

```bash
npm ci
npm run dev      # http://localhost:3000
npm test         # estimator, validation and WhatsApp link tests
npm run lint
npm run build    # production Next.js server build
npm start        # production Next.js server
```

## Deploy (one command)

```bash
npx vercel --prod                      # Vercel
npx netlify deploy --build --prod      # Netlify
```

Use a host supporting the Next.js server runtime; static-only hosting is no longer supported.
Configure the services and secrets in [Admin setup](docs/ADMIN_SETUP.md) and deploy
with the provider's Next.js integration.

The sitemap and link previews need the site's public address. Vercel and Netlify supply it
during their builds. Elsewhere, set `NEXT_PUBLIC_SITE_URL` in the hosting environment.

## Change the content

All business text and numbers are in `data/`. Edit, rebuild, redeploy. Every translatable field
is `{ "en": "...", "te": "..." }`.

| To change | Edit |
| --- | --- |
| Name, phones, WhatsApp number, address, hours, licence number, areas | `site.json` |
| Construction package specifications and price range | `constructionPackage.ts` |
| Estimator calculation using the supplied per sq ft range | `lib/estimate.ts` |
| Projects | Admin editor |
| Services, team, FAQ | `services.json`, `team.json`, `faq.json` |
| Build stages, quality checks and approvals | `process.json` |
| Page headings, intros, search titles and descriptions | `pages.json` |
| Buttons and labels | `ui.json` |

Images go in `public/images/`; the file names are listed in
[`public/images/README.md`](public/images/README.md). Missing images show a placeholder.

Telugu text needs a native speaker's check: see [`TRANSLATION_REVIEW.md`](TRANSLATION_REVIEW.md).

## Before launch

Confirm the public contact numbers, office address, service claims, estimator price range,
and any displayed construction commitments with the business owner. The old sample projects,
plans, reports, staff entries, hours and warranty examples have been removed. Projects entered
in the Admin are listed privately as drafts and appear publicly after publishing.
