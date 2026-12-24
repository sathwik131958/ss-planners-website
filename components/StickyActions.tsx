import Link from "next/link";
import { getLocalized, href, type Lang, t } from "@/lib/i18n";
import { primaryPhone, site, telLink, ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, PhoneIcon, RupeeIcon } from "./Icons";

const item = "flex min-h-16 flex-col items-center justify-center gap-0.5 px-1 py-1 text-center text-sm font-semibold leading-tight";

export function StickyActions({ lang }: { lang: Lang }) {
  const c = getLocalized(ui.common, lang);
  const chat = whatsappLink(t(site.whatsappPrefill, lang));

  return (
    <>
      <nav aria-label={c.quickActions} className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-stroke bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
        <a href={telLink(primaryPhone)} className={`${item} text-content`}><PhoneIcon />{c.call}</a>
        <a href={chat} target="_blank" rel="noopener" className={`${item} bg-teal text-navy-dark`}><ChatIcon />{c.whatsapp}</a>
        <Link href={href(lang, "/estimator")} className={`${item} bg-accent text-[var(--action-foreground)]`}><RupeeIcon />{c.getEstimate}</Link>
      </nav>
      {/* Wider screens get a floating WhatsApp button instead of the bar. */}
      <aside aria-label={c.quickActions} className="fixed bottom-5 right-5 z-50 hidden md:block">
        <a href={chat} target="_blank" rel="noopener" className="btn btn-whatsapp rounded-full shadow-lg">
          <ChatIcon />{c.whatsapp}
        </a>
      </aside>
    </>
  );
}
