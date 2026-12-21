import reports from "@/data/dailyUpdate.json";
import { fill, getLocalized, type Lang, t } from "@/lib/i18n";
import { site, ui } from "@/lib/site";
import { SampleTag } from "./DemoBanner";
import { SafeImage } from "./SafeImage";

/** Daily reports drawn like a WhatsApp chat. */
export function ChatMock({ lang }: { lang: Lang }) {
  const labels = getLocalized(ui.daily, lang);
  const locale = lang === "te" ? "te-IN" : "en-IN";
  const dateFormat = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const timeFormat = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#efe7dd]">
      <p className="bg-teal-dark px-4 py-3 font-semibold text-white">{site.businessName}</p>
      <ol className="space-y-5 p-3 sm:p-4">
        {reports.map((report) => {
          const date = dateFormat.format(new Date(report.date));
          return (
            <li key={report.date} className="space-y-2">
              <p className="mx-auto w-fit rounded-md bg-white px-3 py-1 text-sm font-medium">
                <time dateTime={report.date}>{date}</time>
              </p>
              <div className="max-w-sm space-y-2 rounded-xl rounded-tl-none bg-white p-3 shadow-sm">
                <p className="flex flex-wrap items-center gap-2 font-bold text-navy">{t(report.project, lang)} <SampleTag lang={lang} /></p>
                <div className="grid grid-cols-2 gap-2">
                  {report.photos.map((photo, i) => (
                    <SafeImage key={photo} src={`/images/daily/${photo}`} alt={fill(labels.photoAlt, { n: i + 1, date })} lang={lang} className="aspect-square" sizes="180px" />
                  ))}
                </div>
                <p className="font-semibold">{labels.work}</p>
                <ul className="list-disc pl-5">
                  {report.workDone.map((line) => <li key={line.en}>{t(line, lang)}</li>)}
                </ul>
                <p><span className="font-semibold">{labels.labour}:</span> {report.labourCount}</p>
                <p><span className="font-semibold">{labels.next}:</span> {t(report.nextPlan, lang)}</p>
                <p className="text-right text-xs text-muted">{timeFormat.format(new Date(`1970-01-01T${report.time}Z`))}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
