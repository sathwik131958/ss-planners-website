# Builder Website: Requirements Document

**Client:** Civil engineer and turnkey house builder (designs plans and builds end to end, materials and labour included)
**Primary goal:** Win **new customers** (not manage existing projects)
**Status:** Draft v1 for client review

---

## 1. Purpose and Vision

A website that turns a stranger searching for a home builder into a booked consultation by answering three questions fast:

1. **Can I trust him?**
2. **Can I afford him?**
3. **Can I see proof?**

Most builder sites are brochures. This one competes on **transparency**: fixed package prices, material specs, delivery records, and visit-able past projects.

---

## 2. Business Analysis (BA View)

### 2.1 Business goals and KPIs

| ID | Business goal | KPI | Target (agree with client) |
|----|---------------|-----|----------------------------|
| BG-1 | Generate qualified new leads | Enquiries per month | TBD |
| BG-2 | Convert leads to site visits or consultations | Lead → visit rate | TBD |
| BG-3 | Reduce time wasted on unserious leads | Share of leads with budget and plot filled | TBD |
| BG-4 | Be found locally | Ranking for "house construction in [city]" and Google Business Profile views | TBD |
| BG-5 | Build credibility versus competitors | Reviews count and case studies published | TBD |

### 2.2 Target users

| Persona | Description | Key need |
|---------|-------------|----------|
| First-time builder | Owns a plot, has never built, anxious about cost and cheating | Clear price and a process they can follow |
| Working couple | Busy, can't visit the site often | Updates and reliable delivery |
| NRI / out-of-town owner | Owns land, lives elsewhere | Remote visibility and trust |
| Budget-conscious family | Fixed budget, loan-dependent | Cost certainty and no overruns |

### 2.3 Customer fears (the root of all requirements)

| Code | Fear |
|------|------|
| F1 | Poor quality or cheaper materials swapped in |
| F2 | Cost overruns and hidden charges |
| F3 | Delays and missed handover dates |
| F4 | Not knowing what's happening on site |
| F5 | Unskilled labour or unaccountable subcontractors |
| F6 | The builder has no real track record |
| F7 | Can't picture the result before committing |
| F8 | Don't know the rough budget before talking to someone |

---

## 3. Alignment Matrix (Fear → Goal → UX → Requirement)

This is how everything lines up. Each fear is answered by a UX element, implemented by a specific requirement, and measured by a business goal.

| Fear | Business goal | UX answer | Requirement(s) | Content needed from client |
|------|---------------|-----------|----------------|----------------------------|
| F1 Quality | BG-5 | Materials table + stage-wise quality checks | FR-02, FR-08 | Material brands, grades, checkpoint list |
| F2 Cost | BG-1, BG-3 | Fixed packages, inclusions/exclusions, estimator | FR-02, FR-03 | Per-sq-ft rates, what's extra |
| F3 Delay | BG-5 | Planned vs actual timelines on case studies | FR-04 | Dates of past projects, reasons for delays |
| F4 Visibility | BG-2 | Sample daily update page, a stated daily-update promise | FR-09 | 2-3 real sample updates |
| F5 Labour | BG-5 | Team page, in-house vs subcontract disclosure | FR-07 | Team photos, experience, roles |
| F6 Track record | BG-2, BG-5 | 3-5 detailed case studies, visit-able sites, testimonials | FR-04, FR-16 | Photos, videos, customer contacts or testimonials |
| F7 Visualisation | BG-2 | Walkthrough videos, 360° photos, sample plans (no costly 3D) | FR-13, FR-14 | Videos, plans, elevations |
| F8 Budget | BG-1, BG-3 | Instant estimate range | FR-03 | Rate card |

**Alignment rule:** if a proposed feature does not answer a fear or move a KPI, it is out of scope for v1.

---

## 4. Customer Journey and UX View

### 4.1 Funnel

**Find** (Google / Instagram / referral) → **Trust** (proof, transparency) → **Qualify** (estimator, short form) → **Contact** (WhatsApp / call / booking) → **Consultation / site visit**

### 4.2 Sitemap and page purpose

| Page | Question it must answer | Primary CTA |
|------|-------------------------|-------------|
| Home | Who is he, what is his promise, is he credible? | Get free estimate / WhatsApp |
| Packages | What does it cost and what do I get? | Estimate my budget |
| Estimator | What will my house roughly cost? | Get detailed quote (phone) |
| Projects (list + detail) | Has he built homes like mine, on time and on budget? | Visit a site / Enquire |
| Our Process and Quality | How does he build and control quality? | Book consultation |
| Sample Daily Update | What will I see while it's being built? | Enquire |
| Team | Who will actually build my house? | Enquire |
| Plans Gallery (Should) | What could my house look like? | Customise this plan |
| FAQ | Delays? Hidden costs? Approvals? | WhatsApp us |
| Contact / Book Visit | How do I reach him? | Submit enquiry / book slot |

### 4.3 UX principles

1. **Mobile-first.** Most traffic will come from phones via Google, Instagram or a WhatsApp forward.
2. **One clear CTA per screen.** Free estimate or WhatsApp, always visible (sticky).
3. **Real over polished.** Real project photos, real names and locations. No stock images.
4. **Show prices and specifics.** Specifics build trust; vague phrases ("premium quality") don't.
5. **Short forms.** Only ask what's needed to qualify a lead.
6. **Fast and light.** Works on slow 4G; compressed images and lazy loading.
7. **Local language.** Confirm with the client whether a regional language version is needed.

---

## 5. Functional Requirements

Priority uses MoSCoW: **M**ust, **S**hould, **C**ould, **W**on't (v1).

| ID | Requirement | Priority | Acceptance criteria |
|----|-------------|----------|---------------------|
| FR-01 | **Home page** with a one-line promise, hero project, 3 trust proofs, and two CTAs (estimate, WhatsApp) | M | Loads under 3s on 4G; both CTAs visible without scrolling on mobile |
| FR-02 | **Packages page**: Basic / Standard / Premium with per-sq-ft rate, inclusions, exclusions, and a materials table (brand and grade) | M | Each package lists at least cement, steel, bricks/blocks, flooring, electrical, plumbing and paint; "what's extra" is stated |
| FR-03 | **Cost estimator**: inputs of plot/built-up area, floors, and package; outputs a price range with disclaimer; phone number needed to receive the detailed estimate | M | Result appears in under 2 seconds; the lead is saved and the owner is notified; formula is reviewed and signed off by client |
| FR-04 | **Case studies** (3-5 minimum): location, size, budget, planned vs actual timeline, stage photos, video, testimonial | M | Each study has at least 10 photos, planned and actual dates, and one testimonial |
| FR-05 | **Enquiry form** with name, phone, location, plot size, budget range, "own plot?", and timeline | M | Validated phone number; spam protection; owner gets an instant notification (WhatsApp/email/SMS) |
| FR-06 | **WhatsApp click-to-chat**, sticky on every page, with a prefilled message | M | Opens WhatsApp with context text on mobile and desktop |
| FR-07 | **Team and labour page**: engineer, site supervisor, in-house crew vs subcontractors, years of experience | M | Names, photos and roles shown; disclosure of subcontracting included |
| FR-08 | **Process and quality page**: 6-7 build stages with quality checks at each (e.g., curing, slab, plumbing pressure test), payment stages, approvals, warranty | M | Every stage lists at least one check; warranty terms stated |
| FR-09 | **Sample daily update page**: a real example of the daily report (date, work done, photos, labour count, next-day plan) and the delivery channel | M | At least 2 real samples; client confirms this is actually delivered |
| FR-10 | **Book a site visit / consultation**: pick a date and time slot | M | Confirmation sent to customer and owner |
| FR-11 | **Local SEO**: Google Business Profile, page titles and meta, schema markup, sitemap, and fast mobile performance | M | Business profile verified; pages indexed; target keywords agreed |
| FR-12 | **Analytics and lead source tracking** (which page, channel and campaign produced each lead) | M | Dashboard shows enquiries by source |
| FR-13 | **Plan and elevation gallery**, filterable by plot size, facing and BHK | S | Filters work on mobile; each plan has a "Customise this" CTA |
| FR-14 | **Walkthrough videos and 360° photos** of completed homes | S | Embedded without slowing the page |
| FR-15 | **FAQ** covering delays, hidden costs, approvals, loans and materials | S | At least 12 questions, based on real customer questions |
| FR-16 | **Reviews and testimonials**: Google reviews widget and video testimonials | S | Live Google rating shown; testimonials credited with name and location |
| FR-17 | **Simple admin / CMS**: the client can add projects, edit prices and view leads without a developer | S | Non-technical user can add a project in under 15 minutes |
| FR-18 | Blog and SEO articles | C | Deferred |
| FR-19 | EMI / loan calculator | C | Deferred |
| FR-20 | Referral offer | C | Deferred |
| FR-21 | Paid 3D design add-on, offered after commitment | C | Offer as a service, not a site feature |
| FR-22 | Client project portal / tracker for existing customers | W | Out of scope for v1 (serves existing clients) |
| FR-23 | Mobile app | W | Out of scope |
| FR-24 | Full 3D walkthrough models on the site | W | Too costly and slow for v1 |

---

## 6. Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | **Performance:** main pages load in under 3 seconds on 4G; optimised images |
| NFR-2 | **Responsive:** works on small Android phones through desktop |
| NFR-3 | **Accessibility:** readable fonts, good contrast, tap targets sized for thumbs |
| NFR-4 | **Security and privacy:** HTTPS; spam and bot protection; consent notice where phone numbers are collected; leads stored securely |
| NFR-5 | **Reliability:** reliable hosting, regular backups, uptime monitoring |
| NFR-6 | **Maintainability:** content editable without code; documented handover |
| NFR-7 | **SEO:** semantic markup, clean URLs, structured data |

---

## 7. Content Requirements (client dependencies)

This is the largest risk. The site is only as good as this content.

- [ ] Logo, brand colours (if any), and business name/tagline
- [ ] Package rate card with inclusions, exclusions and material brands
- [ ] 3-5 completed projects: location, size, budget, planned and actual dates, 10+ photos each, a short video if available
- [ ] Customer testimonials (video preferred) and permission to share contact for verification
- [ ] Team photos, roles and experience
- [ ] 2-3 real sample daily updates (with customer permission)
- [ ] Floor plans and elevations (5-10 samples)
- [ ] Process stages and quality checkpoints
- [ ] Warranty terms and approval/permit handling
- [ ] Phone, WhatsApp number, office address, working hours, Google Business Profile access

**Content deadline:** to be agreed in week 1. Development must not wait on content past this date.

---

## 8. Scope and Phasing (PMO View)

| Phase | Scope | Outcome |
|-------|-------|---------|
| **Phase 0: Discovery (week 1)** | Client call, goals and KPIs, competitor review, content checklist | Signed-off requirements |
| **Phase 1: MVP (weeks 2-4)** | FR-01 to FR-12 | Live site collecting leads |
| **Phase 2: Lead engine** | FR-13 to FR-17 | Higher-quality leads and easier updates |
| **Phase 3: Growth** | FR-18 to FR-21, conversion tuning | Lower cost per lead |

**Change control:** new requests go through a short impact check (does it answer a fear or move a KPI? what does it cost in time?) before entering scope.

---

## 9. Risks, Assumptions, Dependencies

### Risks
| Risk | Impact | Mitigation |
|------|--------|-----------|
| Client delays supplying content | Launch slips | Content deadline, checklist, placeholder-free launch rule |
| Client unwilling to show prices or delivery records | Weak trust story | Decide in discovery; show ranges if exact rates aren't possible |
| Daily-update promise not delivered in practice | Reputation damage | Confirm real process before publishing the promise |
| Slow lead follow-up | Leads go cold | Instant notifications; target reply within 1-2 hours |
| Scope creep (app, 3D, portal) | Budget and time overrun | MoSCoW and change control |
| Site goes stale | Trust decays | CMS (FR-17) and a monthly update habit |

### Assumptions
- Client owns or can obtain real project photos and videos.
- One person on the client side is responsible for approving content and answering leads.
- The service area is limited to the client's operating cities.

### Dependencies
- Client content (Section 7)
- Domain, hosting and Google Business Profile access
- WhatsApp Business number

---

## 10. Open Questions for the Client

1. Where do leads come from today, and what share become signed projects?
2. Why do prospects choose someone else? (Price, trust, timing?)
3. Will he publish package prices and material brands?
4. How many projects can he show with full photos and records?
5. Does he actually send daily updates today? Who sends them?
6. What delivery record can he show (promised vs actual)?
7. Which cities or areas does he serve?
8. Is a regional-language version needed?
9. Who answers enquiries, and how quickly?
10. Target enquiries per month, and monthly marketing budget (if any)?

---

## 11. Success Measures (first 90 days)

- Enquiries per month (vs baseline)
- Estimator completions and conversion to enquiry
- Share of leads that book a site visit
- Share of leads with complete qualifying details
- Google Business Profile views, calls and direction requests
- Cost per lead, if ads are run

---

## 12. Suggested Technical Approach (for the developer)

- **Frontend:** a fast, mobile-first site (e.g., Next.js or similar static/SSR framework).
- **Content management:** a lightweight CMS or admin for projects, packages and leads.
- **Leads:** stored in a database and pushed instantly to the owner by WhatsApp, email or SMS.
- **Estimator:** simple server-side or client-side formula using the client's rate card.
- **Hosting and analytics:** reliable host with HTTPS, a CDN for images, and basic analytics with source tracking.
- Choose the stack the developer can maintain and hand over comfortably.
