import type { Metadata } from "next";
import Link from "next/link";
import { t } from "@/lib/i18n";
import { site, ui } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = { title: `${ui.common.notFound.en} | ${site.businessName}` };

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="wrap py-16 text-center">
          <h1 className="text-2xl font-bold text-navy">{ui.common.notFound.en}</h1>
          <p lang="te">{ui.common.notFound.te}</p>
          <Link href="/en" className="btn btn-primary mt-4">{ui.common.goHome.en}</Link>{" "}
          <Link href="/te" lang="te" className="btn btn-secondary mt-4">{t(ui.common.goHome, "te")}</Link>
        </main>
      </body>
    </html>
  );
}
