/** Loopback-only integration fixture. Never imported by the application or deployed as an auth service. */
import http from "node:http";
import { randomBytes, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
const password = randomBytes(18).toString("hex"),
  service = randomBytes(24).toString("hex");
const user = {
  id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  email: "admin@example.test",
  aud: "authenticated",
  role: "authenticated",
  created_at: new Date().toISOString(),
};
const tables = {
    managed_projects: [],
    admin_sessions: [],
    admin_request_limits: [],
    project_images: [],
  },
  files = new Map(),
  limits = new Map();
const legacy = JSON.parse(
  await readFile(new URL("../../data/projects.json", import.meta.url), "utf8"),
);
for (const p of legacy) {
  const document = {
    ...p,
    buildingType: "2 BHK",
    areaValue: p.builtUpArea,
    areaUnit: "sq ft",
    description: { en: "", te: "" },
    details: { en: "", te: "" },
    photoAlts: {},
  };
  tables.managed_projects.push({
    id: randomUUID(),
    slug: p.slug,
    status: "published",
    document,
    published_document: structuredClone(document),
    revision: 1,
    updated_at: new Date().toISOString(),
  });
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1:3021"),
    chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks);
  const send = (data, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  };
  if (url.pathname === "/auth/v1/token") {
    const input = JSON.parse(raw || "{}");
    if (input.email !== user.email || input.password !== password)
      return send({ msg: "Invalid credentials" }, 400);
    return send({
      access_token:
        "eyJhbGciOiJub25lIn0.eyJzdWIiOiJhYWFhYWFhYS1hYWFhLTRhYWEtOGFhYS1hYWFhYWFhYWFhYWEifQ.fixture",
      refresh_token: "fixture",
      expires_in: 3600,
      token_type: "bearer",
      user,
    });
  }
  if (
    req.headers.apikey !== service &&
    req.headers.authorization !== `Bearer ${service}`
  )
    return send({ message: "Denied" }, 403);
  if (url.pathname === `/auth/v1/admin/users/${user.id}`) return send(user);
  if (url.pathname === "/rest/v1/rpc/admin_rate_limit") {
    const { bucket_key, max_requests, window_seconds } = JSON.parse(raw);
    let entry = limits.get(bucket_key);
    if (!entry || entry.until < Date.now())
      entry = { count: 0, until: Date.now() + window_seconds * 1000 };
    entry.count++;
    limits.set(bucket_key, entry);
    return send(entry.count <= max_requests);
  }
  if (url.pathname === "/rest/v1/rpc/project_image_is_published") {
    const { image_id } = JSON.parse(raw),
      ref = `/api/project-images/${image_id}`;
    return send(
      tables.managed_projects.some(
        (p) =>
          p.status === "published" &&
          (p.published_document.cover === ref ||
            p.published_document.stages.some((s) => s.photos.includes(ref))),
      ),
    );
  }
  if (url.pathname.startsWith("/storage/v1/object/")) {
    const path = decodeURIComponent(
      url.pathname.replace(
        /^\/storage\/v1\/object\/(?:authenticated\/)?project-images\//,
        "",
      ),
    );
    if (req.method === "POST") {
      files.set(path, raw);
      return send({ Key: path, Id: randomUUID() });
    }
    if (req.method === "GET" && files.has(path)) {
      res.writeHead(200, { "Content-Type": "image/webp" });
      return res.end(files.get(path));
    }
    return send({ message: "Not found" }, 404);
  }
  const table = url.pathname.split("/").at(-1),
    rows = tables[table];
  if (!rows) return send({ message: "Unknown fixture endpoint" }, 404);
  const matches = (row) =>
    [...url.searchParams].every(([key, value]) => {
      if (["select", "order", "limit", "on_conflict"].includes(key))
        return true;
      if (value.startsWith("eq.")) return String(row[key]) === value.slice(3);
      if (value.startsWith("gt.")) return String(row[key]) > value.slice(3);
      if (value.startsWith("in.("))
        return value.slice(4, -1).split(",").includes(String(row[key]));
      return true;
    });
  let found = rows.filter(matches);
  if (req.method === "POST") {
    const input = JSON.parse(raw);
    if (table === "managed_projects" && rows.some((p) => p.slug === input.slug))
      return send({ code: "23505", message: "Duplicate slug" }, 409);
    const row = {
      id: randomUUID(),
      status: "draft",
      revision: 1,
      published_document: null,
      updated_at: new Date().toISOString(),
      ...input,
    };
    rows.push(row);
    found = [row];
  }
  if (req.method === "PATCH") {
    const patch = JSON.parse(raw);
    found.forEach((row) => Object.assign(row, patch));
  }
  if (req.method === "DELETE")
    tables[table] = rows.filter((row) => !found.includes(row));
  const single = req.headers.accept?.includes(
    "application/vnd.pgrst.object+json",
  );
  return send(single ? (found[0] ?? null) : found);
});
server.listen(3021, "127.0.0.1", () => {
  console.log(`Local integration fixture: admin@example.test / ${password}`);
  const child = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", "3020", "--hostname", "127.0.0.1"],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        NODE_ENV: "production",
        SUPABASE_URL: "http://127.0.0.1:3021",
        SUPABASE_ANON_KEY: "fixture-anon",
        SUPABASE_SERVICE_ROLE_KEY: service,
        ADMIN_USER_ID: user.id,
        ADMIN_ORIGIN: "http://localhost:3020",
      },
    },
  );
  const stop = () => {
    child.kill();
    server.close();
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
  child.on("exit", () => server.close());
});
