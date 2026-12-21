import { CtaBand } from "@/components/CtaBand";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageShell } from "@/components/PageShell";
import faq from "@/data/faq.json";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { site, ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  return pageMetadata("faq", await getLang(params), "/faq");
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const lang = await getLang(params);

  return (
    <PageShell page="faq" lang={lang}>
      <div className="wrap"><FAQAccordion items={faq} lang={lang} /></div>
      <CtaBand title={t(ui.faq.ctaTitle, lang)} label={t(ui.faq.cta, lang)} to={whatsappLink(t(site.whatsappPrefill, lang))} external />
    </PageShell>
  );
}
