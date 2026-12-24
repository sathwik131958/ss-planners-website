import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.businessName,
  alternates: { canonical: "/en/" },
};

/** A static export cannot send a server redirect, so "/" forwards with a meta refresh. */
export default function RootRedirect() {
  return (
    <main className="wrap py-10">
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <h1 className="text-2xl font-bold text-content">{site.businessName}</h1>
      <Link href="/en" className="btn btn-primary mt-4">English</Link>{" "}
      <Link href="/te" lang="te" className="btn btn-secondary mt-4">తెలుగు</Link>
    </main>
  );
}
