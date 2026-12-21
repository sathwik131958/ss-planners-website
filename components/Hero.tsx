import Link from "next/link";
import pages from "@/data/pages.json";
import { fill, href, type Lang, t } from "@/lib/i18n";
import { site, ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { CheckIcon, ChatIcon, RupeeIcon } from "./Icons";
import { SafeImage } from "./SafeImage";

export function Hero({ lang }: { lang: Lang }) {
  const areas = site.areas.map((area) => t(area, lang)).join(", ");

  return (
    <section className="border-b border-line bg-white">
      <div className="wrap grid items-center gap-6 py-5 sm:py-10 lg:grid-cols-2">
        <div>
          <p className="chip gap-2 bg-teal-tint text-teal-dark"><CheckIcon width={16} height={16} />{t(ui.home.badge, lang)}</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">{t(pages.home.title, lang)}</h1>
          <div aria-hidden="true" className="dimension mt-2" />
          <p className="mt-3 text-muted sm:text-lg">{t(pages.home.intro, lang)}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link href={href(lang, "/estimator")} className="btn btn-primary"><RupeeIcon />{t(ui.common.freeEstimate, lang)}</Link>
            <a href={whatsappLink(t(site.whatsappPrefill, lang))} target="_blank" rel="noopener" className="btn btn-whatsapp"><ChatIcon />{t(ui.common.whatsapp, lang)}</a>
          </div>
          <p className="mt-3 text-sm font-semibold text-navy">{fill(t(ui.home.serving, lang), { areas })}</p>
        </div>
        <SafeImage src="/images/hero.jpg" alt={fill(t(ui.home.heroAlt, lang), { name: site.businessName })} lang={lang} sizes="(min-width: 1024px) 50vw, 100vw" eager />
      </div>
    </section>
  );
}
