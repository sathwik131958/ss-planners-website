"use client";

import { usePathname } from "next/navigation";
import { type Lang, switchLangPath } from "@/lib/i18n";
import { useClientValue } from "@/lib/useClientValue";

export function LangToggle({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname();
  const search = useClientValue(() => window.location.search);
  const other: Lang = lang === "en" ? "te" : "en";

  return (
    <a
      href={`${switchLangPath(pathname, other)}${search}`}
      lang={other}
      hrefLang={other}
      title={label}
      aria-label={`${label}: ${other === "te" ? "తెలుగు" : "English"}`}
      className="btn min-h-11 border border-stroke bg-surface px-3 text-sm text-content hover:bg-surface-soft"
      // The one Telugu word on an English page uses the phone's own font, so no webfont is downloaded for it.
      style={other === "te" ? { fontFamily: "system-ui, sans-serif" } : undefined}
    >
      {other === "te" ? "తెలుగు" : "English"}
    </a>
  );
}
