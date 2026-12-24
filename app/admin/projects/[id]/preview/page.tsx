import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin/security";
import { record } from "@/lib/admin/projects";
import { ProjectPresentation } from "@/components/ProjectPresentation";
import { AdminNav } from "@/components/admin/AdminNav";
export default async function Preview({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  if (!(await currentAdmin())) redirect("/admin/sign-in/");
  const item = await record((await params).id);
  const lang = (await searchParams).lang === "te" ? "te" : "en";
  return (
    <>
      <AdminNav />
      <aside className="card mb-6 flex flex-wrap items-center gap-3">
        <strong>Private preview · saved draft</strong>
        <a
          className="btn btn-secondary"
          href={`?lang=${lang === "te" ? "en" : "te"}`}
        >
          {lang === "te" ? "English" : "తెలుగు"}
        </a>
        <a className="btn btn-primary" href={`/admin/projects/${item.id}/`}>
          Back to editor
        </a>
      </aside>
      <div lang={lang}>
        <ProjectPresentation project={item.document} lang={lang} />
      </div>
    </>
  );
}
