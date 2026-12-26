import { CtaBand } from "@/components/CtaBand";
import { PageShell } from "@/components/PageShell";
import { SafeImage } from "@/components/SafeImage";
import { constructionPackage, totalPaymentPercent } from "@/data/constructionPackage";
import { href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/packages">) { return pageMetadata("packages", await getLang(params), "/packages"); }
export default async function PackagesPage({ params }: PageProps<"/[lang]/packages">) {
  const lang = await getLang(params);
  return <PageShell page="packages" lang={lang}>
    <section className="wrap mb-6" aria-labelledby="package-summary"><div className="card p-5 sm:p-7"><p className="eyebrow">{lang === "te" ? "ఒక నిర్మాణ ప్యాకేజీ" : "One construction package"}</p><h2 id="package-summary" className="mt-2 text-2xl font-bold">{t(constructionPackage.name, lang)}</h2><p className="mt-2 text-content-muted">{t(constructionPackage.summary, lang)}</p><p className="mt-5 text-3xl font-extrabold text-accent">{constructionPackage.price}</p><p className="text-content-muted">{t(constructionPackage.unit, lang)}</p></div><div className="mt-6 grid gap-6 lg:gap-8">{constructionPackage.photos.map((photo, index) => <div key={photo} className="card overflow-hidden p-2 shadow-lg sm:p-3"><SafeImage src={photo} alt={`${t(constructionPackage.name, lang)} brochure photo ${index + 1}`} lang={lang} className="aspect-[1586/992] w-full" sizes="(min-width: 1280px) 1152px, 100vw" /></div>)}</div></section>
    <section className="wrap grid gap-5 md:grid-cols-2" aria-label={t(constructionPackage.name, lang)}>{constructionPackage.groups.map((group) => <article key={group.title.en} className="card p-5"><h2 className="text-xl font-bold">{t(group.title, lang)}</h2><ol className="mt-4 space-y-4">{group.items.map((item) => <li key={item.number} className="border-t border-stroke pt-3"><div className="flex min-w-0 gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-soft text-sm font-bold text-link">{item.number}</span><div className="min-w-0"><h3 className="font-semibold">{t(item.label, lang)}</h3><p className="mt-1 text-sm leading-relaxed text-content-muted">{t(item.detail, lang)}</p>{item.highlight && <p className="mt-2 rounded-r-md border-l-[3px] border-accent bg-surface-soft px-3 py-2 text-sm font-semibold leading-relaxed text-link">{t(item.highlight, lang)}</p>}</div></div></li>)}</ol></article>)}</section>
    <section className="wrap mt-6"><div className="card overflow-x-auto p-5"><div className="flex items-center justify-between gap-3"><h2 className="text-xl font-bold">{lang === "te" ? "చెల్లింపు షెడ్యూల్" : "Payment schedule"}</h2><span className="rounded-full bg-surface-soft px-3 py-1 text-sm font-bold text-link">{totalPaymentPercent}%</span></div><table className="mt-4 min-w-full text-left text-sm"><tbody>{constructionPackage.payments.map(([milestone, percent]) => <tr key={milestone} className="border-t border-stroke"><th className="py-3 pr-5 font-medium">{milestone}</th><td className="py-3 text-right font-semibold">{percent}%</td></tr>)}</tbody></table></div></section>
    <CtaBand title={lang === "te" ? "మీ బడ్జెట్ అంచనా" : "What would your house cost?"} label={lang === "te" ? "అంచనా పొందండి" : "Estimate my budget"} to={href(lang, "/estimator")} />
  </PageShell>;
}
