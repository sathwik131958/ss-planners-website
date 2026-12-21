import { fill, type Lang, t } from "@/lib/i18n";
import { photoPath, type Project } from "@/lib/projects";
import { ui } from "@/lib/site";
import { SafeImage } from "./SafeImage";

export function StageGallery({ project, lang }: { project: Project; lang: Lang }) {
  const date = new Intl.DateTimeFormat(lang === "te" ? "te-IN" : "en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <ol className="space-y-6 border-l-2 border-orange pl-4">
      {project.stages.map((stage) => (
        <li key={stage.name.en}>
          <h3 className="text-lg font-bold text-navy">{t(stage.name, lang)}</h3>
          <p className="text-sm text-muted"><time dateTime={stage.date}>{date.format(new Date(stage.date))}</time></p>
          <ul className="mt-2 grid grid-cols-2 gap-3 md:grid-cols-3">
            {stage.photos.map((photo, i) => (
              <li key={photo}>
                <SafeImage
                  src={photoPath(project.slug, photo)}
                  alt={fill(t(ui.projects.photoAlt, lang), { stage: t(stage.name, lang), n: i + 1, project: t(project.title, lang) })}
                  lang={lang}
                  sizes="(min-width: 768px) 33vw, 50vw"
                />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
