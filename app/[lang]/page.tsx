import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { SampleTag } from "@/components/DemoBanner";
import { Hero } from "@/components/Hero";
import { CheckIcon } from "@/components/Icons";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import packages from "@/data/packages.json";
import services from "@/data/services.json";
import { formatRate, MAX_AREA, MIN_AREA } from "@/lib/estimate";
import { fill, getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { monthsLate, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  return pageMetadata("home", await getLang(params), "");
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = await getLang(params);
  const labels = getLocalized(ui.home, lang);

  const proofs = [
    { title: labels.priceTitle, text: fill(labels.priceText, { rate: formatRate(Math.min(...packages.map((p) => p.ratePerSqft))) }), link: labels.priceLink, to: "/packages" },
    { title: labels.updatesTitle, text: labels.updatesText, link: labels.updatesLink, to: "/daily-update" },
    { title: labels.recordTitle, text: fill(labels.recordText, { onTime: projects.filter((p) => !monthsLate(p)).length, total: projects.length }), link: labels.recordLink, to: "/projects", sample: true },
  ];

  return (
    <>
      <Hero lang={lang} />
      <div className="wrap space-y-12 pt-10">
        <section>
          <SectionHeading title={labels.proofsTitle} />
          <ul className="grid gap-4 md:grid-cols-3">
            {proofs.map((proof) => (
              <li key={proof.to} className="card flex flex-col gap-2">
                <h3 className="flex items-center gap-2 text-lg font-bold text-navy"><CheckIcon className="shrink-0 text-teal-dark" />{proof.title}</h3>
                <p>{proof.text}</p>
                {proof.sample && <p><SampleTag lang={lang} /></p>}
                <Link href={href(lang, proof.to)} className="mt-auto inline-flex min-h-11 items-center font-semibold text-orange-dark underline underline-offset-4">{proof.link}</Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section>
            <SectionHeading title={labels.featured} />
            <div className="flex"><ProjectCard project={projects[0]} lang={lang} headingLevel="h3" /></div>
          </section>
          <section>
            <SectionHeading title={labels.teaserTitle} />
            {/* A plain GET form: the estimator reads ?area= from the address. */}
            <form action={`${href(lang, "/estimator")}/`} className="card space-y-3">
              <label className="block font-semibold text-navy">
                {labels.teaserArea}
                <input className="field" type="number" name="area" inputMode="numeric" min={MIN_AREA} max={MAX_AREA} placeholder="1200" />
              </label>
              <button type="submit" className="btn btn-primary w-full">{labels.teaserSubmit}</button>
            </form>
          </section>
        </div>

        <section>
          <SectionHeading title={labels.services} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => (
              <li key={service.id} className="flex">
                <Link href={`${href(lang, "/services")}#${service.id}`} className="card flex min-h-14 w-full items-center border-l-4 border-l-orange font-semibold text-navy hover:bg-orange-tint">
                  {t(service.title, lang)}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={href(lang, "/services")} className="mt-2 inline-flex min-h-11 items-center font-semibold text-orange-dark underline underline-offset-4">{labels.allServices}</Link>
        </section>

        <section>
          <SectionHeading title={labels.testimonials} />
          <ul className="grid gap-4 md:grid-cols-3">
            {projects.slice(1, 4).map((p) => (
              <li key={p.slug} className="card">
                <figure>
                  <SampleTag lang={lang} />
                  <blockquote className="mt-2">“{t(p.testimonial.quote, lang)}”</blockquote>
                  <figcaption className="mt-3 font-semibold text-navy">{t(p.testimonial.name, lang)}, {t(p.testimonial.location, lang)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <CtaBand title={labels.ctaTitle} label={t(ui.common.freeEstimate, lang)} to={href(lang, "/estimator")} />
    </>
  );
}
