import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { StickyActions } from "@/components/StickyActions";
import { fontVariables } from "@/lib/fonts";
import { isLang, languages, t } from "@/lib/i18n";
import { site, ui } from "@/lib/site";
import { siteUrl } from "@/lib/siteUrl";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.businessName,
  ...(site.hideFromSearch && { robots: { index: false, follow: false } }),
};
export const viewport: Viewport = { themeColor: "#1b3a6b" };

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
          {t(ui.common.skip, lang)}
        </a>
        <LocalBusinessJsonLd lang={lang} />
        <DemoBanner lang={lang} />
        <Header lang={lang} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer lang={lang} />
        <StickyActions lang={lang} />
      </body>
    </html>
  );
}
