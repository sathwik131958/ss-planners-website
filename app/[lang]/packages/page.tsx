import { CtaBand } from "@/components/CtaBand";
import { PackageCard } from "@/components/PackageCard";
import { PageShell } from "@/components/PageShell";
import packages from "@/data/packages.json";
import { getLocalized, href } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/packages">) {
  return pageMetadata("packages", await getLang(params), "/packages");
}

export default async function PackagesPage({ params }: PageProps<"/[lang]/packages">) {
  const lang = await getLang(params);
  const labels = getLocalized(ui.packages, lang);

  return (
    <PageShell page="packages" lang={lang}>
      <div className="wrap grid items-start gap-5 lg:grid-cols-3">
        {packages.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} lang={lang} />)}
      </div>
      <CtaBand title={labels.ctaTitle} label={labels.estimate} to={href(lang, "/estimator")} />
    </PageShell>
  );
}
