import Link from "next/link";
import type packages from "@/data/packages.json";
import { formatRate } from "@/lib/estimate";
import { fill, getLocalized, href, type Lang, t } from "@/lib/i18n";
import { site, ui } from "@/lib/site";
import { CheckIcon, CrossIcon } from "./Icons";
import { MaterialsTable } from "./MaterialsTable";

export type Package = (typeof packages)[number];

export function PackageCard({ pkg, lang }: { pkg: Package; lang: Lang }) {
  const labels = getLocalized(ui.packages, lang);
  const name = t(pkg.name, lang);

  return (
    <article id={pkg.id} className={`card flex flex-col gap-5 ${pkg.highlight ? "order-first border-2 border-orange shadow-lg lg:order-none" : ""}`}>
      <div>
        <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-navy">{name}</h2>
          {pkg.highlight && <span className="chip bg-orange-dark text-white">{labels.popular}</span>}
        </div>
        <p className="mt-1">
          <span className="text-4xl font-extrabold text-navy">{formatRate(pkg.ratePerSqft)}</span>{" "}
          <span className="text-muted">{labels.perSqft}</span>
        </p>
      </div>
      <div>
        <h3 className="font-bold text-navy">{labels.included}</h3>
        <ul className="mt-2 space-y-1">
          {pkg.inclusions.map((line) => (
            <li key={line.en} className="flex gap-2"><CheckIcon className="mt-1 shrink-0 text-teal-dark" />{t(line, lang)}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg bg-orange-tint p-3">
        <h3 className="font-bold text-orange-dark">{labels.extra}</h3>
        <ul className="mt-2 space-y-1">
          {pkg.exclusions.map((line) => (
            <li key={line.en} className="flex gap-2"><CrossIcon className="mt-1 shrink-0 text-orange-dark" />{t(line, lang)}</li>
          ))}
        </ul>
      </div>
      <div>
        <MaterialsTable materials={pkg.materials} lang={lang} caption={labels.materials} itemLabel={labels.item} brandLabel={labels.brandGrade} />
        {site.demoMode && <p className="mt-2 text-sm text-muted">{labels.sampleBrands}</p>}
      </div>
      <Link href={`${href(lang, "/estimator")}?package=${pkg.id}`} className={`btn mt-auto ${pkg.highlight ? "btn-primary" : "btn-secondary"}`}>
        {fill(labels.estimateWith, { name })}
      </Link>
    </article>
  );
}
