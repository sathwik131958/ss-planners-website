import { notFound } from "next/navigation";
import { ProjectPresentation } from "@/components/ProjectPresentation";
import { publishedProjects } from "@/lib/managed-projects";
import { getLang } from "@/lib/params";
import { t } from "@/lib/i18n";
import { formatAmount } from "@/lib/estimate";
import { statusText } from "@/lib/projects";
import { buildMetadata } from "@/lib/seo";
import { ui } from "@/lib/site";
export const dynamic="force-dynamic";
export const dynamicParams=true;
export async function generateMetadata({params}:PageProps<"/[lang]/projects/[slug]">){
  const lang=await getLang(params);const {slug}=await params;const p=(await publishedProjects()).find(p=>p.slug===slug);if(!p)notFound();
  const title=`${t(p.title,lang)}, ${t(p.location,lang)}`;
  return buildMetadata(lang,`/projects/${slug}`,title,`${title}: ${p.builtUpArea} ${t(ui.projects.sqft,lang)}, ${p.floors}, ${formatAmount(p.budget,lang)}. ${statusText(p,lang)}.`);
}
export default async function ProjectPage({params}:PageProps<"/[lang]/projects/[slug]">){const lang=await getLang(params);const {slug}=await params;const project=(await publishedProjects()).find(p=>p.slug===slug);if(!project)notFound();return <ProjectPresentation project={project} lang={lang}/>;}
