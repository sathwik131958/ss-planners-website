import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin/security";
import { record } from "@/lib/admin/projects";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { AdminNav } from "@/components/admin/AdminNav";
export default async function EditProject({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await currentAdmin())) redirect("/admin/sign-in/");
  const item = await record((await params).id);
  return (
    <>
      <AdminNav />
      <h1 className="mb-6 text-3xl font-bold">Edit completed project</h1>
      <ProjectEditor initial={item} />
    </>
  );
}
