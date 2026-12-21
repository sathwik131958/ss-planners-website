import Link from "next/link";
import { getLocalized, href, type Lang, t } from "@/lib/i18n";
import { formatPhone, navItems, site, telLink, ui } from "@/lib/site";

export function Footer({ lang }: { lang: Lang }) {
  const nav = getLocalized(ui.nav, lang);
  const c = getLocalized(ui.common, lang);

  return (
    <footer className="on-dark mt-16 bg-navy-dark pb-24 pt-10 text-white md:pb-10">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{site.businessName}</p>
          <p className="mt-2 text-white/85">{t(site.tagline, lang)}</p>
          <p className="mt-3 text-white/85">{c.proprietor}: {site.owner}</p>
          <p className="text-white/85">{site.licenseNumber ? `${c.licence}: ${site.licenseNumber}` : c.licenceSoon}</p>
        </div>
        <div>
          <h2 className="font-bold">{c.address}</h2>
          <address className="not-italic text-white/85">{t(site.office, lang)}</address>
          <h2 className="mt-4 font-bold">{c.phones}</h2>
          <ul>
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={telLink(phone)} className="inline-flex min-h-11 items-center underline underline-offset-4">{formatPhone(phone)}</a>
              </li>
            ))}
          </ul>
          <h2 className="mt-4 font-bold">{c.areas}</h2>
          <p className="text-white/85">{site.areas.map((area) => t(area, lang)).join(", ")}</p>
          <h2 className="mt-4 font-bold">{c.hours}</h2>
          <p className="text-white/85">{t(site.hours, lang)}</p>
        </div>
        <nav aria-label={c.quickLinks}>
          <h2 className="font-bold">{c.quickLinks}</h2>
          <ul className="grid grid-cols-2 gap-x-4">
            {navItems.map(([key, path]) => (
              <li key={key}>
                <Link href={href(lang, path)} className="inline-flex min-h-11 items-center text-white/85 hover:underline">{nav[key]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
