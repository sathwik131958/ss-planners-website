"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { useClientValue } from "@/lib/useClientValue";
import { type ErrorKey, mobile, normalizeMobile, required, validate } from "@/lib/validate";
import { buildMessage, whatsappLink } from "@/lib/whatsapp";
import { errorProps, Field, Honeypot, SuccessPanel } from "./FormControls";
import { formatDay, type Slot, SlotPicker } from "./SlotPicker";

const schema = { name: required, phone: mobile, location: required };
type Key = keyof typeof schema;

const budgetKeys = ["budget1", "budget2", "budget3", "budget4"] as const;
const timeKeys = ["time1", "time2", "time3", "time4"] as const;

type FormLabels = Record<
  | "name" | "phone" | "location" | "plotSize" | "budget" | "ownPlot" | "yes" | "no" | "timeline" | "choose" | "optional" | "regarding"
  | "required" | "phoneError" | "consent" | "submit" | "successTitle" | "successLive" | "openWhatsapp" | "edit" | "waIntro"
  | (typeof budgetKeys)[number] | (typeof timeKeys)[number],
  string
>;
type SlotLabels = React.ComponentProps<typeof SlotPicker>["labels"] & { visit: string };

export function LeadForm({ lang, labels, slot: slotLabels, subjects }: {
  lang: Lang;
  labels: FormLabels;
  slot: SlotLabels;
  /** Titles for links such as ?project=slug, ?service=id or ?plan=id. */
  subjects: Record<string, string>;
}) {
  const query = new URLSearchParams(useClientValue(() => window.location.search));
  const subject = ["project", "service", "plan"].map((k) => subjects[`${k}:${query.get(k)}`]).find(Boolean);

  const [values, setValues] = useState<Record<string, string>>({});
  const [slot, setSlot] = useState<Slot>({ day: "", time: "" });
  const [errors, setErrors] = useState<Partial<Record<Key, ErrorKey>>>({});
  const [sent, setSent] = useState<string>();

  const bind = (name: string) => ({
    name,
    value: values[name] ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
    },
  });
  const message = (key: Key) => (errors[key] ? (errors[key] === "phone" ? labels.phoneError : labels.required) : undefined);
  const optional = (label: string) => `${label} (${labels.optional})`;

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (new FormData(form).get("website")) return;
    const found = validate(schema, values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    const phone = normalizeMobile(values.phone)!;
    const visit = [slot.day && formatDay(slot.day, lang), slot.time && slotLabels[slot.time as "morning"]].filter(Boolean).join(", ");
    setSent(
      buildMessage(labels.waIntro, [
        [labels.regarding, subject],
        [labels.name, values.name],
        [labels.phone, phone],
        [labels.location, values.location],
        [labels.plotSize, values.plotSize],
        [labels.budget, values.budget],
        [labels.ownPlot, values.ownPlot],
        [labels.timeline, values.timeline],
        [slotLabels.visit, visit],
      ]),
    );
  }

  if (sent) {
    return (
      <SuccessPanel
        title={lang === "te" ? "సందేశం సిద్ధంగా ఉంది" : "Message ready"}
        message={lang === "te" ? "WhatsAppలో సిద్ధమైన సందేశం తెరుచుకుంటుంది. మాకు పంపడానికి అక్కడ Send నొక్కండి." : "WhatsApp opens with a prepared message. Tap Send there to share it with us."}
        whatsappHref={whatsappLink(sent)}
        whatsappLabel={labels.openWhatsapp}
        editLabel={labels.edit}
        onEdit={() => setSent(undefined)}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative space-y-6">
      {subject && <p className="rounded-lg bg-teal-tint p-3 font-semibold text-navy">{labels.regarding}: {subject}</p>}
      <Honeypot />
      <p className="font-semibold text-content">{lang === "te" ? "అవసరమైన వివరాలు: పేరు, మొబైల్ నంబర్, స్థలం ఉన్న ఊరు" : "Required details: name, mobile number, plot location"}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label={labels.name} error={message("name")}>
          <input {...errorProps("name", message("name"))} {...bind("name")} className="field" autoComplete="name" required />
        </Field>
        <Field id="phone" label={labels.phone} error={message("phone")}>
          <input {...errorProps("phone", message("phone"))} {...bind("phone")} className="field" type="tel" inputMode="tel" autoComplete="tel" required />
        </Field>
        <Field id="location" label={labels.location} error={message("location")}>
          <input {...errorProps("location", message("location"))} {...bind("location")} className="field" required />
        </Field>
      </div>
      <details className="rounded-xl border border-stroke bg-surface-soft p-4">
        <summary className="cursor-pointer font-bold text-content">{lang === "te" ? "మరిన్ని వివరాలు (ఐచ్ఛికం)" : "More details (optional)"}</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field id="plotSize" label={optional(labels.plotSize)}>
          <input id="plotSize" {...bind("plotSize")} className="field" type="number" inputMode="numeric" min={1} />
        </Field>
        <Field id="budget" label={optional(labels.budget)}>
          <select id="budget" {...bind("budget")} className="field">
            <option value="">{labels.choose}</option>
            {budgetKeys.map((k) => <option key={k}>{labels[k]}</option>)}
          </select>
        </Field>
        <Field id="timeline" label={optional(labels.timeline)}>
          <select id="timeline" {...bind("timeline")} className="field">
            <option value="">{labels.choose}</option>
            {timeKeys.map((k) => <option key={k}>{labels[k]}</option>)}
          </select>
        </Field>
        <fieldset>
          <legend className="font-semibold text-content">{optional(labels.ownPlot)}</legend>
          <div className="mt-1 grid grid-cols-2 gap-2">
            {[labels.yes, labels.no].map((answer) => (
              <label key={answer} className="choice">
                <input type="radio" className="sr-only" {...bind("ownPlot")} value={answer} checked={values.ownPlot === answer} />
                {answer}
              </label>
            ))}
          </div>
        </fieldset>
        </div>
        <section aria-labelledby="slot-title" className="mt-5 border-t border-stroke pt-4">
          <h2 id="slot-title" className="mb-2 text-lg font-bold text-content">{lang === "te" ? "సైట్ సందర్శన కోసం సమయం కోరండి (ఐచ్ఛికం)" : "Request a site visit time (optional)"}</h2>
          <SlotPicker lang={lang} labels={slotLabels} value={slot} onChange={setSlot} />
        </section>
      </details>

      <div>
        <button type="submit" className="btn btn-primary w-full sm:w-auto sm:min-w-56">{lang === "te" ? "WhatsApp సందేశం సిద్ధం చేయండి" : "Prepare WhatsApp enquiry"}</button>
        <p className="mt-2 text-sm text-content-muted">{lang === "te" ? "WhatsAppలో సందేశం తెరుచుకున్న తర్వాత, పంపడానికి Send నొక్కండి." : "Your enquiry opens as a prepared WhatsApp message. Tap Send there to share it."}</p>
      </div>
    </form>
  );
}
