import { CtaBand } from "@/components/CtaBand";
import { PageShell } from "@/components/PageShell";
import { SafeImage } from "@/components/SafeImage";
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
            <li key={person.id} className="card space-y-2 p-3">
              {person.image && <SafeImage src={`/images/team/${person.image}`} alt={`${t(person.name, lang)}, ${t(person.role, lang)}`} lang={lang} />}
              <h2 className="text-lg font-bold text-content">{t(person.name, lang)}</h2>
              <p className="font-semibold">{t(person.role, lang)}</p>
              {person.about.en && <p>{t(person.about, lang)}</p>}
              {person.experience.en && <p className="text-sm text-content-muted">{t(person.experience, lang)}</p>}
            </li>
          ))}
        </ul>
      </div>
      <CtaBand title={labels.ctaTitle} label={t(ui.common.enquire, lang)} to={href(lang, "/contact")} />
    </PageShell>
  );
}
