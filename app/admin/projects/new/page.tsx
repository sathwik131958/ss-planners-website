import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin/security";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { AdminNav } from "@/components/admin/AdminNav";
export default async function NewProject() {
  if (!(await currentAdmin())) redirect("/admin/sign-in/");
  return (
    <>
      <AdminNav />
      <h1 className="mb-6 text-3xl font-bold">Create completed project</h1>
      <ProjectEditor />
    </>
  );
}
