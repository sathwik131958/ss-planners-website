import { CtaBand } from "@/components/CtaBand";
import { CheckIcon } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import pages from "@/data/pages.json";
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
    <div className="bg-[url('/images/process-background.png')] bg-cover bg-center bg-scroll pb-12 lg:bg-fixed">
      <div className="wrap pt-8 sm:pt-12"><div className="mb-8 rounded-xl border border-stroke bg-surface/95 p-5 shadow-lg sm:p-7"><SectionHeading as="h1" title={t(pages.process.title, lang)} intro={t(pages.process.intro, lang)} /></div></div>
      <div className="wrap space-y-12">
        <section>
          <div className="mb-5 inline-block rounded-lg bg-surface/95 px-5 py-3 shadow-lg"><SectionHeading title={labels.stages} /></div>
          <ol className="space-y-4 border-l-2 border-accent pl-4">
            {process.stages.map((stage, i) => (
              <li key={stage.title.en} className="card bg-surface/95 shadow-lg">
                <p className="text-sm font-bold text-link">{fill(labels.stage, { n: i + 1 })}</p>
                <h3 className="text-lg font-bold text-content">{t(stage.title, lang)}</h3>
                <p>{t(stage.description, lang)}</p>
                <h4 className="mt-3 font-semibold text-content">{labels.checks}</h4>
                <ul className="mt-1 space-y-1">
                  {stage.checks.map((check) => (
                    <li key={check.en} className="flex gap-2"><CheckIcon className="mt-1 shrink-0 text-content" />{t(check, lang)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <div className="mb-5 inline-block rounded-lg bg-surface/95 px-5 py-3 shadow-lg"><SectionHeading title={labels.approvals} /></div>
          <ul className="card list-disc space-y-2 bg-surface/95 pl-9 shadow-lg">
            {process.approvals.map((line) => <li key={line.en}>{t(line, lang)}</li>)}
          </ul>
        </section>
      </div>
      <CtaBand title={labels.ctaTitle} label={labels.cta} to={href(lang, "/contact")} />
    </div>
  );
}
