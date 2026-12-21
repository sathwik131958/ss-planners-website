import Link from "next/link";
import { getLocalized, href, type Lang } from "@/lib/i18n";
import { navItems, ui } from "@/lib/site";
import { LangToggle } from "./LangToggle";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function Header({ lang }: { lang: Lang }) {
  const nav = getLocalized(ui.nav, lang);
  const c = getLocalized(ui.common, lang);
  const items = navItems.map(([key, path]) => ({ href: href(lang, path), label: nav[key] }));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white xl:static">
      <div className="wrap flex flex-wrap items-center gap-x-2">
        <Link href={href(lang)} className="mr-auto flex min-h-16 items-center">
          <Logo />
        </Link>
        <NavLinks items={items} menuLabel={c.menu} navLabel={c.mainNav} />
        <LangToggle lang={lang} label={c.language} />
      </div>
    </header>
  );
}
