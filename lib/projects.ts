import packages from "@/data/packages.json";
import projects from "@/data/projects.json";
import { fill, type Lang, t } from "./i18n";
import { ui } from "./site";

export { projects };
export type Project = (typeof projects)[number];

export const monthsLate = (p: Project) => Math.max(0, p.actualMonths - p.plannedMonths);
export const statusText = (p: Project, lang: Lang) =>
  monthsLate(p) === 0 ? t(ui.projects.onTime, lang) : fill(t(ui.projects.late, lang), { n: monthsLate(p) });

export const packageName = (id: string, lang: Lang) => t(packages.find((p) => p.id === id)!.name, lang);
export const photoPath = (slug: string, file: string) => `/images/projects/${slug}/${file}`;
export const sizeBucket = (area: number) => (area <= 1200 ? "small" : area <= 2000 ? "medium" : "large");
