import { beforeEach, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
vi.mock("./backend", () => ({ backend: () => ({ from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { folder_id: "website-projects", encrypted_token: token }, error: null }) }) }) }) }) }));
vi.mock("./security", () => ({ HttpError: class HttpError extends Error { constructor(public status: number, message: string) { super(message); } } }));
let token = "";
import { encryptToken, setProjectImageTrashed } from "./drive";

beforeEach(() => {
  vi.stubEnv("GOOGLE_DRIVE_CLIENT_ID", "client");
  vi.stubEnv("GOOGLE_DRIVE_CLIENT_SECRET", "secret");
  vi.stubEnv("GOOGLE_DRIVE_FOLDER_ID", "website-projects");
  vi.stubEnv("GOOGLE_DRIVE_OWNER_EMAIL", "owner@example.test");
  vi.stubEnv("GOOGLE_DRIVE_TOKEN_KEY", "11".repeat(32));
  token = encryptToken("refresh");
});

it("refuses to trash a file outside the website Projects folder", async () => {
  const calls: string[] = [];
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    calls.push(`${init?.method ?? "GET"} ${url}`);
    if (url.includes("oauth2.googleapis.com")) return Response.json({ access_token: "access" });
    return Response.json({ id: "financial-image", parents: ["financial-info"], mimeType: "image/webp", trashed: false });
  });
  await expect(setProjectImageTrashed("financial-image", true)).rejects.toMatchObject({ status: 409 });
  expect(calls.some((call) => call.startsWith("PATCH"))).toBe(false);
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
