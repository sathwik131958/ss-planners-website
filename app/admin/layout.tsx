import Link from "next/link";
import type { Metadata } from "next";
import "../globals.css";
import { ThemeInit } from "@/components/ThemeInit";
import { ThemeToggle } from "@/components/ThemeToggle";
import { fontVariables } from "@/lib/fonts";
export const metadata: Metadata = {
  title: "Website Admin | SS Planners & Constructions",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <ThemeInit />
      </head>
      <body>
        <a
          href="#admin-main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3"
        >
          Skip to admin content
        </a>
        <header className="border-b border-stroke bg-surface">
          <div className="wrap flex flex-wrap items-center justify-between gap-3 py-4">
            <Link
              href="/admin/projects/"
              prefetch={false}
              className="font-bold text-content"
            >
              SS Planners · Website Admin
            </Link>
            <ThemeToggle lang="en" />
          </div>
        </header>
        <main id="admin-main" className="wrap py-6 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
