import { ChatMock } from "@/components/ChatMock";
import { CtaBand } from "@/components/CtaBand";
import { CheckIcon } from "@/components/Icons";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/daily-update">) {
  return pageMetadata("dailyUpdate", await getLang(params), "/daily-update");
}

export default async function DailyUpdatePage({ params }: PageProps<"/[lang]/daily-update">) {
  const lang = await getLang(params);
  const labels = getLocalized(ui.daily, lang);

  return (
    <PageShell page="dailyUpdate" lang={lang}>
      <div className="wrap grid items-start gap-8 lg:grid-cols-2">
        <section>
          <SectionHeading title={labels.promiseTitle} intro={labels.promise} />
          <ul className="card space-y-2">
            {[labels.point1, labels.point2, labels.point3, labels.point4].map((point) => (
              <li key={point} className="flex gap-2"><CheckIcon className="mt-1 shrink-0 text-teal-dark" />{point}</li>
            ))}
          </ul>
        </section>
        <section>
          <SectionHeading title={labels.sampleTitle} />
          <ChatMock lang={lang} />
        </section>
      </div>
      <CtaBand title={labels.ctaTitle} label={t(ui.common.enquire, lang)} to={href(lang, "/contact")} />
    </PageShell>
  );
}
