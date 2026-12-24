import { fill, type Lang, t } from "@/lib/i18n";
import { photoPath, type Project } from "@/lib/projects";
import { ui } from "@/lib/site";
import { SafeImage } from "./SafeImage";

export function StageGallery({ project, lang }: { project: Project; lang: Lang }) {
  const date = new Intl.DateTimeFormat(lang === "te" ? "te-IN" : "en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    project.stages.length === 0 ? (
      <SafeImage src={photoPath(project.slug)} alt={t(project.title, lang)} lang={lang} className="aspect-[16/9]" />
    ) : <ol className="space-y-6 border-l-2 border-accent pl-4">
      {project.stages.map((stage) => (
        <li key={stage.name.en}>
          <h3 className="text-lg font-bold text-content">{t(stage.name, lang)}</h3>
          <p className="text-sm text-content-muted"><time dateTime={stage.date}>{date.format(new Date(stage.date))}</time></p>
          {stage.photos.length > 0 && <ul className="mt-2 grid grid-cols-2 gap-3 md:grid-cols-3">
            {stage.photos.map((photo, i) => (
              <li key={photo}>
                <SafeImage
                  src={photoPath(project.slug, photo)}
                  alt={project.photoAlts?.[photo] ? t(project.photoAlts[photo], lang) : fill(t(ui.projects.photoAlt, lang), { stage: t(stage.name, lang), n: i + 1, project: t(project.title, lang) })}
                  lang={lang}
                  sizes="(min-width: 768px) 33vw, 50vw"
                />
              </li>
            ))}
          </ul>}
        </li>
      ))}
    </ol>
  );
}
