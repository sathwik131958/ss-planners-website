import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { SectionHeading } from "@/components/SectionHeading";
import { StageGallery } from "@/components/StageGallery";
import { Timeline } from "@/components/Timeline";
import { formatAmount } from "@/lib/estimate";
import { fill, getLocalized, href, t } from "@/lib/i18n";
import { monthsLate, packageName, statusText, photoPath, type Project } from "@/lib/projects";
import { type Lang } from "@/lib/i18n";
import { ProjectImageViewer } from "@/components/ProjectImageViewer";
import { ui } from "@/lib/site";

export function ProjectPresentation({ project, lang }: { project: Project; lang: Lang }) {
  const labels = getLocalized(ui.projects, lang);
  const months = (n: number) => fill(labels.months, { n });

  const facts = [
    [labels.location, t(project.location, lang)],
    [labels.builtUp, `${project.builtUpArea.toLocaleString("en-IN")} ${labels.sqft}`],
    [labels.floors, project.floors],
    [labels.budget, formatAmount(project.budget, lang)],
    [labels.package, packageName(project.package, lang)],
  ];

  return (
    <>
      <div className="wrap space-y-10 pt-6">
        <div>
          <Link href={href(lang, "/projects")} className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">← {labels.back}</Link>
          <div className="my-2 flex flex-wrap gap-2">
            <span className="chip bg-surface-soft text-content">{statusText(project, lang)}</span>
          </div>
          <SectionHeading as="h1" title={t(project.title, lang)} />
          <dl className="card grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {facts.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-sm text-content-muted">{label}</dt>
                <dd className="break-words font-bold text-content">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section>
          <SectionHeading title={lang === "te" ? "ప్రాజెక్ట్ చిత్రాలు" : "Project images"} />
          <ProjectImageViewer label={lang === "te" ? "చిత్రం చూడండి" : "View image"} images={[project.cover, ...(project.gallery ?? []), ...project.stages.flatMap((stage) => stage.photos)].filter((photo): photo is string => !!photo).map((photo) => ({ src: photoPath(project.slug, photo), alt: project.photoAlts?.[photo] ? t(project.photoAlts[photo], lang) : t(project.title, lang) }))} />
        </section>
        {project.description?.en && <p className="max-w-prose whitespace-pre-line">{t(project.description, lang)}</p>}
        {project.details?.en && <p className="max-w-prose whitespace-pre-line">{t(project.details, lang)}</p>}
        <section className="max-w-2xl">
          <SectionHeading title={labels.timeline} />
          <Timeline
            rows={[
              { label: labels.planned, months: project.plannedMonths, text: months(project.plannedMonths) },
              { label: labels.actual, months: project.actualMonths, text: months(project.actualMonths), late: monthsLate(project) > 0 },
            ]}
          />
          {project.delayReason && (
            <div className="mt-4 rounded-lg bg-surface-soft p-4">
              <h3 className="font-bold text-content">{labels.why}</h3>
              <p>{t(project.delayReason, lang)}</p>
            </div>
          )}
        </section>

        {project.stages.length > 0 && <section>
          <SectionHeading title={labels.stages} />
          <StageGallery project={project} lang={lang} />
        </section>}

        {project.testimonial && <section>
          <SectionHeading title={labels.testimonial} />
          <figure className="card">
            <blockquote className="mt-2 text-lg">“{t(project.testimonial.quote, lang)}”</blockquote>
            <figcaption className="mt-3 font-semibold text-content">
              {t(project.testimonial.name, lang)}, {t(project.testimonial.location, lang)}
            </figcaption>
          </figure>
        </section>}
      </div>
      <CtaBand title={labels.ctaTitle} label={labels.visit} to={`${href(lang, "/contact")}?project=${project.slug}`} />
    </>
  );
}
