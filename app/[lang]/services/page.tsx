import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { SectionHeading } from "@/components/SectionHeading";
import Image from "next/image";
import pages from "@/data/pages.json";
import services from "@/data/services.json";
import { getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  return pageMetadata("services", await getLang(params), "/services");
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const lang = await getLang(params);
  const labels = getLocalized(ui.services, lang);

  return (
    <div className="relative isolate overflow-hidden bg-navy pb-12">
      <Image src="/images/services-background.png" alt="" fill sizes="100vw" priority className="-z-10 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/65 via-navy/30 to-navy/70" aria-hidden="true" />
      <div className="wrap pt-8 sm:pt-12"><div className="mb-6 rounded-xl bg-surface/95 p-5 sm:p-7"><SectionHeading as="h1" title={t(pages.services.title, lang)} intro={t(pages.services.intro, lang)} /></div></div>
      <div className="wrap grid gap-5 lg:grid-cols-2">
        {services.map((service) => (
          <section key={service.id} id={service.id} className="card flex flex-col gap-3 bg-surface/95 shadow-xl">
            <h2 className="text-xl font-bold text-content">{t(service.title, lang)}</h2>
            <p className="text-content-muted">{t(service.summary, lang)}</p>
            <h3 className="font-bold text-content">{labels.how}</h3>
            <ol className="list-decimal space-y-1 pl-6 marker:font-bold marker:text-link">
              {service.steps.map((step) => <li key={step.en}>{t(step, lang)}</li>)}
            </ol>
            <Link href={`${href(lang, "/contact")}?service=${service.id}`} className="btn btn-primary mt-auto">{t(service.cta, lang)}</Link>
          </section>
        ))}
      </div>
      <CtaBand title={labels.ctaTitle} label={t(ui.common.enquire, lang)} to={href(lang, "/contact")} />
    </div>
  );
}
