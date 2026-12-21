import { EstimatorForm } from "@/components/EstimatorForm";
import { PageShell } from "@/components/PageShell";
import packages from "@/data/packages.json";
import rates from "@/data/rates.json";
import { getLocalized, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { site, ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/estimator">) {
  return pageMetadata("estimator", await getLang(params), "/estimator");
}

export default async function EstimatorPage({ params }: PageProps<"/[lang]/estimator">) {
  const lang = await getLang(params);

  return (
    <PageShell page="estimator" lang={lang}>
      <div className="wrap">
        <EstimatorForm
          lang={lang}
          packages={packages.map(({ id, name, ratePerSqft, highlight }) => ({ id, name: t(name, lang), ratePerSqft, highlight }))}
          labels={getLocalized(ui.estimator, lang)}
          form={getLocalized(ui.form, lang)}
          disclaimer={t(rates.disclaimer, lang)}
          perSqft={t(ui.packages.perSqft, lang)}
          coverage={rates.plotHelper.coveragePercent}
          demoMode={site.demoMode}
        />
      </div>
    </PageShell>
  );
}
