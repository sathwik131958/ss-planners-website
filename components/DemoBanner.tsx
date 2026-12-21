import { type Lang, t } from "@/lib/i18n";
import { site, ui } from "@/lib/site";

export function DemoBanner({ lang }: { lang: Lang }) {
  if (!site.demoMode) return null;
  return <p className="bg-navy px-4 py-1 text-center text-sm font-medium text-white">{t(ui.common.demoBanner, lang)}</p>;
}

/** Marks a single piece of content as sample data while demo mode is on. */
export function SampleTag({ lang }: { lang: Lang }) {
  if (!site.demoMode) return null;
  return <span className="chip bg-orange-tint text-orange-dark">{t(ui.common.sample, lang)}</span>;
}
