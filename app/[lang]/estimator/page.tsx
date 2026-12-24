import { EstimatorForm } from "@/components/EstimatorForm";
import { AudioPrompt } from "@/components/AudioPrompt";
import { PageShell } from "@/components/PageShell";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/estimator">) {
  return pageMetadata("estimator", await getLang(params), "/estimator");
}

export default async function EstimatorPage({ params }: PageProps<"/[lang]/estimator">) {
  const lang = await getLang(params);
  return <PageShell page="estimator" lang={lang}>
    <div className="wrap">
      <AudioPrompt clip="estimator" lang={lang} className="mb-4" />
      <EstimatorForm lang={lang} />
    </div>
  </PageShell>;
}
