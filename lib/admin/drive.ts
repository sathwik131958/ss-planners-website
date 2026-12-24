import "server-only";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { backend } from "./backend";
import { HttpError } from "./security";

const origin = () => process.env.ADMIN_ORIGIN || "http://localhost:3000";
export const callbackUrl = () => `${origin()}/api/admin/drive/callback`;
export function driveConfigured() {
  return !!(process.env.GOOGLE_DRIVE_CLIENT_ID && process.env.GOOGLE_DRIVE_CLIENT_SECRET && process.env.GOOGLE_DRIVE_FOLDER_ID && process.env.GOOGLE_DRIVE_OWNER_EMAIL && process.env.GOOGLE_DRIVE_TOKEN_KEY && /^[a-f0-9]{64}$/i.test(process.env.GOOGLE_DRIVE_TOKEN_KEY));
}
function key() {
  if (!driveConfigured()) throw new HttpError(503, "Google Drive is not configured.");
  return Buffer.from(process.env.GOOGLE_DRIVE_TOKEN_KEY!, "hex");
}
export function encryptToken(token: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const ciphertext = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString("base64");
}
function decryptToken(value: string) {
  const bytes = Buffer.from(value, "base64");
  const decipher = createDecipheriv("aes-256-gcm", key(), bytes.subarray(0, 12));
  decipher.setAuthTag(bytes.subarray(12, 28));
  return Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString("utf8");
}
export async function saveRefreshToken(token: string, folderId: string) {
  const { error } = await backend().from("admin_integrations").upsert({ name: "google-drive", encrypted_token: encryptToken(token), folder_id: folderId });
  if (error) throw new HttpError(503, "Could not save the Drive connection. Apply migration 003.");
}
export async function connected() {
  if (!driveConfigured()) return false;
  const { data, error } = await backend().from("admin_integrations").select("encrypted_token").eq("name", "google-drive").maybeSingle();
  return !error && !!data?.encrypted_token;
}
async function accessToken() {
  const { data, error } = await backend().from("admin_integrations").select("encrypted_token").eq("name", "google-drive").maybeSingle();
  if (error || !data?.encrypted_token) throw new HttpError(503, "Connect Google Drive in Admin before uploading images.");
  let refresh: string;
  try { refresh = decryptToken(data.encrypted_token); } catch { throw new HttpError(503, "Drive connection could not be unlocked. Reconnect Google Drive."); }
  const body = new URLSearchParams({ client_id: process.env.GOOGLE_DRIVE_CLIENT_ID!, client_secret: process.env.GOOGLE_DRIVE_CLIENT_SECRET!, refresh_token: refresh, grant_type: "refresh_token" });
  const response = await fetch("https://oauth2.googleapis.com/token", { method: "POST", body, cache: "no-store" });
  if (!response.ok) throw new HttpError(503, "Drive authorization expired. Reconnect Google Drive.");
  const token = await response.json();
  return token.access_token as string;
}
export async function driveRequest(url: string, init: RequestInit = {}) {
  const response = await fetch(url, { ...init, headers: { ...init.headers, Authorization: `Bearer ${await accessToken()}` }, cache: "no-store" });
  if (!response.ok) throw new HttpError(503, "Google Drive request failed. Check the connection and folder access.");
  return response;
}
export async function uploadDriveImage(id: string, bytes: Buffer) {
  const { data, error } = await backend().from("admin_integrations").select("folder_id").eq("name", "google-drive").maybeSingle();
  if (error || !data?.folder_id) throw new HttpError(503, "Connect Google Drive in Admin before uploading images.");
  const folderId = data.folder_id as string;
  const metadata = JSON.stringify({ name: `${id}.webp`, mimeType: "image/webp", parents: [folderId] });
  const boundary = `drive-${randomBytes(12).toString("hex")}`;
  const body = Buffer.concat([Buffer.from(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: image/webp\r\n\r\n`), bytes, Buffer.from(`\r\n--${boundary}--`)]);
  const response = await driveRequest("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,parents", { method: "POST", headers: { "Content-Type": `multipart/related; boundary=${boundary}` }, body: new Uint8Array(body) });
  const file = await response.json();
  if (!file.id || !file.parents?.includes(folderId)) throw new HttpError(503, "Drive did not store the image in the Projects folder.");
  return file.id as string;
}
export async function downloadDriveImage(fileId: string) {
  return driveRequest(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`);
}
export async function deleteDriveImage(fileId: string) {
  await driveRequest(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`, { method: "DELETE" });
}
async function projectFolderId() {
  const { data, error } = await backend().from("admin_integrations").select("folder_id").eq("name", "google-drive").maybeSingle();
  if (error || !data?.folder_id) throw new HttpError(503, "Google Drive is not connected.");
  return data.folder_id as string;
}
export async function setProjectImageTrashed(fileId: string, trashed: boolean) {
  const folderId = await projectFolderId();
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`;
  const metadata = await (await driveRequest(`${url}?fields=id,parents,mimeType,trashed`)).json();
  if (!metadata.parents?.includes(folderId) || metadata.mimeType !== "image/webp")
    throw new HttpError(409, "Image is outside the website Projects folder; nothing was moved to Trash.");
  if (!!metadata.trashed === trashed) return false;
  await driveRequest(`${url}?fields=id,trashed`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ trashed }) });
  return true;
}
