import plans from "@/data/plans.json";
import { fill, getLocalized, type Lang, t } from "@/lib/i18n";
import { ui } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { SampleTag } from "./DemoBanner";
import { FilterGrid } from "./FilterGrid";
import { ChatIcon } from "./Icons";
import { SafeImage } from "./SafeImage";

const unique = <T,>(values: T[]) => [...new Set(values)];

export function PlanFilter({ lang }: { lang: Lang }) {
  const labels = getLocalized(ui.plans, lang);
  const facing = (value: string) => labels[value as "east" | "west" | "north" | "south"];

  const filters = [
    { key: "plot", label: labels.plot, options: unique(plans.map((p) => p.plotSizeSqYards)).sort((a, b) => a - b).map((v) => ({ value: String(v), label: `${v} ${labels.sqyd}` })) },
    { key: "facing", label: labels.facing, options: unique(plans.map((p) => p.facing)).map((v) => ({ value: v, label: facing(v) })) },
    { key: "bhk", label: labels.bhk, options: unique(plans.map((p) => p.bhk)).sort().map((v) => ({ value: String(v), label: `${v} BHK` })) },
    { key: "vastu", label: labels.vastu, options: [{ value: "yes", label: labels.vastuYes }, { value: "no", label: labels.vastuNo }] },
  ];

  const items = plans.map((plan) => {
    const title = t(plan.title, lang);
    return {
      id: plan.id,
      values: { plot: String(plan.plotSizeSqYards), facing: plan.facing, bhk: String(plan.bhk), vastu: plan.vastuCompliant ? "yes" : "no" },
      card: (
        <article className="card flex w-full flex-col gap-2 p-3">
          <SafeImage src={`/images/plans/${plan.image}`} alt={title} lang={lang} />
          <div className="flex flex-wrap gap-2">
            {plan.vastuCompliant && <span className="chip bg-teal-tint text-teal-dark">{labels.vastuYes}</span>}
            <SampleTag lang={lang} />
          </div>
          <h2 className="text-lg font-bold text-navy">{title}</h2>
          <p className="text-muted">{plan.plotSizeSqYards} {labels.sqyd} · {facing(plan.facing)} · {plan.bhk} BHK</p>
          <a
            href={whatsappLink(fill(labels.waMessage, { title, size: plan.plotSizeSqYards, id: plan.id }))}
            target="_blank"
            rel="noopener"
            className="btn btn-secondary mt-auto"
          >
            <ChatIcon />{labels.customise}<span className="sr-only">: {title}, {plan.plotSizeSqYards} {labels.sqyd}</span>
          </a>
        </article>
      ),
    };
  });

  return <FilterGrid filters={filters} items={items} labels={{ all: labels.all, none: labels.none, count: labels.count }} />;
}
