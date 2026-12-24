import Link from "next/link";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin/security";
import { records } from "@/lib/admin/projects";
import { ProjectList } from "@/components/admin/ProjectList";
import { AdminNav } from "@/components/admin/AdminNav";
import { connected, driveConfigured } from "@/lib/admin/drive";
export default async function Projects({ searchParams }: { searchParams: Promise<{ drive?: string }> }) {
  if (!(await currentAdmin())) redirect("/admin/sign-in/");
  const items = await records();
  const driveReady = driveConfigured() && await connected();
  const driveResult = (await searchParams).drive;
  return (
    <>
      <AdminNav />
      <div className="card mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><p className="font-bold">Google Drive images: {driveReady ? "Connected" : "Not connected"}</p><p className="text-sm text-content-muted">New image uploads require a verified Drive connection. Existing Supabase images remain available.</p>{driveResult === "failed" && <p role="alert">Drive connection failed. Check the Google account, folder access, and OAuth settings.</p>}{driveResult === "new-folder" && <p role="status">Google could not grant access to the original folder. A new “SS Planners Website Projects” folder was created in your Drive for website images.</p>}</div>
        {!driveReady && <Link className="btn btn-secondary" href="/api/admin/drive/connect/" prefetch={false}>Connect Google Drive</Link>}
      </div>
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
