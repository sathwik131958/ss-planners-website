import { constructionPackage } from "@/data/constructionPackage";
import { fill, type Lang, t } from "./i18n";
import { ui } from "./site";

export type { Project } from "./project-model";
import type { Project } from "./project-model";

export const monthsLate = (p: Project) => Math.max(0, p.actualMonths - p.plannedMonths);
export const statusText = (p: Project, lang: Lang) =>
  monthsLate(p) === 0 ? t(ui.projects.onTime, lang) : fill(t(ui.projects.late, lang), { n: monthsLate(p) });

export const packageName = (_id: string, lang: Lang) => t(constructionPackage.name, lang);
export const photoPath = (slug: string, file?: string) => file?.startsWith("/api/project-images/") ? file : `/images/projects/${slug}/${file || "placeholder.jpg"}`;
export const sizeBucket = (area: number) => (area <= 1200 ? "small" : area <= 2000 ? "medium" : "large");
