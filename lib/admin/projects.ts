import "server-only";
import { backend } from "./backend";
import { HttpError } from "./security";
import { setProjectImageTrashed } from "./drive";
import { completeProjectTranslations } from "./translation";
import {
  projectImages,
  validateProject,
  type ProjectRecord,
  type Project,
} from "../project-model";
import { z } from "zod";
export async function records(): Promise<ProjectRecord[]> {
  const { data, error } = await backend()
    .from("managed_projects")
    .select("*")
    .neq("status", "removed")
    .order("updated_at", { ascending: false });
  if (error) throw new HttpError(503, "Projects could not be loaded.");
  return data.filter((row) => !row.document.isSample);
}
export async function record(id: string): Promise<ProjectRecord> {
  if (!/^[a-f0-9-]{36}$/.test(id))
    throw new HttpError(404, "Project not found.");
  const { data, error } = await backend()
    .from("managed_projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new HttpError(503, "Project could not be loaded.");
  if (!data) throw new HttpError(404, "Project not found.");
  return data;
}
export async function removeProjectPermanently(id: string) {
  const existing = await record(id);
  const db = backend();
  const { data: images, error: imageReadError } = await db.from("project_images").select("path").eq("project_id", id);
  if (imageReadError) throw new HttpError(503, "Project images could not be checked.");
  const migrationCheck = await db.rpc("admin_delete_project_with_images", { target_id: "00000000-0000-0000-0000-000000000000" });
  if (migrationCheck.error) throw new HttpError(503, "Project removal is not ready. Apply migration 004 before removing projects.");
  const driveFiles = images?.map((image) => image.path).filter((path) => path.startsWith("drive:")).map((path) => path.slice(6)) ?? [];
  const trashed: string[] = [];
  try {
    for (const fileId of driveFiles) {
      if (await setProjectImageTrashed(fileId, true)) trashed.push(fileId);
    }
    const { data, error } = await db.rpc("admin_delete_project_with_images", { target_id: id });
    if (error || !data) throw new HttpError(503, "Project could not be removed. Apply migration 004.");
  } catch (error) {
    await Promise.allSettled(trashed.map((fileId) => setProjectImageTrashed(fileId, false)));
    throw error;
  }
  const legacy = images?.map((image) => image.path).filter((path) => !path.startsWith("drive:")) ?? [];
  if (legacy.length) await db.storage.from("project-images").remove(legacy);
  return { id: existing.id, removed: true };
}
async function checkImages(p: Project, id: string) {
  const ids = projectImages(p)
    .filter((r) => r.startsWith("/api/"))
    .map((r) => r.split("/").at(-1)!);
  if (!ids.length) return;
  const { data, error } = await backend()
    .from("project_images")
    .select("id")
    .eq("project_id", id)
    .in("id", ids);
  if (error || data.length !== ids.length)
    throw new HttpError(
      422,
      "An image does not belong to this project. Upload it again.",
    );
}
export async function createProject(input: unknown, adminId: string) {
  const document = validateProject(await completeProjectTranslations({
    ...(input as Partial<Project>),
    slug: "project",
    isSample: false,
  }, undefined, true));
  if (projectImages(document).some((r) => r.startsWith("/api/")))
    throw new HttpError(422, "Save the project before uploading images.");
  if (document.gallery.length + document.stages.reduce((count, stage) => count + stage.photos.length, 0) > 5)
    throw new HttpError(422, "A project supports up to five additional images.");

  const base =
    document.title.en
      .normalize("NFKD")
      .replace(/\p{Mark}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "project";
  const db = backend();
  for (let attempt = 1; attempt <= 100; attempt++) {
    const suffix = attempt === 1 ? "" : `-${attempt}`;
    const slug = base.slice(0, 100 - suffix.length).replace(/-$/, "") + suffix;

    const { data, error } = await db
      .from("managed_projects")
      .insert({ slug, document: { ...document, slug }, created_by: adminId })
      .select()
      .single();
    if (!error) return data as ProjectRecord;
    if (error.code !== "23505")
      throw new HttpError(503, "Project could not be saved.");
  }
  throw new HttpError(409, "Could not assign a public URL. Try a more specific title.");
}
export async function changeProject(
  id: string,
  input: { action: string; revision: number; document?: unknown },
) {
  input = z
    .object({
      action: z.enum(["save", "publish", "unpublish", "archive", "remove"]),
      revision: z.number().int().positive(),
      document: z.unknown().optional(),
    })
    .parse(input);
  const existing = await record(id);
  if (existing.status === "removed")
    throw new HttpError(404, "Project not found.");
  if (!Number.isInteger(input.revision) || input.revision !== existing.revision)
    throw new HttpError(
      409,
      "This project changed in another tab. Reload before saving.",
    );
  const document =
    input.action === "save" || input.action === "publish"
      ? validateProject(
          await completeProjectTranslations(input.document, existing.document, true),
          input.action === "publish",
        )
      : existing.document;
  if (document.slug !== existing.slug)
    throw new HttpError(422, "The public URL cannot change after creation.");
  const otherImageCount = document.gallery.length + document.stages.reduce((count, stage) => count + stage.photos.length, 0);
  const previousImageCount = (existing.document.gallery?.length ?? 0) + existing.document.stages.reduce((count, stage) => count + stage.photos.length, 0);
  if (otherImageCount > Math.max(5, previousImageCount))
    throw new HttpError(422, "A project supports up to five additional images.");
  await checkImages(document, id);
  const patch = {
    document,
    revision: existing.revision + 1,
    updated_at: new Date().toISOString(),
    ...(input.action === "publish"
      ? { status: "published", published_document: document }
      : {}),
    ...(input.action === "unpublish"
      ? { status: "unpublished", published_document: null }
      : {}),
    ...(input.action === "archive"
      ? { status: "archived", published_document: null }
      : {}),
    ...(input.action === "remove"
      ? { status: "removed", published_document: null }
      : {}),
  };
  const { data, error } = await backend()
    .from("managed_projects")
    .update(patch)
    .eq("id", id)
    .eq("revision", input.revision)
    .select()
    .maybeSingle();
  if (error) throw new HttpError(503, "Project could not be saved.");
  if (!data)
    throw new HttpError(
      409,
      "This project changed in another tab. Reload before saving.",
    );
  return data as ProjectRecord;
}
