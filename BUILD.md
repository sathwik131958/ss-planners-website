# BUILD.md: SS Planners & Constructions demo website

> Instructions for Claude Code. Read this file fully, then read `Builder-Website-Requirements.md` for the reasoning behind each requirement. If the two conflict, this file wins for the demo.

## 1. Context

- **Client:** SS Planners & Constructions (proprietor Dumpeti Nagaraju), Parkal, Telangana. Licensed surveyor and building planner, turnkey house builder.
- **Services:** house construction (design + build, materials and labour included), building planning, LRS and layouts, municipality and gram panchayat plan approvals, land survey and measurement. Vastu-based homes are a selling point.
- **Areas served:** Parkal, Hanumakonda, Warangal.
- **Goal of the site:** win **new customers**, not manage existing projects. Every page must push the visitor toward a call, WhatsApp, estimate or site visit.
- **This build is a DEMO** to show the client. It is built properly, so it becomes Phase 1 if he agrees. Content is sample data and must be easy to swap.
- **Core idea:** answer three questions fast: *Can I trust him? Can I afford him? Can I see proof?*

## 2. Decisions (already made, do not re-ask)

- **Stack:** Next.js (App Router, TypeScript) + Tailwind CSS. Static export (`output: 'export'`). No backend.
- **Languages:** English + Telugu, routed as `/en/...` and `/te/...` with a visible toggle. Redirect `/` to `/en`.
- **Content:** all text and numbers live in `/data/*.json`. Components contain no hard-coded business content.
- **Rates (sample):** Basic ₹1,800, **Standard ₹2,000**, Premium ₹2,400 per sq ft.
- **Brand:** orange `#F26A21`, navy `#1B3A6B`, teal `#2FB5A8`, off-white `#F7FAFC`. Recreate the "SS" mark as simple text or SVG. Do not copy his logo.
- **Demo mode:** a slim "Sample data for demo" banner, controlled by `demoMode` in `site.json`.
- **Images:** the owner will add real/Google images later. Use a `SafeImage` component that shows a neutral placeholder if a file is missing (see section 7).
- **Mobile-first.** Most visitors will be on phones over 4G.

## 3. Tech and structure

```
/app
  /[lang]
    layout.tsx            header, footer, sticky buttons, banner, fonts
    page.tsx              Home
    packages/page.tsx
    estimator/page.tsx
    services/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    process/page.tsx
    daily-update/page.tsx
    team/page.tsx
    plans/page.tsx
    faq/page.tsx
    contact/page.tsx      enquiry form + book a visit
/components               Header, Footer, LangToggle, StickyActions, Hero, PackageCard,
                          MaterialsTable, EstimatorForm, ProjectCard, Timeline, StageGallery,
                          PlanFilter, ChatMock, FAQAccordion, LeadForm, SlotPicker,
                          SafeImage, DemoBanner, SectionHeading
/data                     site.json, packages.json, rates.json, services.json, projects.json,
                          team.json, plans.json, process.json, faq.json, dailyUpdate.json
/lib                      i18n.ts (t helper, getLocalized), estimate.ts, whatsapp.ts
/public/images            see section 7
```

- Every translatable field in JSON is `{ "en": "...", "te": "..." }`. Provide a `t(field, lang)` helper.
- Use `next/font` for **Noto Sans Telugu** plus a Latin font. Telugu must render correctly everywhere.
- Use `generateStaticParams` for `[lang]` and `projects/[slug]`.
- Set per-page metadata (title, description, Open Graph) in both languages. Add `LocalBusiness` JSON-LD (name, phone, areas served) and a sitemap.

## 4. Data shapes

**site.json**
```json
{
  "demoMode": true,
  "businessName": "SS Planners & Constructions",
  "tagline": { "en": "...", "te": "..." },
  "owner": "Dumpeti Nagaraju",
  "phones": ["9948800378", "9347393582", "9392006729"],
  "whatsapp": "919948800378",
  "whatsappPrefill": { "en": "Hi, I'm interested in building a house.", "te": "..." },
  "office": "Church opposite, Vellampally Road, Parkal",
  "areas": ["Parkal", "Hanumakonda", "Warangal"],
  "licenseNumber": null
}
```
Phone numbers come from his business card. The first is assumed to be WhatsApp. Mark as "confirm with client" in a code comment. `licenseNumber: null` shows "Licence details coming soon" in the demo.

**packages.json**: array of
`{ id, name{en,te}, ratePerSqft, highlight, inclusions[{en,te}], exclusions[{en,te}], materials[{item{en,te}, brand, grade}] }`
Materials per package: cement, steel, bricks/blocks, sand, flooring, doors/windows, electrical, plumbing, paint. Use plausible sample brands and mark them as samples. Show the "what's extra" list clearly.

**rates.json**
```json
{
  "currency": "INR",
  "rangePercent": 8,
  "floorFactor": { "G": 1.0, "G+1": 0.97, "G+2": 0.95 },
  "plotHelper": { "coveragePercent": 65 },
  "disclaimer": { "en": "Indicative estimate. Final quote after site visit.", "te": "..." }
}
```

**projects.json**: 4 sample projects (Parkal, Hanumakonda, Warangal, one nearby village). Each:
`{ slug, title{en,te}, location, builtUpArea, floors, budget, plannedMonths, actualMonths, delayReason{en,te}|null, package, stages[{name{en,te}, date, photos[]}], video, testimonial{name, location, quote{en,te}}, isSample: true }`
Make the numbers realistic (e.g., 1,200 sq ft at ~₹2,000 = ~₹24 lakh). Show a mix: two on time, two slightly late with honest reasons. Honest delay reasons build trust.

**services.json**: construction, building plans, LRS and layouts, municipality and panchayat plans, land survey. Each has `{ id, title, summary, steps[], cta }`.

**plans.json**: 10-12 sample plans with `{ id, title, plotSizeSqYards, facing, bhk, vastuCompliant, image }`.

**process.json**: 7 build stages, each with title, description and 2-3 quality checks (e.g., curing duration, slab level check, plumbing pressure test, electrical earthing test). Plus payment stages and warranty text.

**dailyUpdate.json**: 2 realistic sample daily reports (date, work done, labour count, photos, next-day plan), rendered as a WhatsApp-style chat.

**team.json**, **faq.json**: 12+ real-sounding FAQs (delays, hidden costs, approvals, LRS, Vastu, loans, materials, warranty, payment stages).

## 5. Pages: what each must do

| Page | Must contain | Primary CTA |
|---|---|---|
| **Home** | One-line promise; "Licensed surveyor and builder" trust badge; areas served; 3 proofs (fixed price, daily updates, on-time record); featured project; estimator teaser; services strip; testimonials | Get free estimate / WhatsApp |
| **Packages** | 3 tiers with Standard highlighted; inclusions, exclusions, materials table; "what's extra" | Estimate my budget |
| **Estimator** | Inputs: built-up area (sq ft), floors, package. Optional plot helper: plot size in sq yards → suggested built-up area. Output: price range + disclaimer. Phone number is required to "send detailed estimate" (demo: show success and WhatsApp link) | Get detailed quote |
| **Services** | 5 services, each with a short "how it works" | Enquire |
| **Projects** | Grid with filters (area, size, package); detail page with planned vs actual timeline, stage photo timeline, video slot, testimonial | Visit a site / Enquire |
| **Process** | Stage timeline with quality checks, payment stages, approvals, warranty | Book consultation |
| **Daily Update** | WhatsApp-style mock chat of a sample report and an explanation of the promise | Enquire |
| **Team** | Roles, experience, in-house vs subcontract disclosure | Enquire |
| **Plans** | Filter by plot size, facing, BHK, Vastu; "Customise this plan" | WhatsApp with plan prefilled |
| **FAQ** | Accordion | WhatsApp us |
| **Contact** | Short enquiry form (name, phone, location, plot size, budget range, own plot yes/no, timeline) and a slot picker for site visit | Submit |

**Global:** sticky bottom bar on mobile with **Call**, **WhatsApp** and **Get estimate**. Header has the language toggle. Footer has address, phones, areas, hours and quick links.

## 6. Behaviours

- **Estimator math** (`/lib/estimate.ts`): `base = area * ratePerSqft * floorFactor`. `low = base * (1 - range%)`, `high = base * (1 + range%)`. Format in Indian numbering (lakh/crore) as "₹X.X lakh". Plot helper: `suggestedBuiltUp = plotSqYards * 9 * coverage% * floorsCount`. Add unit tests for the math.
- **Forms (demo):** validate with a lightweight schema (Indian 10-digit mobile). On submit show a success state, log the payload to the console, and offer an "Open in WhatsApp" link with the form details prefilled (`/lib/whatsapp.ts`). Add a clear comment marking where a real API call goes in Phase 1.
- **Slot picker:** next 14 days, morning/afternoon/evening slots, front-end only.
- **WhatsApp links:** `https://wa.me/<number>?text=<encoded prefill>`, localized to the active language.
- **Language toggle:** keeps the user on the same page in the other language.

## 7. Images

- Folder convention:
  - `/public/images/hero.jpg`
  - `/public/images/projects/<slug>/01.jpg ... 10.jpg`
  - `/public/images/plans/<id>.jpg`
  - `/public/images/team/<name>.jpg`
- Build `SafeImage`: renders the image if present and a neutral placeholder block (with an icon and "Sample image") if missing or failing. Pages must look finished even with zero images.
- Do not download or hotlink copyrighted images. The owner will add images himself. Add a `README` in `/public/images` listing the expected filenames.

## 8. Quality bar

- Mobile-first layouts, tested at 360px, 768px and 1280px widths.
- Large tap targets (at least 44px). Readable font sizes, especially in Telugu.
- Lighthouse targets: performance 90+, accessibility 90+, SEO 90+. Use `next/image` for real images and lazy load below the fold.
- Semantic HTML, alt text, visible focus states, good colour contrast (check orange-on-white text).
- No hard-coded business text in components. No lorem ipsum.
- Telugu translations: write natural, simple Telugu. Add a `TRANSLATION_REVIEW.md` listing the keys that a native speaker should review.

## 9. Build order (commit after each step)

1. Scaffold the project, Tailwind, fonts, i18n routing, theme tokens, layout, header/footer, sticky bar, demo banner.
2. Create all `/data` files with sample content (English + Telugu).
3. Packages, Estimator (with tests) and Contact (the conversion core).
4. Projects list and detail pages.
5. Services, Process, Daily Update, Team, Plans, FAQ.
6. Home page last, assembled from existing components.
7. SEO (metadata, JSON-LD, sitemap), accessibility and performance pass, mobile check.
8. Write a short `README.md` covering how to run, how to swap content and images, and how to deploy to Vercel or Netlify.

Run `npm run build` and `npm run lint` after each major step and fix errors before moving on.

## 10. Definition of done

- All pages exist in both languages and link correctly.
- Estimator returns correct ranges (tests pass) and the lead flow reaches the success and WhatsApp step.
- Site builds statically with no errors and deploys with one command.
- Swapping content means editing JSON and dropping images in. No code change needed.
- Every page has one clear CTA and the sticky call/WhatsApp bar works on mobile.
- Sample content is clearly marked as sample while `demoMode` is true.

## 11. Out of scope for the demo

Client portal or project tracker, mobile app, full 3D models, real backend or database, payments, blog. Note in the README where Phase 1 would add the backend (lead storage, notifications).

## 12. Working rules for Claude Code

- Ask no questions unless something blocks the build. Make a sensible choice, note it in the README, and continue.
- Prefer small reusable components over page-specific code.
- Keep dependencies minimal.
- Do not invent facts about the client (licence numbers, awards, years in business). Use clearly marked placeholders.
