# SS Planners & Constructions: demo website

A mobile-first, English and Telugu website built to turn visitors into calls, WhatsApp chats,
estimates and site visits. It is a static Next.js site with no backend.

## Run it

Needs Node 20.19 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # estimator, validation and WhatsApp link tests
npm run lint
npm run build    # static site in out/
npm start        # serve out/ (fetches the "serve" tool the first time)
```

## Deploy (one command)

```bash
npx vercel --prod                      # Vercel
npx netlify deploy --build --prod      # Netlify
```

Both ask you to log in and set up the project the first time. Any static host also works: run
`npm run build` and upload `out/`.

The sitemap and link previews need the site's public address. Vercel and Netlify supply it
during their builds. Elsewhere, set `siteUrl` in `data/site.json` (it is `https://example.com` now).

## Change the content

All business text and numbers are in `data/`. Edit, rebuild, redeploy. Every translatable field
is `{ "en": "...", "te": "..." }`.

| To change | Edit |
| --- | --- |
| Name, phones, WhatsApp number, address, hours, licence number, areas | `site.json` |
| Package rates, inclusions, exclusions, material brands | `packages.json` |
| Estimate range %, floor factors, plot coverage, disclaimer | `rates.json` |
| Projects (add one by copying a block and giving it a new `slug`) | `projects.json` |
| Services, team, house plans, FAQ | `services.json`, `team.json`, `plans.json`, `faq.json` |
| Build stages, quality checks, payments, approvals, warranty | `process.json` |
| Sample daily reports | `dailyUpdate.json` |
| Page headings, intros, search titles and descriptions | `pages.json` |
| Buttons and labels | `ui.json` |

Images go in `public/images/`; the file names are listed in
[`public/images/README.md`](public/images/README.md). Missing images show a placeholder.
A project video is a YouTube link (or a file path) in that project's `video` field.

Telugu text needs a native speaker's check: see [`TRANSLATION_REVIEW.md`](TRANSLATION_REVIEW.md).

## Before showing or launching

**Confirm with the client.** The site states these, and most are assumptions:

- The first phone number (9948800378) takes calls and is on WhatsApp.
- Rates of ₹1,800 / ₹2,000 / ₹2,400, the ±8% range, floor factors and 65% plot coverage.
- Inclusions, exclusions and material brands.
- **A daily update really is sent for every site.** Do not publish that promise otherwise.
- Which work is in-house and which is subcontracted.
- Quality checks, curing periods, payment percentages and warranty years.
- The FAQ answers, working hours, and help with LRS, approvals and bank loan papers.

**Going live.** Replace all sample projects, testimonials, team entries, plans and daily reports
first, then set `demoMode` to `false` in `site.json`. That only removes the banner and "Sample"
tags; it does not remove sample content. Also search `data/` for "sample" / "నమూనా" and rewrite
those sentences.

**Search engines.** The demo can be indexed. If you put it on a public address while it still has
sample testimonials under the business's name, set `hideFromSearch` to `true` in `site.json`.
This lowers the Lighthouse SEO score while it is on.

## What the demo does not do

Forms save and send **nothing**. They validate, log the details to the browser console and offer
a WhatsApp message with the details filled in. The owner gets a lead only if the visitor sends it.
Visit slots are not checked for availability.

**Phase 1** would add, starting at `submitLead()` in `lib/leads.ts`:

- lead storage and instant owner notification (WhatsApp, SMS or email)
- visit confirmations to customer and owner, and server-side spam protection
- analytics and lead source tracking
- Google Business Profile setup, and an easy way for the client to edit content

Out of scope: client portal, mobile app, 3D models, payments and blog.

## Choices made while building

- UI labels and page headings are in two extra data files, `ui.json` and `pages.json`.
- Package rates are in `packages.json`; `rates.json` holds the rest of the estimator settings.
- The estimator shows the range at once and asks for a phone number only for the detailed quote.
  The entered area is the total across all floors.
- Orange text and buttons use a darker shade (`#B84A0C`) so they stay readable. The brand orange
  is used for decoration.
- The 404 page is one page in both languages.
- Images are not resized at build time, so compress them before adding.
- The team page does not invent names or years of experience; it shows placeholders.

## Code layout

```
app/[lang]/     one folder per page
components/     reusable pieces
data/           all content
lib/            estimate maths, validation, WhatsApp links, i18n, SEO
```
