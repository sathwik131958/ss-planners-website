import { CtaBand } from "@/components/CtaBand";
import { PageShell } from "@/components/PageShell";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { site, ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/plans">) {
  return pageMetadata("plans", await getLang(params), "/plans");
}

export default async function PlansPage({ params }: PageProps<"/[lang]/plans">) {
  const lang = await getLang(params);

  return (
    <PageShell page="plans" lang={lang}>
      <div className="wrap"><p className="card">{lang === "te" ? "ప్రస్తుతం ప్రణాళికలు అందుబాటులో లేవు." : "No plans are available yet."}</p></div>
      <CtaBand title={t(ui.plans.ctaTitle, lang)} label={t(ui.common.whatsapp, lang)} to={whatsappLink(t(site.whatsappPrefill, lang))} external />
    </PageShell>
  );
}
