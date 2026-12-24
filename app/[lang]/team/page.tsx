import { CtaBand } from "@/components/CtaBand";
import { PageShell } from "@/components/PageShell";
import Image from "next/image";
import team from "@/data/team.json";
import { getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/team">) {
  return pageMetadata("team", await getLang(params), "/team");
}

export default async function TeamPage({ params }: PageProps<"/[lang]/team">) {
  const lang = await getLang(params);
  const labels = getLocalized(ui.team, lang);

  return (
    <PageShell page="team" lang={lang}>
      <div className="wrap">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((person) => (
            <li key={person.id} className="card overflow-hidden p-0 shadow-lg">
              {person.image && <div className={person.id === "mounika" ? "bg-gradient-to-b from-sky-200 via-surface-soft to-surface px-3 pt-3" : ""}><Image src={`/images/team/${person.image}`} alt={t(person.name, lang)} width={person.id === "mounika" ? 1056 : 1260} height={person.id === "mounika" ? 1489 : 1836} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="block h-auto w-full" /></div>}
              <div className="space-y-2 border-t border-stroke p-5">
              <h2 className="text-xl font-bold text-content">{t(person.name, lang)}</h2>
              <p className="font-semibold text-content-muted">{t(person.role, lang)}</p>
              {person.about.en && <p>{t(person.about, lang)}</p>}
              {person.experience.en && <p className="text-sm text-content-muted">{t(person.experience, lang)}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand title={labels.ctaTitle} label={t(ui.common.enquire, lang)} to={href(lang, "/contact")} />
    </PageShell>
  );
}
