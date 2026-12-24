import { cookies } from "next/headers";
import { callbackUrl, saveRefreshToken } from "@/lib/admin/drive";

export async function GET(request: Request) {
  const destination = new URL("/admin/projects/", process.env.ADMIN_ORIGIN || "http://localhost:3000");
  const jar = await cookies();
  const expected = jar.get("ss-drive-oauth")?.value;
  jar.delete("ss-drive-oauth");
  const params = new URL(request.url).searchParams;
  if (!expected || params.get("state") !== expected || !params.get("code")) {
    destination.searchParams.set("drive", "failed");
    return Response.redirect(destination);
  }
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ code: params.get("code")!, client_id: process.env.GOOGLE_DRIVE_CLIENT_ID!, client_secret: process.env.GOOGLE_DRIVE_CLIENT_SECRET!, redirect_uri: callbackUrl(), grant_type: "authorization_code" }), cache: "no-store" });
    if (!response.ok) throw new Error("token");
    const token = await response.json();
    if (!token.refresh_token || !token.access_token) throw new Error("refresh");
    const about = await fetch("https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)", { headers: { Authorization: `Bearer ${token.access_token}` }, cache: "no-store" });
    if (!about.ok || (await about.json()).user?.emailAddress?.toLowerCase() !== process.env.GOOGLE_DRIVE_OWNER_EMAIL?.toLowerCase()) throw new Error("account");
    const folder = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(process.env.GOOGLE_DRIVE_FOLDER_ID!)}?fields=id,mimeType,trashed`, { headers: { Authorization: `Bearer ${token.access_token}` }, cache: "no-store" });
    let folderId = process.env.GOOGLE_DRIVE_FOLDER_ID!;
    const info = folder.ok ? await folder.json() : null;
    if (!info || info.mimeType !== "application/vnd.google-apps.folder" || info.trashed) {
      const created = await fetch("https://www.googleapis.com/drive/v3/files?fields=id", { method: "POST", headers: { Authorization: `Bearer ${token.access_token}`, "Content-Type": "application/json" }, body: JSON.stringify({ name: "SS Planners Website Projects", mimeType: "application/vnd.google-apps.folder" }), cache: "no-store" });
      if (!created.ok) throw new Error("folder");
      folderId = (await created.json()).id;
      if (!folderId) throw new Error("folder");
      destination.searchParams.set("drive", "new-folder");
    } else destination.searchParams.set("drive", "connected");
    await saveRefreshToken(token.refresh_token, folderId);
  } catch {
    destination.searchParams.set("drive", "failed");
  }
  return Response.redirect(destination);
}
