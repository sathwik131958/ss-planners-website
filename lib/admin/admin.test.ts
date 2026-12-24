import { beforeEach, describe, expect, it, vi } from "vitest";
import sharp from "sharp";
vi.mock("server-only", () => ({}));
vi.mock("./drive", () => ({ uploadDriveImage: async () => "drive-test-file", deleteDriveImage: async () => {}, downloadDriveImage: async () => new Response(), setProjectImageTrashed: async (id: string, value: boolean) => { state.trashedFiles.push(`${id}:${value}`); return true; }, driveConfigured: () => false, connected: async () => false }));
const state = vi.hoisted(() => ({
  tables: new Map<string, Record<string, unknown>[]>(),
  jar: new Map<string, string>(),
  enabled: true,
  limited: false,
  banned: false,
  loginFailed: false,
  loginId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  loginCalls: 0,
  loginCredentials: null as null | Record<string, string>,
  trashedFiles: [] as string[],
}));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    auth: {
      signInWithPassword: async (credentials: Record<string, string>) => {
        state.loginCalls++;
        state.loginCredentials = credentials;
        return {
          data: { user: { id: state.loginId } },
          error: state.loginFailed ? {} : null,
        };
      },
    },
  }),
}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (key: string) =>
      state.jar.has(key) ? { value: state.jar.get(key) } : undefined,
    set: (key: string, value: string) => state.jar.set(key, value),
  }),
}));
vi.mock("./backend", () => ({
  configured: () => state.enabled,
  backend: () => ({
    storage: {
      from: () => ({
        upload: async () => ({ data: { path: "test-image.webp" }, error: null }),
        remove: async () => ({ error: null }),
      }),
    },
    auth: {
      admin: {
        getUserById: async (id: string) => ({
          data: {
            user: { id, email: "creator@example.test", phone: "+919948800378", phone_confirmed_at: "2026-01-01", banned_until: state.banned ? "2099-01-01" : null },
          },
          error: null,
        }),
      },
    },
    rpc: async (name: string, args?: { target_id?: string }) => {
      if (name === "admin_delete_project_with_images") {
        const projects = state.tables.get("managed_projects") ?? [];
        const found = projects.some((row) => row.id === args?.target_id);
        state.tables.set("managed_projects", projects.filter((row) => row.id !== args?.target_id));
        state.tables.set("project_images", (state.tables.get("project_images") ?? []).filter((row) => row.project_id !== args?.target_id));
        return { data: found, error: null };
      }
      return { data: !state.limited, error: null };
    },
    from: (table: string) => {
      let operation = "read",
        patch: Record<string, unknown> = {},
        single = false;
      const filters: ((r: Record<string, unknown>) => boolean)[] = [];
      const query = {
        select: () => query,
        order: () => query,
        eq: (key: string, value: unknown) => {
          filters.push((r) => r[key] === value);
          return query;
        },
        neq: (key: string, value: unknown) => {
          filters.push((r) => r[key] !== value);
          return query;
        },
        gt: (key: string, value: string) => {
          filters.push((r) => String(r[key]) > value);
          return query;
        },
        in: (key: string, values: unknown[]) => {
          filters.push((r) => values.includes(r[key]));
          return query;
        },
        insert: (value: Record<string, unknown>) => {
          operation = "insert";
          patch = value;
          return query;
        },
        update: (value: Record<string, unknown>) => {
          operation = "update";
          patch = value;
          return query;
        },
        delete: () => {
          operation = "delete";
          return query;
        },
        single: () => {
          single = true;
          return query;
        },
        maybeSingle: () => {
          single = true;
          return query;
        },
        then: (resolve: (v: unknown) => void) => {
          const rows = state.tables.get(table) ?? [];
          let found = rows.filter((r) => filters.every((f) => f(r)));
          if (operation === "insert") {
            if (
              table === "managed_projects" &&
              rows.some((r) => r.slug === patch.slug)
            ) {
              resolve({ data: null, error: { code: "23505" } });
              return;
            }
            const row = {
              id: "11111111-1111-4111-8111-111111111111",
              status: "draft",
              revision: 1,
              published_document: null,
              updated_at: new Date().toISOString(),
              ...structuredClone(patch),
            };
            rows.push(row);
            state.tables.set(table, rows);
            found = [row];
          }
          if (operation === "update")
            found.forEach((r) => Object.assign(r, structuredClone(patch)));
          if (operation === "delete")
            state.tables.set(
              table,
              rows.filter((r) => !found.includes(r)),
            );
          resolve({
            data: structuredClone(single ? (found[0] ?? null) : found),
            error: null,
          });
        },
      };
      return query;
    },
  }),
}));
import { blankProject, validateProject, type Project } from "../project-model";
import { createProject, changeProject, record, records, removeProjectPermanently } from "./projects";
import { publishedProjects } from "../managed-projects";
import {
  cookieName,
  createSession,
  currentAdmin,
  endSession,
  guardWrite,
  rateLimit,
} from "./security";
import { validateImage, maxUploadBytes } from "./upload";
import { GET, POST } from "../../app/api/admin/projects/route";
import { PATCH } from "../../app/api/admin/projects/[id]/route";
import { POST as upload } from "../../app/api/admin/uploads/route";
import { POST as signIn } from "../../app/api/admin/session/route";
const adminId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const project = (): Project => ({
  ...blankProject(),
  slug: "test-home",
  title: { en: "Test home", te: "పరీక్ష ఇల్లు" },
  location: { en: "Parkal", te: "పరకాల" },
  areaId: "parkal",
  budget: 2400000,
  builtUpArea: 1200,
  areaValue: 1200,
  cover: "cover.jpg",
  plannedMonths: 8,
  actualMonths: 8,
  description: { en: "A completed home", te: "" },
});
beforeEach(() => {
  state.tables.clear();
  state.jar.clear();
  state.trashedFiles = [];
  state.enabled = true;
  state.limited = false;
  state.banned = false;
  state.loginFailed = false;
  state.loginId = adminId;
  state.loginCalls = 0;
  state.loginCredentials = null;
  vi.stubEnv("SUPABASE_ANON_KEY", "fixture-anon");
  vi.stubEnv("ADMIN_USER_ID", adminId);
  vi.stubEnv("ADMIN_ORIGIN", "https://admin.example");
  vi.stubEnv("GOOGLE_TRANSLATE_API_KEY", "fixture-key");
  vi.stubGlobal("fetch", async (_url: string, options: RequestInit) => {
    const body = JSON.parse(String(options.body)) as { q: string[]; target: string };
    return Response.json({ data: { translations: body.q.map((value) => ({
      translatedText: `${body.target}: ${value}`,
    })) } });
  });
});
const request = (body: unknown) =>
  new Request("https://admin.example/api/admin/projects/", {
    method: "POST",
    headers: {
      Origin: "https://admin.example",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

describe("server authorization", () => {
  it("rejects anonymous reads, writes and uploads before accessing project data", async () => {
    expect((await GET()).status).toBe(401);
    expect((await POST(request(project()))).status).toBe(401);
    expect(
      (
        await PATCH(request({ action: "publish" }), {
          params: Promise.resolve({
            id: "11111111-1111-4111-8111-111111111111",
          }),
        })
      ).status,
    ).toBe(401);
    expect((await upload(request({}))).status).toBe(401);
    expect(state.tables.get("managed_projects")).toBeUndefined();
  });
  it("rejects cross-origin writes even with a valid session", async () => {
    await createSession(adminId);
    await expect(
      guardWrite(
        new Request("https://admin.example/api/", {
          method: "POST",
          headers: { Origin: "https://evil.example" },
        }),
      ),
    ).rejects.toMatchObject({ status: 403 });
  });
  it("expires sessions, denies a different admin and revokes sign-out", async () => {
    await createSession(adminId);
    expect(await currentAdmin()).toEqual({ id: adminId });
    const sessions = state.tables.get("admin_sessions")!;
    sessions[0].expires_at = "2000-01-01";
    expect(await currentAdmin()).toBeNull();
    await createSession("bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb");
    expect(await currentAdmin()).toBeNull();
    await createSession(adminId);
    state.banned = true;
    expect(await currentAdmin()).toBeNull();
    state.banned = false;
    await endSession();
    expect(state.jar.get(cookieName)).toBe("");
    expect(await currentAdmin()).toBeNull();
  });
  it("fails closed when the shared request limit is exceeded", async () => {
    state.limited = true;
    await expect(rateLimit("test")).rejects.toMatchObject({ status: 429 });
  });
  it("signs in only the allowlisted provider identity", async () => {
    state.loginFailed = true;
    expect(
      (
        await signIn(
          request({ email: "fake@example.test", password: "fixture" }),
        )
      ).status,
    ).toBe(401);
    state.loginFailed = false;
    state.loginId = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
    expect(
      (
        await signIn(
          request({ email: "fake@example.test", password: "fixture" }),
        )
      ).status,
    ).toBe(401);
    state.loginId = adminId;
    expect(
      (
        await signIn(
          request({ email: "fake@example.test", password: "fixture" }),
        )
      ).status,
    ).toBe(200);
    expect(await currentAdmin()).toEqual({ id: adminId });
    expect(state.loginCredentials).toEqual({ email: "fake@example.test", password: "fixture" });
    expect((await signIn(request({ identifier: "+91 9948800378", password: "fixture" }))).status).toBe(200);
    expect(state.loginCredentials).toEqual({ email: "creator@example.test", password: "fixture" });
    expect((await signIn(request({ identifier: "9948800378", password: "fixture" }))).status).toBe(200);
    const calls = state.loginCalls;
    expect((await signIn(request({ identifier: "+91 9000000000", password: "fixture" }))).status).toBe(401);
    expect(state.loginCalls).toBe(calls);
  });
  it("limits login attempts before contacting the provider", async () => {
    state.limited = true;
    expect(
      (
        await signIn(
          request({ email: "fake@example.test", password: "fixture" }),
        )
      ).status,
    ).toBe(429);
    expect(state.loginCalls).toBe(0);
  });
});

describe("project publishing lifecycle", () => {
  it("publishes a new project and permanently removes it from admin and public lists", async () => {
    const created = await createProject(project(), adminId);
    state.tables.set("project_images", [{ id: "photo", project_id: created.id, path: "drive:project-photo" }]);
    const published = await changeProject(created.id, { action: "publish", revision: created.revision, document: created.document });
    expect((await publishedProjects()).map((item) => item.slug)).toContain(published.slug);
    await removeProjectPermanently(published.id);
    expect(state.trashedFiles).toEqual(["project-photo:true"]);
    expect((await records()).map((item) => item.id)).not.toContain(published.id);
    expect((await publishedProjects()).map((item) => item.slug)).not.toContain(published.slug);
    await expect(record(published.id)).rejects.toMatchObject({ status: 404 });
  });
  it("saves and publishes English content when translation is not configured", async () => {
    vi.stubEnv("GOOGLE_TRANSLATE_API_KEY", "");
    const created = await createProject({ ...project(), title: { en: "New house", te: "" } }, adminId);
    expect(created.document.title).toEqual({ en: "New house", te: "" });
    const published = await changeProject(created.id, {
      action: "publish",
      revision: created.revision,
      document: created.document,
    });
    expect(published.status).toBe("published");
    expect(published.published_document?.title).toEqual({ en: "New house", te: "" });
  });
  it("creates, edits, publishes, keeps draft edits private, unpublishes and archives", async () => {
    await createSession(adminId);
    const created = await POST(request({ ...project(), areaId: "old-group" }));
    expect(created.status).toBe(201);
    let row = await created.json();
    expect(row.document.areaId).toBe("parkal");
    expect(row.document.description.te).toBe("te: A completed home");
    expect(await publishedProjects()).toEqual([]);
    expect((await publishedProjects()).map((p) => p.slug)).not.toContain(row.slug);
    const edit = {
      ...row.document,
      title: { en: "Updated house", te: "సవరించిన ఇల్లు" },
    };
    row = await changeProject(row.id, {
      action: "save",
      revision: row.revision,
      document: edit,
    });
    expect((await record(row.id)).document.title.en).toBe("Updated house");
    row = await changeProject(row.id, {
      action: "publish",
      revision: row.revision,
      document: row.document,
    });
    expect((await publishedProjects()).find((p) => p.slug === row.slug)?.title.en).toBe("Updated house");
    row = await changeProject(row.id, {
      action: "save",
      revision: row.revision,
      document: { ...row.document, title: { en: "Private revision", te: "" } },
    });
    expect((await publishedProjects()).find((p) => p.slug === row.slug)?.title.en).toBe("Updated house");
    row = await changeProject(row.id, {
      action: "unpublish",
      revision: row.revision,
    });
    expect((await publishedProjects()).map((p) => p.slug)).not.toContain(row.slug);
    row = await changeProject(row.id, {
      action: "archive",
      revision: row.revision,
    });
    expect(row.status).toBe("archived");
    expect((await publishedProjects()).map((p) => p.slug)).not.toContain(row.slug);
    row = await changeProject(row.id, {
      action: "remove",
      revision: row.revision,
    });
    expect(row.status).toBe("removed");
    expect((await records()).map((p) => p.id)).not.toContain(row.id);
    await expect(changeProject(row.id, {
      action: "publish",
      revision: row.revision,
      document: row.document,
    })).rejects.toMatchObject({ status: 404 });
  });
  it("assigns unique URLs and rejects URL changes and stale edits", async () => {
    const row = await createProject({ ...project(), slug: "" }, adminId);
    expect(row.slug).toBe("test-home");
    const duplicate = await createProject(project(), adminId);
    expect(duplicate.slug).toBe("test-home-2");
    expect(duplicate.document.slug).toBe(duplicate.slug);
    const newLocation = await createProject(
      { ...project(), title: { en: "Parkal 2BHK", te: "" } },
      adminId,
    );
    expect(newLocation.slug).toBe("parkal-2bhk");
    await expect(
      changeProject(row.id, {
        action: "save",
        revision: 99,
        document: row.document,
      }),
    ).rejects.toMatchObject({ status: 409 });
    await expect(
      changeProject(row.id, {
        action: "save",
        revision: row.revision,
        document: { ...row.document, slug: "changed-url" },
      }),
    ).rejects.toMatchObject({ status: 422 });
  });
  it("rejects incomplete publication and invalid amounts, dates and media", async () => {
    expect(() => validateProject({ ...project(), budget: -1 })).toThrow();
    expect(() => validateProject({ ...project(), cover: undefined }, true)).toThrow();
    expect(() => validateProject({ ...project(), gallery: Array(6).fill("image.jpg") })).toThrow();
    expect(() =>
      validateProject({
        ...project(),
        startDate: "2025-12-01",
        completionDate: "2025-01-01",
      }),
    ).toThrow();
    expect(() =>
      validateProject({ ...project(), completionDate: "2025-02-30" }),
    ).toThrow();
    expect(() =>
      validateProject({ ...project(), completionDate: "2025-99-99" }),
    ).toThrow();
    expect(() =>
      validateProject({ ...project(), video: "javascript:alert(1)" }),
    ).toThrow();
    expect(() =>
      validateProject({
        ...project(),
        stages: [
          {
            name: { en: "Stage", te: "" },
            date: "2025-01-01",
            photos: ["../../secret"],
          },
        ],
      }),
    ).toThrow();
    expect(() =>
      validateProject(
        { ...project(), actualMonths: 9, delayReason: null },
        true,
      ),
    ).toThrow();
    expect(() =>
      validateProject({ ...project(), areaValue: 0 }, true),
    ).toThrow();
    expect(() =>
      validateProject({ ...project(), description: { en: "", te: "" } }, true),
    ).toThrow();
  });
  it("converts metric area consistently and shows no demo projects without the backend", async () => {
    expect(
      validateProject({ ...project(), areaUnit: "sq m", areaValue: 100 }, true)
        .builtUpArea,
    ).toBeCloseTo(1076.391, 2);
    state.enabled = false;
    expect(await publishedProjects()).toEqual([]);
  });
  it("hides legacy sample records from public and admin project lists", async () => {
    const sample = await createProject({ ...project(), isSample: true }, adminId);
    expect(sample.document.isSample).toBe(false);
    await changeProject(sample.id, {
      action: "publish",
      revision: sample.revision,
      document: sample.document,
    });
    const row = state.tables.get("managed_projects")?.find((item) => item.id === sample.id);
    if (!row) throw new Error("Test project was not stored.");
    row.document = { ...(row.document as object), isSample: true };
    row.published_document = { ...(row.published_document as object), isSample: true };
    expect(await publishedProjects()).toEqual([]);
    expect(await records()).toEqual([]);
  });
  it("caps additional images at five across gallery and stages", async () => {
    const images = Array.from({ length: 6 }, (_, index) => `stage-${index}.jpg`);
    const withImages = {
      ...project(),
      stages: [{ name: { en: "Foundation", te: "" }, date: "2025-01-01", photos: images }],
    };
    await expect(createProject(withImages, adminId)).rejects.toMatchObject({ status: 422 });
    await expect(createProject({ ...withImages, gallery: ["one.jpg", "two.jpg", "three.jpg"], stages: [{ ...withImages.stages[0], photos: images.slice(0, 3) }] }, adminId)).rejects.toMatchObject({ status: 422 });
    const row = await createProject({ ...withImages, stages: [{ ...withImages.stages[0], photos: images.slice(0, 5) }] }, adminId);
    await expect(changeProject(row.id, {
      action: "save",
      revision: row.revision,
      document: { ...row.document, stages: withImages.stages },
    })).rejects.toMatchObject({ status: 422 });
  });
  it("translates Telugu-only project content into English before saving", async () => {
    const row = await createProject({
      ...project(),
      title: { en: "", te: "తెలుగు ఇల్లు" },
    }, adminId);
    expect(row.document.title.en).toBe("en: తెలుగు ఇల్లు");
    expect(row.document.title.te).toBe("తెలుగు ఇల్లు");
  });
  it("refreshes the other language when one translation changes", async () => {
    const row = await createProject(project(), adminId);
    const edited = await changeProject(row.id, {
      action: "save",
      revision: row.revision,
      document: { ...row.document, location: { ...row.document.location, te: "కొత్త స్థలం" } },
    });
    expect(edited.document.location.en).toBe("en: కొత్త స్థలం");
  });
});
describe("upload validation", () => {
  it("uploads a cover photo without a translation key", async () => {
    vi.stubEnv("GOOGLE_TRANSLATE_API_KEY", "");
    await createSession(adminId);
    const saved = await createProject(project(), adminId);
    const image = await sharp({ create: { width: 2, height: 2, channels: 3, background: "red" } }).png().toBuffer();
    const response = await upload(new Request(`https://admin.example/api/admin/uploads/?project=${saved.id}`, {
      method: "POST",
      headers: { Origin: "https://admin.example", "Content-Type": "image/png", "x-alt-en": "Project cover" },
      body: image,
    }));
    expect(response.status).toBe(201);
    const result = await response.json();
    expect(result.ref).toMatch(/^\/api\/project-images\//);
    expect(state.tables.get("project_images")).toHaveLength(1);
  });
  it("decodes and re-encodes a real image", async () => {
    const input = await sharp({
      create: { width: 2, height: 2, channels: 3, background: "red" },
    })
      .png()
      .toBuffer();
    const output = await validateImage(input, "image/png");
    expect((await sharp(output).metadata()).format).toBe("webp");
  });
  it("rejects spoofed MIME types, SVG and oversized images", async () => {
    await expect(
      validateImage(Buffer.from("not a JPEG"), "image/jpeg"),
    ).rejects.toMatchObject({ status: 422 });
    await expect(
      validateImage(Buffer.from("<svg/>"), "image/svg+xml"),
    ).rejects.toMatchObject({ status: 422 });
    await expect(
      validateImage(Buffer.alloc(maxUploadBytes + 1), "image/png"),
    ).rejects.toMatchObject({ status: 422 });
  });
});
