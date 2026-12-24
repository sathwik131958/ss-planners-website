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
    <header className="sticky top-0 z-40 border-b border-stroke bg-surface">
      <div className="wrap flex min-h-18 flex-wrap items-center gap-2 py-2">
        <Link href={href(lang)} aria-label={site.businessName} className="mr-auto flex min-h-14 items-center">
          <Logo />
        </Link>
        <LangToggle lang={lang} label={c.language} />
        <ThemeToggle lang={lang} />
        <NavLinks items={items} menuLabel={c.menu} navLabel={c.mainNav} moreLabel={lang === "te" ? "మరిన్ని" : "More"} />
      </div>
    </header>
  );
}
