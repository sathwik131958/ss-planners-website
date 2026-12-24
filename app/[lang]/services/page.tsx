import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageShell } from "@/components/PageShell";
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
    <PageShell page="services" lang={lang}>
      <div className="wrap grid gap-5 lg:grid-cols-2">
        {services.map((service) => (
          <section key={service.id} id={service.id} className="card flex flex-col gap-3">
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
    </PageShell>
  );
}
