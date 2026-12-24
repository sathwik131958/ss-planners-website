import Link from "next/link";
import { formatAmount } from "@/lib/estimate";
import { href, type Lang, t } from "@/lib/i18n";
import { photoPath, type Project } from "@/lib/projects";
import { ui } from "@/lib/site";
import { SafeImage } from "./SafeImage";

export function ProjectCard({ project, lang, headingLevel: Heading = "h2" }: { project: Project; lang: Lang; headingLevel?: "h2" | "h3" }) {
  const title = t(project.title, lang);
  // The last photo of the last stage shows the finished house.
  const cover = project.cover || project.stages.at(-1)?.photos.at(-1);

  return (
    <article className="card group flex min-w-0 w-full flex-col gap-3 p-3">
      <Link href={href(lang, `/projects/${project.slug}`)} aria-label={`${t(ui.projects.view, lang)}: ${title}`} className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"><SafeImage src={photoPath(project.slug, cover)} alt={cover && project.photoAlts?.[cover] ? t(project.photoAlts[cover], lang) : title} lang={lang} className="project-cover-reveal aspect-[4/3]" /></Link>
      <Heading className="text-xl font-bold text-content">{title}</Heading>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 break-words text-sm">
        <dt className="text-content-muted">{lang === "te" ? "రకం" : "Type"}</dt><dd className="font-semibold">{project.buildingType}</dd>
        <dt className="text-content-muted">{t(ui.projects.builtUp, lang)}</dt><dd className="font-semibold">{project.builtUpArea.toLocaleString("en-IN")} {t(ui.projects.sqft, lang)}</dd>
        <dt className="text-content-muted">{lang === "te" ? "మొత్తం ఖర్చు" : "Total cost"}</dt><dd className="font-semibold">{formatAmount(project.budget, lang)}</dd>
        <dt className="text-content-muted">{lang === "te" ? "వ్యవధి" : "Duration"}</dt><dd className="font-semibold">{project.actualMonths} {lang === "te" ? "నెలలు" : "months"}</dd>
      </dl>
      {project.testimonial?.quote && <blockquote className="line-clamp-3 border-l-2 border-accent pl-3 text-sm italic">“{t(project.testimonial.quote, lang)}”</blockquote>}
      <Link href={href(lang, `/projects/${project.slug}`)} className="btn btn-primary mt-auto">
        {t(ui.projects.view, lang)}<span className="sr-only">: {title}</span>
      </Link>
    </article>
  );
}
