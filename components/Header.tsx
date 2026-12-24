import Link from "next/link";
import { getLocalized, href, type Lang } from "@/lib/i18n";
import { navItems, site, ui } from "@/lib/site";
import { LangToggle } from "./LangToggle";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ lang }: { lang: Lang }) {
  const nav = getLocalized(ui.nav, lang);
  const c = getLocalized(ui.common, lang);
  const items = [
    ...navItems.map(([key, path]) => ({ href: href(lang, path), label: nav[key], key })),
    { href: "/admin/", label: lang === "te" ? "అడ్మిన్" : "Admin", key: "admin" },
  ];

  return (
    <header className="site-header sticky top-0 z-40 isolate overflow-visible border-b border-stroke bg-surface">
      <div className="wrap relative z-10 flex min-h-18 items-center gap-1 py-2 sm:gap-2 xl:max-w-[1600px]">
        <Link href={href(lang)} aria-label={site.businessName} className="mr-auto flex min-h-14 shrink-0 items-center xl:mr-2">
          <Logo />
        </Link>
        <NavLinks items={items} menuLabel={c.menu} navLabel={c.mainNav} moreLabel={lang === "te" ? "మరిన్ని" : "More"} />
        <LangToggle lang={lang} label={c.language} />
        <ThemeToggle lang={lang} />
      </div>
    </header>
  );
}
