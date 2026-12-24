import Link from "next/link";
import pages from "@/data/pages.json";
import { fill, href, type Lang, t } from "@/lib/i18n";
import { primaryPhone, site, telLink, ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { CheckIcon, ChatIcon, PhoneIcon, RupeeIcon } from "./Icons";
import { SafeImage } from "./SafeImage";
import { AudioPrompt } from "./AudioPrompt";

export function Hero({ lang }: { lang: Lang }) {
  const areas = site.areas.map((area) => t(area, lang)).join(", ");

  return (
    <section className="border-b border-stroke bg-surface-soft">
      <div className="wrap grid items-center gap-8 py-8 sm:py-14 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="chip gap-2 bg-surface-soft text-content"><CheckIcon width={16} height={16} />{t(ui.home.badge, lang)}</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-content sm:text-5xl">{t(pages.home.title, lang)}</h1>
          <div aria-hidden="true" className="dimension mt-2" />
          <p className="mt-4 max-w-prose text-content-muted sm:text-lg">{t(pages.home.intro, lang)}</p>
          <AudioPrompt clip="home" lang={lang} className="mt-3" />
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <a href={telLink(primaryPhone)} className="btn btn-secondary"><PhoneIcon />{t(ui.common.call, lang)}</a>
            <a href={whatsappLink(t(site.whatsappPrefill, lang))} target="_blank" rel="noopener" className="btn btn-whatsapp"><ChatIcon />{t(ui.common.whatsapp, lang)}</a>
            <Link href={href(lang, "/estimator")} className="btn btn-primary"><RupeeIcon />{t(ui.common.getEstimate, lang)}</Link>
          </div>
          <p className="mt-4 text-sm font-semibold text-content-muted">{fill(t(ui.home.serving, lang), { areas })}</p>
        </div>
        <SafeImage src="/images/hero.jpg" alt={fill(t(ui.home.heroAlt, lang), { name: site.businessName })} lang={lang} className="aspect-[4/3] lg:aspect-square" sizes="(min-width: 1024px) 50vw, 100vw" eager />
      </div>
    </section>
  );
}
