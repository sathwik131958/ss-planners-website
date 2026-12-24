import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { backend, configured } from "./backend";

export const cookieName =
  process.env.NODE_ENV === "production" ? "__Host-ss-admin" : "ss-admin";
export const sessionSeconds = 8 * 60 * 60;
export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export async function currentAdmin() {
  const token = (await cookies()).get(cookieName)?.value;
  if (
    !configured() ||
    !process.env.ADMIN_USER_ID ||
    !token ||
    !/^[a-f0-9]{64}$/.test(token)
  )
    return null;
  const db = backend();
  const { data, error } = await db
    .from("admin_sessions")
    .select("admin_id,expires_at")
    .eq("token_hash", digest(token))
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();
  if (error)
    throw new HttpError(503, "Admin service is temporarily unavailable.");
  if (data?.admin_id !== process.env.ADMIN_USER_ID) return null;
  // Provider account deletion/ban revokes access even before this session expires.
  const user = await db.auth.admin.getUserById(data.admin_id);
  if (
    user.error ||
    !user.data.user ||
    (user.data.user.banned_until &&
      Date.parse(user.data.user.banned_until) > Date.now())
  )
    return null;
  return { id: data.admin_id };
}
export async function requireAdmin() {
  const admin = await currentAdmin();
  if (!admin) {
    if (configured()) await rateLimit("unauthorized-admin-api", 100, 60);
    throw new HttpError(401, "Sign in as the website Admin to continue.");
  }
  return admin;
}
export function sameOrigin(request: Request) {
  const expected = process.env.ADMIN_ORIGIN;
  if (!expected || request.headers.get("origin") !== new URL(expected).origin)
    throw new HttpError(
      403,
      "This request did not come from the admin website.",
    );
}
export async function rateLimit(key: string, limit = 60, seconds = 60) {
  const { data, error } = await backend().rpc("admin_rate_limit", {
    bucket_key: digest(key),
    max_requests: limit,
    window_seconds: seconds,
  });
  if (error)
    throw new HttpError(503, "Admin service is temporarily unavailable.");
  if (!data)
    throw new HttpError(
      429,
      "Too many requests. Please wait before trying again.",
    );
}
export async function createSession(id: string) {
  const token = randomBytes(32).toString("hex");
  const { error } = await backend()
    .from("admin_sessions")
    .insert({
      token_hash: digest(token),
      admin_id: id,
      expires_at: new Date(Date.now() + sessionSeconds * 1000).toISOString(),
    });
  if (error) throw new HttpError(503, "Could not start a session.");
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: sessionSeconds,
  });
}
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token && configured()) {
    const { error } = await backend()
      .from("admin_sessions")
      .delete()
      .eq("token_hash", digest(token));
    if (error)
      throw new HttpError(503, "Could not sign out. Please try again.");
  }
  jar.set(cookieName, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}
export async function guardWrite(request: Request) {
  sameOrigin(request);
  const admin = await requireAdmin();
  await rateLimit(`write:${admin.id}`, 120);
  return admin;
}
export async function jsonBody(request: Request, max = 180000) {
  if (!request.headers.get("content-type")?.includes("application/json"))
    throw new HttpError(415, "Send JSON data.");
  const reader = request.body?.getReader();
  if (!reader) throw new HttpError(400, "Missing request body.");
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      throw new HttpError(413, "Project data is too large.");
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Invalid JSON data.");
  }
}
