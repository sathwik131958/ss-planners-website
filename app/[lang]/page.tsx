import { SectionHeading } from "@/components/SectionHeading";
import { type Lang, t } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = (await params) as { lang: Lang };
  return (
    <div className="wrap py-10">
      <SectionHeading as="h1" title={site.businessName} intro={t(site.tagline, lang)} />
    </div>
  );
}
