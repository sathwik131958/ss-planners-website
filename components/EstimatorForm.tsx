"use client";

import { useState } from "react";
import { estimateRange, type Floors, floorOptions, formatAmount, formatRate, MAX_AREA, MIN_AREA, suggestedBuiltUp } from "@/lib/estimate";
import { fill, type Lang } from "@/lib/i18n";
import { submitLead } from "@/lib/leads";
import { useClientValue } from "@/lib/useClientValue";
import { mobile, normalizeMobile, validate } from "@/lib/validate";
import { buildMessage, whatsappLink } from "@/lib/whatsapp";
import { errorProps, Field, Honeypot, SuccessPanel } from "./FormControls";

type Labels = Record<
  | "area" | "areaError" | "floors" | "package" | "helper" | "plot" | "suggestion" | "useArea" | "result" | "empty"
  | "detailTitle" | "detailIntro" | "submit" | "waIntro",
  string
>;
type FormLabels = Record<"phone" | "phoneError" | "required" | "consent" | "successTitle" | "successDemo" | "successLive" | "openWhatsapp" | "edit", string>;

export function EstimatorForm({ lang, packages, labels, form, disclaimer, perSqft, coverage, demoMode }: {
  lang: Lang;
  packages: { id: string; name: string; ratePerSqft: number; highlight: boolean }[];
  labels: Labels;
  form: FormLabels;
  disclaimer: string;
  perSqft: string;
  coverage: number;
  demoMode: boolean;
}) {
  // Links from other pages can preselect values: ?package=standard&area=1200
  const query = new URLSearchParams(useClientValue(() => window.location.search));
  const [areaInput, setArea] = useState<string | null>(null);
  const [packageInput, setPackage] = useState<string | null>(null);
  const [floors, setFloors] = useState<Floors>("G");
  const [plot, setPlot] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<string>();

  const area = areaInput ?? query.get("area") ?? "";
  const pkg =
    packages.find((p) => p.id === (packageInput ?? query.get("package"))) ?? packages.find((p) => p.highlight) ?? packages[0];
  const areaNumber = Number(area);
  const valid = areaNumber >= MIN_AREA && areaNumber <= MAX_AREA;
  const range = valid ? estimateRange(areaNumber, pkg.ratePerSqft, floors) : null;
  const rangeText = range ? `${formatAmount(range.low, lang)} – ${formatAmount(range.high, lang)}` : "";
  const areaError = area !== "" && !valid ? fill(labels.areaError, { min: MIN_AREA, max: MAX_AREA }) : undefined;
  const suggestion = Number(plot) > 0 ? suggestedBuiltUp(Number(plot), floors) : 0;

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (new FormData(event.currentTarget).get("website")) return;
    const errors = validate({ phone: mobile }, { phone });
    if (errors.phone) {
      setError(errors.phone === "required" ? form.required : form.phoneError);
      return;
    }
    setError(undefined);
    const number = normalizeMobile(phone)!;
    submitLead("estimator", { phone: number, area, floors, package: pkg.id, range: rangeText });
    setSent(
      buildMessage(labels.waIntro, [
        [labels.area, area],
        [labels.floors, floors],
        [labels.package, pkg.name],
        [labels.result, rangeText],
        [form.phone, number],
      ]),
    );
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="card space-y-5">
        <Field id="area" label={labels.area} error={areaError}>
          <input {...errorProps("area", areaError)} className="field" type="number" inputMode="numeric" min={MIN_AREA} max={MAX_AREA} value={area} onChange={(e) => setArea(e.target.value)} />
        </Field>

        <details className="rounded-lg bg-paper p-3">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-navy underline underline-offset-4">{labels.helper}</summary>
          <Field id="plot" label={labels.plot}>
            <input id="plot" className="field" type="number" inputMode="numeric" min={1} value={plot} onChange={(e) => setPlot(e.target.value)} />
          </Field>
          {suggestion > 0 && (
            <div className="mt-3">
              <p>{fill(labels.suggestion, { area: suggestion, coverage })}</p>
              <button type="button" className="btn btn-secondary mt-2" onClick={() => setArea(String(suggestion))}>{labels.useArea}</button>
            </div>
          )}
        </details>

        <fieldset>
          <legend className="font-semibold text-navy">{labels.floors}</legend>
          <div className="mt-1 grid grid-cols-3 gap-2">
            {floorOptions.map((option) => (
              <label key={option} className="choice">
                <input type="radio" name="floors" className="sr-only" checked={floors === option} onChange={() => setFloors(option)} />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-semibold text-navy">{labels.package}</legend>
          <div className="mt-1 grid gap-2 sm:grid-cols-3">
            {packages.map((p) => (
              <label key={p.id} className="choice">
                <input type="radio" name="package" className="sr-only" checked={pkg.id === p.id} onChange={() => setPackage(p.id)} />
                <span>{p.name}<span className="block text-sm font-normal">{formatRate(p.ratePerSqft)} {perSqft}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="space-y-5 lg:sticky lg:top-4">
        <div className="on-dark rounded-2xl bg-navy p-6 text-white" aria-live="polite">
          <h2 className="font-semibold">{labels.result}</h2>
          {range ? <p className="mt-2 text-3xl font-extrabold sm:text-4xl">{rangeText}</p> : <p className="mt-2 text-lg">{labels.empty}</p>}
          <p className="mt-3 text-sm text-white/85">{disclaimer}</p>
        </div>

        {range && (sent ? (
          <SuccessPanel
            title={form.successTitle}
            message={demoMode ? form.successDemo : form.successLive}
            whatsappHref={whatsappLink(sent)}
            whatsappLabel={form.openWhatsapp}
            editLabel={form.edit}
            onEdit={() => setSent(undefined)}
          />
        ) : (
          <form onSubmit={onSubmit} noValidate className="card relative space-y-3">
            <h2 className="text-xl font-bold text-navy">{labels.detailTitle}</h2>
            <p>{labels.detailIntro}</p>
            <Honeypot />
            <Field id="phone" label={form.phone} error={error}>
              <input {...errorProps("phone", error)} className="field" type="tel" inputMode="tel" autoComplete="tel" required value={phone} onChange={(e) => { setPhone(e.target.value); setError(undefined); }} />
            </Field>
            <button type="submit" className="btn btn-primary w-full">{labels.submit}</button>
            <p className="text-sm text-muted">{form.consent}</p>
          </form>
        ))}
      </div>
    </div>
  );
}
