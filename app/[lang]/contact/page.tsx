import { ChatIcon, PhoneIcon } from "@/components/Icons";
import { LeadForm } from "@/components/LeadForm";
import { PageShell } from "@/components/PageShell";
import plans from "@/data/plans.json";
import projects from "@/data/projects.json";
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
  const c = getLocalized(ui.common, lang);
  const subjects = Object.fromEntries([
    ...projects.map((p) => [`project:${p.slug}`, `${t(p.title, lang)}, ${t(p.location, lang)}`]),
    ...services.map((s) => [`service:${s.id}`, t(s.title, lang)]),
    ...plans.map((p) => [`plan:${p.id}`, `${t(p.title, lang)} (${p.id})`]),
  ]);

  return (
    <PageShell page="contact" lang={lang}>
      <div className="wrap grid items-start gap-5 lg:grid-cols-[2fr_1fr]">
        <LeadForm lang={lang} labels={getLocalized(ui.form, lang)} slot={getLocalized(ui.slot, lang)} subjects={subjects} demoMode={site.demoMode} />
        <aside className="card space-y-3">
          <a href={telLink(primaryPhone)} className="btn btn-secondary w-full"><PhoneIcon />{c.call} {formatPhone(primaryPhone)}</a>
          <a href={whatsappLink(t(site.whatsappPrefill, lang))} target="_blank" rel="noopener" className="btn btn-whatsapp w-full"><ChatIcon />{c.whatsapp}</a>
          <h2 className="pt-2 font-bold text-navy">{c.address}</h2>
          <address className="not-italic">{t(site.office, lang)}</address>
          <h2 className="font-bold text-navy">{c.hours}</h2>
          <p>{t(site.hours, lang)}</p>
        </aside>
      </div>
    </PageShell>
  );
}
