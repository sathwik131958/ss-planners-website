# Website Admin: setup and deployment

## Architecture and hosting change

This app now requires a Next.js Node server (`npm run build`, then `npm start`), Node 20.19+.
Use Vercel's Next.js runtime, a supported Next.js adapter, or a Node host. Do not upload `out/`
to a static host: it cannot authenticate, save projects, or serve private images. Keep HTTPS
enabled. Build/start must use the same configuration and a supported Sharp binary.

Supabase provides Auth, PostgreSQL and a **private** `project-images` bucket. All database/storage
operations use server-only SDK clients. Public visitors have no table or storage policies.
The app session is an opaque random cookie, HttpOnly, SameSite=Strict and Secure in production;
only its hash is stored in PostgreSQL. It expires absolutely after eight hours. Each admin page
and API request verifies the session and sole Admin ID. Deleting/banning the provider account
revokes access. Sign-out deletes the session. No public signup or default credentials exist.

Project drafts and published snapshots are separate JSONB columns. Saving a draft does not
change the live snapshot. Unpublish/archive clears the live snapshot. Reads are not cached,
so published/unpublished changes take effect without deployment. Public lists, Home, Contact
project-prefills and the sitemap all read published snapshots only. Slugs are immutable after
creation and unique in PostgreSQL. A revision guard prevents lost updates between tabs.

## Services and environment

1. Create a Supabase project in the desired region. In its SQL editor, apply
   [`001_admin_projects.sql`](../supabase/migrations/001_admin_projects.sql), then
   [`002_admin_project_removal.sql`](../supabase/migrations/002_admin_project_removal.sql).
2. Leave the bucket private. Do **not** add anonymous/authenticated database or storage policies.
   The service role bypasses RLS; keep its key on the server only. The migration removes table
   privileges from browser roles and limits RPC execution to the service role.
3. In Supabase Auth, disable new-user signup and anonymous sign-in. Enable email/password login.
   Create the sole authorized account through the Supabase dashboard's **Add user** flow with
   a unique strong password, communicated privately. No password is supplied by this repository.
   Use the provider dashboard to reset/recover this account; no public reset/signup endpoint is added.
   Copy that account's UUID, not its email, into `ADMIN_USER_ID`.
   For phone/password sign-in, add and confirm the creator's phone number on this **same** Auth
   user. Enter the phone with its country code on the website. The server checks that confirmed
   number on the sole `ADMIN_USER_ID`, then verifies the password through that user's email
   identity. This password flow does not send SMS or require the Supabase phone provider.
4. Copy [`.env.example`](../.env.example) to `.env.local` for development and set:
   - `SUPABASE_URL`: the Supabase project HTTPS URL.
   - `SUPABASE_ANON_KEY`: provider publishable/anon key, used server-side for password verification.
   - `SUPABASE_SERVICE_ROLE_KEY`: secret service-role key (never `NEXT_PUBLIC_`).
   - `ADMIN_USER_ID`: the sole Auth user UUID.
   - `ADMIN_ORIGIN`: exact admin site origin, e.g. `https://your-domain.example`, no path.
     Local development uses `http://localhost:3000`.
   - `GOOGLE_TRANSLATE_API_KEY`: server-only Google Cloud Translation API key. Enable
     Cloud Translation API for its Google Cloud project before saving new bilingual content.
5. Set the same variables in your hosting provider's server environment. Do not paste real
   secrets into Git, screenshots, documentation, client code, or chat. Use a separate Supabase
   project and Admin for staging. Preview deployment origins need their own explicit configuration.

### Automatic translation key

Create or select a Google Cloud project, connect billing, and enable Cloud Translation API.
Create an API key in **APIs & Services → Credentials**, restrict it to Cloud Translation API,
then set `GOOGLE_TRANSLATE_API_KEY` in `.env.local` and in the hosting provider's server
environment. Restart the local server after changing `.env.local`. Keep the key private.
Drafts and image uploads can be saved before the key is configured. English content can also
be published; English appears on the Telugu page for fields still awaiting translation. Saving
again after the key is configured fills the other language automatically.

## Project content

The website starts with no example projects. The Admin creates drafts under `/admin/projects/`.
Only published Admin projects appear on public project lists, Home, Contact prefill, detail
pages and the sitemap. Previously imported records marked as samples are excluded from both
Admin and public project lists. Without Supabase configuration, the public project list is empty
and the Admin area cannot save projects.

## Using the editor

Open `/admin/sign-in/`, sign in, then Create project. Enter a title in English or Telugu.
The other language is generated when the translation key is configured. The first save generates a unique public URL
from the English title. Both language versions share one record. Floor options run from
`G` through `G+10`. Cost is INR and built-up area is
entered in square feet. The total construction cost starts at the built-up area multiplied by
₹2,000 per sq ft; the editor shows the ₹2,000–₹2,200 range and lets the creator edit the
total cost directly. Previously saved square-metre values display in square feet. Durations are
explicit months; exact dates are optional and chronological. A delay needs a reason.

Save draft to keep changes private, or Save to publish. Preview the saved draft privately
in English/Telugu before publishing. A published
project can have further private draft edits. Unpublish removes it publicly; archive does
the same and marks it archived. Archive is reversible by editing/publishing. Project
removal is available from the Admin's Projects list. Removed projects disappear from the
website and Admin list, while their private history and URL reservation remain stored.

Selecting a cover image creates a draft first when needed, then uploads and saves the cover.
Enter a project title before selecting the image. The cover is required to publish; stage
images are optional. Uploads accept JPEG,
PNG or WebP up to 5 MB/16 megapixels, decodes and re-encodes to WebP, strips metadata and caps
dimensions at 2048 px. Draft uploads are inaccessible to visitors. The serving route checks
that a published snapshot currently references the image; responses are `private, no-store`.
Removing an image from a draft does not remove it from the published snapshot until publishing.
The editor accepts one required cover image and up to five additional images across the
gallery and optional stages. Existing projects with more images retain them; they cannot
add more until below the limit.
Detached private files are retained for safe editing/history; review them before any maintenance
cleanup. No automatic destructive storage cleanup is performed. Back up PostgreSQL **and**
storage objects according to your Supabase plan; database backups alone are not media backups.

## Security and operations

- Every mutation checks the configured Origin and server session, including uploads. Reads of
  admin data also require a session. Login errors do not reveal whether an account exists.
- Login has an atomic shared limit of 10 attempts per five minutes. Anonymous API requests and
  authenticated writes also have database-backed limits. Proxy IP headers are not trusted.
  Add hosting-edge rate limits/body limits for volumetric abuse. Shared login throttling may
  temporarily block the Admin after repeated attempts; wait five minutes.
- Ban the Auth account or delete its rows in `admin_sessions` to revoke all sessions. Rotate
  service keys through the provider and update hosting secrets. Password resets do not remove
  existing app sessions automatically; revoke app sessions during account recovery.
- Admin/preview responses have noindex and no-store headers and cannot be framed. No admin
  records or credentials are sent through the public JSON data files.
- The provider project owner and anyone with a service-role key are privileged operators.
  Do not share that key with other website visitors. Protect the Supabase dashboard with MFA.

## Verification

Run `npm test`, `npm run lint`, `npm run build`. Automated tests cover anonymous denial, CSRF,
session expiry/sign-out/sole-user checks, rate-limit failure, draft/edit/publish/unpublish/archive,
duplicate slugs, revision conflicts, bad dates/amounts/media and decoded-image validation.
The unit lifecycle uses an isolated database fixture; it is not a claim that a live Supabase
project or RLS policies have been tested without your service configuration.

After applying the migration to staging:

1. Confirm anonymous GET/POST/PATCH to `/api/admin/projects/` and `/api/admin/uploads/` fail.
   With the anon key, direct REST table reads/writes and bucket listing must also fail.
2. Sign in; create a draft, save, reload and edit. Preview both languages. Confirm it is absent
   from public lists, Home, sitemap and direct detail URLs. Test an invalid form and confirm that duplicate titles get distinct URLs.
3. Upload a real image with alt text; confirm a visitor cannot read its private image route yet.
4. Publish; confirm list/detail/photo appear. Edit a draft and ensure the live snapshot is unchanged.
   Unpublish and confirm detail/photo return 404 to a visitor. Archive and republish.
5. Sign out; revisit all admin pages and replay a saved write request. It must fail. Verify expiry
   with a shortened staging session expiry or an expired database session row.
6. Review forms, galleries, filters and previews at 320, 375, 768, 1024 and 1440 px, both themes
   and English/Telugu; include a real mobile keyboard and landscape/safe-area check.

Official references: [Supabase password sign-in](https://supabase.com/docs/reference/javascript/auth-signinwithpassword),
[Storage access control](https://supabase.com/docs/guides/storage/security/access-control).

## Implementation file map

- [Admin pages and layouts](../app/admin/): sign-in, protected list, create/edit, private bilingual preview and error screen.
- [Admin UI](../components/admin/): sign-in, navigation, searchable/status-filtered list, sectioned project editor and uploads.
- [Server security and repository](../lib/admin/): provider client, sessions, authorization, shared limits, bounded requests, project state transitions, image validation and tests.
- [Admin API](../app/api/admin/) and [image serving route](../app/api/project-images/): guarded JSON writes/uploads and publication-aware private media reads.
- [Project model](../lib/project-model.ts), [public reader](../lib/managed-projects.ts), [presentation helpers](../lib/projects.ts) and [shared detail presentation](../components/ProjectPresentation.tsx).
- Public adapters: [Home](../app/[lang]/page.tsx), [Contact](../app/[lang]/contact/page.tsx), [project list](../app/[lang]/projects/page.tsx), [project detail](../app/[lang]/projects/[slug]/page.tsx), [language layout](../app/[lang]/layout.tsx), [sitemap](../app/sitemap.ts) and [robots](../app/robots.ts).
- Media adapters: [ProjectCard](../components/ProjectCard.tsx), [StageGallery](../components/StageGallery.tsx), [SafeImage](../components/SafeImage.tsx) and [zero-duration-safe Timeline](../components/Timeline.tsx).
- [SQL migration](../supabase/migrations/001_admin_projects.sql), [idempotent import](../scripts/import-projects.mjs), [environment template](../.env.example), [Next configuration](../next.config.ts), [package scripts/dependencies](../package.json), lockfile, ignore rules and README deployment instructions.
- [Loopback integration fixture](../tests/fixtures/admin-preview.mjs): optional local test service, started with `node tests/fixtures/admin-preview.mjs` after a production build. It prints a newly generated test password, starts the production app on port 3020 and the fixture service on 3021, and holds test data in memory. It is never imported by the app and is not a production database or authentication option. Stop it with Ctrl+C.

The legacy project/package/rate JSON files were retained unchanged by this feature. Existing
uncommitted redesign work was preserved.
