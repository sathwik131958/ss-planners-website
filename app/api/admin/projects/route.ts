import { guardWrite, jsonBody, requireAdmin } from "@/lib/admin/security";
import { createProject, records } from "@/lib/admin/projects";
import { failure, result } from "@/lib/admin/http";
export async function GET() {
  try {
    await requireAdmin();
    return result(await records());
  } catch (error) {
    return failure(error);
  }
}
export async function POST(request: Request) {
  try {
    const admin = await guardWrite(request);
    return result(await createProject(await jsonBody(request), admin.id), 201);
  } catch (error) {
    return failure(error);
  }
}
