import Link from "next/link";
import { Hero } from "@/components/Hero";
import { CheckIcon, ChatIcon, PhoneIcon, RupeeIcon } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { formatRate, PACKAGE_RATE_MAX, PACKAGE_RATE_MIN } from "@/lib/estimate";
import { fill, getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { monthsLate } from "@/lib/projects";
import { publishedProjects } from "@/lib/managed-projects";
export const dynamic = "force-dynamic";
import { pageMetadata } from "@/lib/seo";
import { primaryPhone, site, telLink, ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import pages from "@/data/pages.json";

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
      <section className="relative overflow-hidden bg-surface-soft px-4 py-14 text-content sm:py-20" aria-labelledby="home-intro-title">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-sky-400/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 left-0 size-80 rounded-full bg-orange-500/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl rounded-2xl border border-stroke bg-surface px-5 py-8 text-center shadow-2xl sm:px-10 sm:py-12">
          <p className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-content-muted"><CheckIcon className="size-4" />{t(ui.home.badge, lang)}</p>
          <h1 id="home-intro-title" className="mx-auto mt-4 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">{t(pages.home.title, lang)}</h1>
          <div className="mx-auto mt-4 h-1 w-28 rounded-full bg-orange-500" aria-hidden="true" />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-content-muted">{t(pages.home.intro, lang)}</p>
          <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            <a href={telLink(primaryPhone)} className="btn btn-secondary"><PhoneIcon />{t(ui.common.call, lang)}</a>
            <a href={whatsappLink(t(site.whatsappPrefill, lang))} target="_blank" rel="noopener" className="btn btn-whatsapp"><ChatIcon />{t(ui.common.whatsapp, lang)}</a>
            <Link href={href(lang, "/estimator")} className="btn btn-primary"><RupeeIcon />{t(ui.common.getEstimate, lang)}</Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-content-muted">{fill(t(ui.home.serving, lang), { areas: [...site.areas.map((area) => t(area, lang)), lang === "te" ? "భూపాలపల్లి" : "Bhupalpally"].join(", ") })}</p>
        </div>
      </section>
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
      </div>
    </>
  );
}
