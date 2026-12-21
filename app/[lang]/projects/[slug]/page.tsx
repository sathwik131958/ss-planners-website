import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { SampleTag } from "@/components/DemoBanner";
import { SectionHeading } from "@/components/SectionHeading";
import { StageGallery } from "@/components/StageGallery";
import { Timeline } from "@/components/Timeline";
import { VideoSlot } from "@/components/VideoSlot";
import { formatAmount } from "@/lib/estimate";
import { fill, getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { monthsLate, packageName, projects, statusText } from "@/lib/projects";
import { buildMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const lang = await getLang(params);
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug)!;
  const title = `${t(project.title, lang)}, ${t(project.location, lang)}`;
  const description = `${title}: ${project.builtUpArea} ${t(ui.projects.sqft, lang)}, ${project.floors}, ${formatAmount(project.budget, lang)}. ${statusText(project, lang)}.`;
  return buildMetadata(lang, `/projects/${slug}`, title, description);
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const lang = await getLang(params);
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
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
          <Link href={href(lang, "/projects")} className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">← {labels.back}</Link>
          <div className="my-2 flex flex-wrap gap-2">
            <span className={`chip ${monthsLate(project) ? "bg-orange-tint text-orange-dark" : "bg-teal-tint text-teal-dark"}`}>{statusText(project, lang)}</span>
            {project.isSample && <SampleTag lang={lang} />}
          </div>
          <SectionHeading as="h1" title={t(project.title, lang)} />
          <dl className="card grid grid-cols-2 gap-4 sm:grid-cols-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-bold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="max-w-2xl">
          <SectionHeading title={labels.timeline} />
          <Timeline
            rows={[
              { label: labels.planned, months: project.plannedMonths, text: months(project.plannedMonths) },
              { label: labels.actual, months: project.actualMonths, text: months(project.actualMonths), late: monthsLate(project) > 0 },
            ]}
          />
          {project.delayReason && (
            <div className="mt-4 rounded-lg bg-orange-tint p-4">
              <h3 className="font-bold text-orange-dark">{labels.why}</h3>
              <p>{t(project.delayReason, lang)}</p>
            </div>
          )}
        </section>

        <section>
          <SectionHeading title={labels.stages} />
          <StageGallery project={project} lang={lang} />
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          <section>
            <SectionHeading title={labels.video} />
            <VideoSlot video={project.video} title={`${labels.video}: ${t(project.title, lang)}`} soonLabel={labels.videoSoon} />
          </section>
          <section>
            <SectionHeading title={labels.testimonial} />
            <figure className="card">
              <SampleTag lang={lang} />
              <blockquote className="mt-2 text-lg">“{t(project.testimonial.quote, lang)}”</blockquote>
              <figcaption className="mt-3 font-semibold text-navy">
                {t(project.testimonial.name, lang)}, {t(project.testimonial.location, lang)}
              </figcaption>
            </figure>
          </section>
        </div>
      </div>
      <CtaBand title={labels.ctaTitle} label={labels.visit} to={`${href(lang, "/contact")}?project=${project.slug}`} />
    </>
  );
}
