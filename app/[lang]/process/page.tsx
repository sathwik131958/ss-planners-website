import { CtaBand } from "@/components/CtaBand";
import { CheckIcon } from "@/components/Icons";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import process from "@/data/process.json";
import { fill, getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/process">) {
  return pageMetadata("process", await getLang(params), "/process");
}

export default async function ProcessPage({ params }: PageProps<"/[lang]/process">) {
  const lang = await getLang(params);
  const labels = getLocalized(ui.process, lang);

  return (
    <PageShell page="process" lang={lang}>
      <div className="wrap space-y-12">
        <section>
          <SectionHeading title={labels.stages} />
          <ol className="space-y-4 border-l-2 border-orange pl-4">
            {process.stages.map((stage, i) => (
              <li key={stage.title.en} className="card">
                <p className="text-sm font-bold text-orange-dark">{fill(labels.stage, { n: i + 1 })}</p>
                <h3 className="text-lg font-bold text-navy">{t(stage.title, lang)}</h3>
                <p>{t(stage.description, lang)}</p>
                <h4 className="mt-3 font-semibold text-teal-dark">{labels.checks}</h4>
                <ul className="mt-1 space-y-1">
                  {stage.checks.map((check) => (
                    <li key={check.en} className="flex gap-2"><CheckIcon className="mt-1 shrink-0 text-teal-dark" />{t(check, lang)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section>
            <SectionHeading title={labels.payments} intro={labels.paymentsNote} />
            <ol className="card divide-y divide-line py-1">
              {process.paymentStages.map((payment) => (
                <li key={payment.label.en} className="flex justify-between gap-3 py-3">
                  <span>{t(payment.label, lang)}</span>
                  <span className="font-bold text-navy">{payment.percent}%</span>
                </li>
              ))}
            </ol>
          </section>
          <div className="space-y-8">
            <section>
              <SectionHeading title={labels.approvals} />
              <ul className="card list-disc space-y-2 pl-9">
                {process.approvals.map((line) => <li key={line.en}>{t(line, lang)}</li>)}
              </ul>
            </section>
            <section>
              <SectionHeading title={labels.warranty} intro={t(process.warranty.intro, lang)} />
              <ul className="card list-disc space-y-2 pl-9">
                {process.warranty.terms.map((line) => <li key={line.en}>{t(line, lang)}</li>)}
              </ul>
            </section>
          </div>
        </div>
      </div>
      <CtaBand title={labels.ctaTitle} label={labels.cta} to={href(lang, "/contact")} />
    </PageShell>
  );
}
