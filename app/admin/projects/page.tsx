import Link from "next/link";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin/security";
import { records } from "@/lib/admin/projects";
import { ProjectList } from "@/components/admin/ProjectList";
import { AdminNav } from "@/components/admin/AdminNav";
export default async function Projects() {
  if (!(await currentAdmin())) redirect("/admin/sign-in/");
  const items = await records();
  return (
    <>
      <AdminNav />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Completed projects</h1>
          <p className="mt-2 text-content-muted">
            Manage drafts and the projects visible on your website.
          </p>
        </div>
        <Link
          className="btn btn-primary"
          prefetch={false}
          href="/admin/projects/new/"
        >
          Create project
        </Link>
      </div>
      <ProjectList items={items} />
    </>
  );
}
