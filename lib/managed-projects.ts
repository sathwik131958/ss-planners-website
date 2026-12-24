import "server-only";
import { backend, configured } from "./admin/backend";
import type { Project } from "./project-model";
export async function publishedProjects(): Promise<Project[]> {
  if (!configured()) return [];
  const { data, error } = await backend()
    .from("managed_projects")
    .select("slug,status,published_document")
    .order("created_at", { ascending: true });
  if (error) throw new Error("Published projects could not be loaded.");
  return data
    .filter((row) => row.status === "published" && row.published_document && !row.published_document.isSample)
    .map((row) => row.published_document as Project);
}
