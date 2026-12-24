import Link from "next/link";
import { Hero } from "@/components/Hero";
import { CheckIcon } from "@/components/Icons";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { formatRate, PACKAGE_RATE_MAX, PACKAGE_RATE_MIN } from "@/lib/estimate";
import { fill, getLocalized, href } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { monthsLate } from "@/lib/projects";
import { publishedProjects } from "@/lib/managed-projects";
export const dynamic = "force-dynamic";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  return pageMetadata("home", await getLang(params), "");
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = await getLang(params);
  const projects = await publishedProjects();
  const labels = getLocalized(ui.home, lang);
  const proofs = [
    { title: labels.priceTitle, text: fill(labels.priceText, { min: formatRate(PACKAGE_RATE_MIN), max: formatRate(PACKAGE_RATE_MAX) }), link: labels.priceLink, to: "/packages" },
    { title: labels.updatesTitle, text: labels.updatesText, link: labels.updatesLink, to: "/daily-update" },
    ...(projects.length ? [{ title: labels.recordTitle, text: fill(labels.recordText, { onTime: projects.filter((p) => !monthsLate(p)).length, total: projects.length }), link: labels.recordLink, to: "/projects" }] : []),
  ];

  return (
    <>
      <Hero lang={lang} />
      <div className="wrap space-y-12 py-12 sm:py-16">
        <section>
          <SectionHeading title={labels.proofsTitle} />
          <ul className="grid gap-4 md:grid-cols-3">
            {proofs.map((proof) => (
              <li key={proof.to} className="card flex flex-col gap-2">
                <h3 className="flex items-center gap-2 text-lg font-bold text-content"><CheckIcon className="shrink-0 text-link" />{proof.title}</h3>
                <p className="text-content-muted">{proof.text}</p>
                <Link href={href(lang, proof.to)} className="mt-auto inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">{proof.link}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="max-w-xl">
          <SectionHeading title={labels.featured} />
          {projects[0] && <ProjectCard project={projects[0]} lang={lang} headingLevel="h3" />}
        </section>
      </div>
    </>
  );
}
