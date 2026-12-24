import { guardWrite, jsonBody, requireAdmin } from "@/lib/admin/security";
import { changeProject, record, removeProjectPermanently } from "@/lib/admin/projects";
import { failure, result } from "@/lib/admin/http";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdmin();
    return result(await record((await params).id));
  } catch (error) {
    return failure(error);
  }
}
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await guardWrite(request);
    return result(await removeProjectPermanently((await params).id));
  } catch (error) {
    return failure(error);
  }
}
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await guardWrite(request);
    return result(
      await changeProject((await params).id, await jsonBody(request)),
    );
  } catch (error) {
    return failure(error);
  }
}
