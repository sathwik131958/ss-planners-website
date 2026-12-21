"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Lang, switchLangPath } from "@/lib/i18n";

export function LangToggle({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname();
  const other: Lang = lang === "en" ? "te" : "en";

  return (
    <Link
      href={switchLangPath(pathname, other)}
      lang={other}
      hrefLang={other}
      title={label}
      className="btn min-w-16 border border-navy px-3 text-sm text-navy hover:bg-navy hover:text-white"
      // The one Telugu word on an English page uses the phone's own font, so no webfont is downloaded for it.
      style={other === "te" ? { fontFamily: "system-ui, sans-serif" } : undefined}
    >
      {other === "te" ? "తెలుగు" : "English"}
    </Link>
  );
}
