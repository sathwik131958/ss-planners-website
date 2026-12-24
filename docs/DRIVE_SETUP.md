# Google Drive image connection

New project images use Google Drive after this setup. Supabase continues to hold admin accounts, project records, image metadata, and an encrypted Google refresh token. Existing Supabase images remain readable. The financial folder is not used by these routes.

## Before deployment

1. In the Supabase SQL Editor, run `supabase/migrations/003_google_drive_connection.sql`. It adds a private integration table for the encrypted connection. Keep migrations 001 and 002 in place. Image records already have a `path` field; Drive images use a `drive:` prefix in it.
2. In the Google Cloud OAuth web client, register both `http://localhost:3000/api/admin/drive/callback` and `https://ss-planners-website.vercel.app/api/admin/drive/callback` as redirect URIs. Enable Drive API and grant the `drive.file` scope. The owner account must be a test user if the consent app remains in Testing.
3. Add these server-only variables in `.env.local` and the Vercel Production environment:
   - `GOOGLE_DRIVE_CLIENT_ID`: OAuth web client ID.
   - `GOOGLE_DRIVE_CLIENT_SECRET`: OAuth client secret.
   - `GOOGLE_DRIVE_OWNER_EMAIL`: `dumpetisathwik19@gmail.com`.
   - `GOOGLE_DRIVE_FOLDER_ID`: the approved Projects folder ID.
   - `GOOGLE_DRIVE_TOKEN_KEY`: 32 random bytes encoded as 64 hexadecimal characters. Keep this value stable; changing it makes the stored connection unreadable.
   - `ADMIN_ORIGIN`: `https://ss-planners-website.vercel.app` in Production, `http://localhost:3000` locally.
4. Deploy. Sign in as admin, open `/admin/projects/`, and click **Connect Google Drive**. Authorize the owner account. The callback checks the account email and folder access before storing an encrypted refresh token. If the original user-created folder is not accessible under `drive.file`, the app creates a separate **SS Planners Website Projects** folder in the same Drive account and reports this in Admin.

Do not place client secrets or tokens in source control or screenshots. Do not broaden the Drive scope to all files just to bypass folder access. The app-created fallback folder remains separate from the Financial info folder.

## Verification

1. Check that Admin shows **Google Drive images: Connected**.
2. Upload a new cover image. Confirm it appears in the Projects folder in Drive and opens on the website.
3. Confirm an older Supabase image still displays.
4. Save a project and verify it appears on the public Projects page.
5. Remove a test project and verify it disappears from public and admin lists. This does not delete unrelated Drive files or the future Financial info folder.

## Project removal

Before deploying project removal with Drive Trash, run `supabase/migrations/004_remove_project_with_images.sql` in the Supabase SQL Editor. It creates an admin-only database function that removes the project record and its image metadata together. The server first confirms that each Drive image belongs to the connected website Projects folder, then moves those images to Drive Trash. If that step fails, the project stays in Admin so removal can be retried. Files in the Financial info folder are never targeted. Legacy images still in Supabase Storage are removed from that bucket after the project record is deleted; they cannot be moved to Google Drive Trash until migrated.

Existing image files are not migrated by this change. Keep the Supabase `project-images` bucket until each existing image has been copied and verified. Email and SMS storage alerts require separate delivery providers and are not part of this connection.
