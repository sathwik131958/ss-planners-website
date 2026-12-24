import { randomUUID } from "node:crypto";
import { backend } from "@/lib/admin/backend";
import { guardWrite, HttpError } from "@/lib/admin/security";
import { record } from "@/lib/admin/projects";
import { failure, result } from "@/lib/admin/http";
import { maxUploadBytes, validateImage } from "@/lib/admin/upload";
import { completeProjectTranslations } from "@/lib/admin/translation";
import { uploadDriveImage, deleteDriveImage } from "@/lib/admin/drive";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    await guardWrite(request);
    const project = await record(
      new URL(request.url).searchParams.get("project") ?? "",
    );
    const alt = {
      en: decodeURIComponent(request.headers.get("x-alt-en") ?? "").trim(),
      te: decodeURIComponent(request.headers.get("x-alt-te") ?? "").trim(),
    };
    if ((!alt.en && !alt.te) || alt.en.length > 500 || alt.te.length > 500)
      throw new HttpError(
        422,
        "Add image description in English or Telugu, up to 500 characters.",
      );
    if (Number(request.headers.get("content-length")) > maxUploadBytes)
      throw new HttpError(413, "Upload an image up to 5 MB.");
    const reader = request.body?.getReader();
    if (!reader) throw new HttpError(400, "Choose an image.");
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxUploadBytes) {
        await reader.cancel();
        throw new HttpError(413, "Upload an image up to 5 MB.");
      }
      chunks.push(value);
    }
    const bytes = await validateImage(
      Buffer.concat(chunks),
      request.headers.get("content-type") ?? "",
    );
    const translatedAlt = (await completeProjectTranslations({ alt }, undefined, true) as { alt: typeof alt }).alt;
    const id = randomUUID();
    const db = backend();
    const driveFileId = await uploadDriveImage(id, bytes);
    const { error } = await db
      .from("project_images")
      .insert({ id, project_id: project.id, path: `drive:${driveFileId}`, alt: translatedAlt });
    if (error) {
      await deleteDriveImage(driveFileId).catch(() => {});
      throw new HttpError(503, "Image could not be registered. Apply migration 003.");
    }
    return result({ ref: `/api/project-images/${id}`, alt: translatedAlt }, 201);
  } catch (error) {
    return failure(error);
  }
}
