import pages from "@/data/pages.json";
import { type Lang, t } from "@/lib/i18n";
import type { PageKey } from "@/lib/seo";
import { SectionHeading } from "./SectionHeading";

export function PageShell({ page, lang, children }: { page: PageKey; lang: Lang; children: React.ReactNode }) {
  return (
    <>
      <div className="wrap pt-8 sm:pt-12">
        <SectionHeading as="h1" title={t(pages[page].title, lang)} intro={t(pages[page].intro, lang)} />
      </div>
      {children}
    </>
  );
}
