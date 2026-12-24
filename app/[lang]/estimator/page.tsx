import { EstimatorForm } from "@/components/EstimatorForm";
import { AudioPrompt } from "@/components/AudioPrompt";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import pages from "@/data/pages.json";
import { t } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";

export async function generateMetadata({ params }: PageProps<"/[lang]/estimator">) {
  return pageMetadata("estimator", await getLang(params), "/estimator");
}

export default async function EstimatorPage({ params }: PageProps<"/[lang]/estimator">) {
  const lang = await getLang(params);
  return <section className="relative isolate overflow-hidden bg-surface py-8 sm:py-12 lg:min-h-[820px]">
    <div className="relative mb-6 aspect-[16/9] sm:aspect-[2/1] lg:absolute lg:inset-0 lg:mb-0 lg:aspect-auto">
      <Image src="/images/house-cost-estimator.png" alt="3D house model and measured floor plans" fill sizes="100vw" priority className="object-cover object-[72%_center] opacity-90 lg:object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface/45 via-surface/10 to-transparent lg:from-surface/35 lg:via-transparent" aria-hidden="true" />
    </div>
    <div className="wrap relative lg:max-w-none lg:px-[clamp(24px,4vw,72px)] lg:py-8">
      <div className="max-w-2xl rounded-xl border border-stroke/70 bg-surface/95 p-4 shadow-2xl backdrop-blur-md sm:p-6 lg:w-[42%] lg:max-w-[590px]">
        <SectionHeading as="h1" title={t(pages.estimator.title, lang)} intro={t(pages.estimator.intro, lang)} />
        <AudioPrompt clip="estimator" lang={lang} className="mb-4" />
        <EstimatorForm lang={lang} />
      </div>
    </div>
  </section>;
}
