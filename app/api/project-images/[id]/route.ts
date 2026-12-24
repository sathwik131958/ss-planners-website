import { backend, configured } from "@/lib/admin/backend";
import { currentAdmin } from "@/lib/admin/security";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const missing = () =>
    new Response(null, {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  const { id } = await params;
  if (!configured() || !/^[0-9a-f-]{36}$/.test(id)) return missing();
  const db = backend();
  const image = await db
    .from("project_images")
    .select("project_id,path")
    .eq("id", id)
    .maybeSingle();
  if (image.error || !image.data) return missing();
  const project = await db
    .from("managed_projects")
    .select("status,published_document")
    .eq("id", image.data.project_id)
    .maybeSingle();
  if (project.error || !project.data) return missing();
  const ref = `/api/project-images/${id}`;
  const published = project.data.status === "published" && (
    project.data.published_document?.cover === ref ||
    project.data.published_document?.gallery?.includes(ref) ||
    project.data.published_document?.stages?.some((stage: { photos: string[] }) => stage.photos.includes(ref))
  );
  if (!published && !(await currentAdmin())) return missing();
  const file = await db.storage
    .from("project-images")
    .download(image.data.path);
  if (file.error || !file.data) return missing();
  return new Response(file.data, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
