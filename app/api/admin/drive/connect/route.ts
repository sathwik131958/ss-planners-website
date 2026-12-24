import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { requireAdmin, HttpError } from "@/lib/admin/security";
import { callbackUrl, driveConfigured } from "@/lib/admin/drive";
import { failure } from "@/lib/admin/http";

export async function GET() {
  try {
    await requireAdmin();
    if (!driveConfigured()) throw new HttpError(503, "Configure Google Drive server variables first.");
    const state = randomBytes(32).toString("hex");
    (await cookies()).set("ss-drive-oauth", state, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/api/admin/drive/callback", maxAge: 600 });
    const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    url.search = new URLSearchParams({ client_id: process.env.GOOGLE_DRIVE_CLIENT_ID!, redirect_uri: callbackUrl(), response_type: "code", scope: "https://www.googleapis.com/auth/drive.file", access_type: "offline", prompt: "consent", state }).toString();
    return Response.redirect(url, 302);
  } catch (error) { return failure(error); }
}
