import Link from "next/link";
import { formatAmount } from "@/lib/estimate";
import { href, type Lang, t } from "@/lib/i18n";
import { monthsLate, packageName, photoPath, type Project, statusText } from "@/lib/projects";
import { ui } from "@/lib/site";
import { SampleTag } from "./DemoBanner";
import { SafeImage } from "./SafeImage";

export function ProjectCard({ project, lang, headingLevel: Heading = "h2" }: { project: Project; lang: Lang; headingLevel?: "h2" | "h3" }) {
  const title = t(project.title, lang);
  // The last photo of the last stage shows the finished house.
  const cover = project.stages.at(-1)!.photos.at(-1)!;

  return (
    <article className="card flex w-full flex-col gap-3 p-3">
      <SafeImage src={photoPath(project.slug, cover)} alt={title} lang={lang} />
      <div className="flex flex-wrap gap-2">
        <span className={`chip ${monthsLate(project) ? "bg-orange-tint text-orange-dark" : "bg-teal-tint text-teal-dark"}`}>{statusText(project, lang)}</span>
        {project.isSample && <SampleTag lang={lang} />}
      </div>
      <Heading className="text-xl font-bold text-navy">{title}</Heading>
      <p className="text-muted">
        {t(project.location, lang)} · {project.builtUpArea.toLocaleString("en-IN")} {t(ui.projects.sqft, lang)} · {project.floors}
      </p>
      <p><span className="text-lg font-bold">{formatAmount(project.budget, lang)}</span> · {packageName(project.package, lang)}</p>
      <Link href={href(lang, `/projects/${project.slug}`)} className="btn btn-secondary mt-auto">
        {t(ui.projects.view, lang)}<span className="sr-only">: {title}</span>
      </Link>
    </article>
  );
}
