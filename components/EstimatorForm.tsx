"use client";

import { useState } from "react";
import { estimateRange, formatAmount, formatRate, MAX_AREA, MIN_AREA, PACKAGE_RATE_MAX, PACKAGE_RATE_MIN } from "@/lib/estimate";
import type { Lang } from "@/lib/i18n";
import { buildMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";

export function EstimatorForm({ lang }: { lang: Lang }) {
  const [area, setArea] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const number = Number(area);
  const valid = area !== "" && Number.isFinite(number) && number >= MIN_AREA && number <= MAX_AREA;
  const range = valid ? estimateRange(number) : null;
  const result = range ? `${formatAmount(range.low, lang)} – ${formatAmount(range.high, lang)}` : "";
  const copy = lang === "te" ? {
    title: "నిర్మాణ ఖర్చు అంచనా",
    area: "మొత్తం నిర్మాణ విస్తీర్ణం (చదరపు అడుగులు)",
    hint: "అన్ని అంతస్తుల నిర్మాణ విస్తీర్ణం కలిపి నమోదు చేయండి.",
    rate: `బ్రోచర్ ధర: చదరపు అడుగుకు ${formatRate(PACKAGE_RATE_MIN)}–${formatRate(PACKAGE_RATE_MAX)}`,
    calculate: "అంచనా చూడండి",
    result: "అంచనా నిర్మాణ ఖర్చు",
    error: `విస్తీర్ణం ${MIN_AREA} నుండి ${MAX_AREA} చదరపు అడుగుల మధ్య నమోదు చేయండి.`,
    disclaimer: "ఇది సూచన కోసం మాత్రమే. స్థలం, ప్లాన్ పరిశీలించిన తర్వాత తుది ధర నిర్ధారిస్తాము.",
    share: "WhatsAppలో అంచనా పంచుకోండి",
  } : {
    title: "Construction cost estimate",
    area: "Total built-up area (sq ft)",
    hint: "Enter the combined built-up area across all floors.",
    rate: `Brochure rate: ${formatRate(PACKAGE_RATE_MIN)}–${formatRate(PACKAGE_RATE_MAX)} per sq ft`,
    calculate: "See estimate",
    result: "Estimated construction cost",
    error: `Enter an area between ${MIN_AREA} and ${MAX_AREA} sq ft.`,
    disclaimer: "Indicative only. The final quote follows a site and plan review.",
    share: "Share estimate on WhatsApp",
  };
  const message = buildMessage(copy.title, [[copy.area, area], [copy.result, result]]);

  return <section className="card mx-auto max-w-2xl space-y-5" aria-labelledby="estimate-title">
    <h2 id="estimate-title" className="text-2xl font-bold text-content">{copy.title}</h2>
    <p className="text-content-muted">{copy.hint}</p>
    <label className="block font-semibold text-content" htmlFor="estimate-area">{copy.area}</label>
    <input id="estimate-area" className="field" type="number" inputMode="numeric" min={MIN_AREA} max={MAX_AREA} value={area} aria-invalid={submitted && !valid} aria-describedby={submitted && !valid ? "estimate-error" : undefined} onChange={(event) => setArea(event.target.value)} />
    {submitted && !valid && <p id="estimate-error" role="alert" className="text-sm font-semibold text-link">{copy.error}</p>}
    <p className="text-sm text-content-muted">{copy.rate}</p>
    <button type="button" className="btn btn-primary" onClick={() => setSubmitted(true)}>{copy.calculate}</button>
    {submitted && range && <div className="space-y-4 border-t border-stroke pt-5" aria-live="polite">
      <div><h3 className="font-semibold text-content">{copy.result}</h3><p className="mt-2 text-3xl font-extrabold text-content sm:text-4xl">{result}</p></div>
      <p className="text-sm text-content-muted">{copy.disclaimer}</p>
      <a href={whatsappLink(message)} target="_blank" rel="noopener" className="btn btn-whatsapp inline-flex"><ChatIcon />{copy.share}</a>
    </div>}
  </section>;
}
