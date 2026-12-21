import { type Lang, t } from "@/lib/i18n";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/siteUrl";

export function LocalBusinessJsonLd({ lang }: { lang: Lang }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.businessName,
    url: `${siteUrl}/${lang}/`,
    telephone: site.phones.map((phone) => `+91${phone}`),
    founder: { "@type": "Person", name: site.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: t(site.office, lang),
      addressLocality: t(site.areas[0], lang),
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    areaServed: site.areas.map((area) => t(area, lang)),
  };

  // "<" is escaped so that no content can close the script tag early.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
