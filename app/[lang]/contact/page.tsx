import { ChatIcon, PhoneIcon } from "@/components/Icons";
import { AudioPrompt } from "@/components/AudioPrompt";
import { LeadForm } from "@/components/LeadForm";
import { PageShell } from "@/components/PageShell";
import { publishedProjects } from "@/lib/managed-projects";
export const dynamic = "force-dynamic";
import services from "@/data/services.json";
import { getLocalized, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { formatPhone, primaryPhone, site, telLink, ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  return pageMetadata("contact", await getLang(params), "/contact");
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const lang = await getLang(params);
  const projects = await publishedProjects();
  const c = getLocalized(ui.common, lang);
  const subjects = Object.fromEntries([
    ...projects.map((p) => [`project:${p.slug}`, `${t(p.title, lang)}, ${t(p.location, lang)}`]),
    ...services.map((s) => [`service:${s.id}`, t(s.title, lang)]),
  ]);

  return (
    <PageShell page="contact" lang={lang}>
      <div className="wrap space-y-5">
        <section className="card space-y-3" aria-label={lang === "te" ? "నేరుగా సంప్రదించండి" : "Contact us directly"}>
          <h2 className="text-xl font-bold text-content">{lang === "te" ? "నేరుగా మాట్లాడండి" : "Talk to us directly"}</h2>
          <AudioPrompt clip="contact" lang={lang} />
          <div className="flex flex-wrap gap-3">
            <a href={telLink(primaryPhone)} className="btn btn-secondary"><PhoneIcon />{c.call} {formatPhone(primaryPhone)}</a>
            <a href={whatsappLink(t(site.whatsappPrefill, lang))} target="_blank" rel="noopener" className="btn btn-whatsapp"><ChatIcon />{c.whatsapp}</a>
          </div>
          <p className="text-sm text-content-muted">{lang === "te" ? "WhatsAppలో సిద్ధమైన సందేశం తెరుచుకుంటుంది. మాకు పంపడానికి అక్కడ Send నొక్కండి." : "WhatsApp opens a prepared message. Tap Send there to contact us."}</p>
        </section>
        <div className="grid items-start gap-5 lg:grid-cols-[2fr_1fr]">
        <LeadForm lang={lang} labels={getLocalized(ui.form, lang)} slot={getLocalized(ui.slot, lang)} subjects={subjects} />
        <aside className="card space-y-3">
          <h2 className="pt-2 font-bold text-content">{c.address}</h2>
          <address className="not-italic">{t(site.office, lang)}</address>
          {site.hours.en && <><h2 className="font-bold text-content">{c.hours}</h2><p>{t(site.hours, lang)}</p></>}
        </aside>
        </div>
      </div>
    </PageShell>
  );
}
