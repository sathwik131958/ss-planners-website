import { CtaBand } from "@/components/CtaBand";
import { FilterGrid } from "@/components/FilterGrid";
import { PageShell } from "@/components/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { getLocalized, href, t } from "@/lib/i18n";
import { getLang } from "@/lib/params";
import { packageName, projects, sizeBucket } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  return pageMetadata("projects", await getLang(params), "/projects");
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const lang = await getLang(params);
  const labels = getLocalized(ui.projects, lang);
  const unique = (values: string[]) => [...new Set(values)];

  const filters = [
    {
      key: "area", label: labels.area,
      options: unique(projects.map((p) => p.areaId)).map((id) => ({
        value: id,
        label: id === "nearby" ? labels.nearby : t(projects.find((p) => p.areaId === id)!.location, lang),
      })),
    },
    { key: "size", label: labels.size, options: (["small", "medium", "large"] as const).map((value) => ({ value, label: labels[value] })) },
    { key: "package", label: labels.package, options: unique(projects.map((p) => p.package)).map((id) => ({ value: id, label: packageName(id, lang) })) },
  ];

  return (
    <PageShell page="projects" lang={lang}>
      <div className="wrap">
        <FilterGrid
          filters={filters}
          labels={{ all: labels.all, none: labels.none, count: labels.count }}
          items={projects.map((p) => ({
            id: p.slug,
            values: { area: p.areaId, size: sizeBucket(p.builtUpArea), package: p.package },
            card: <ProjectCard project={p} lang={lang} />,
          }))}
        />
      </div>
      <CtaBand title={labels.ctaTitle} label={labels.visit} to={href(lang, "/contact")} />
    </PageShell>
  );
}
