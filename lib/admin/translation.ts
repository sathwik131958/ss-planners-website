import "server-only";
import { HttpError } from "./security";

type Language = "en" | "te";
type TranslationJob = { target: Language; text: string; apply: (value: string) => void };

function decodeEntities(value: string) {
  return value.replace(/&(#\d+|#x[\da-f]+|amp|lt|gt|quot|apos|#39);/gi, (entity, code: string) => {
    if (code.startsWith("#x")) return String.fromCodePoint(parseInt(code.slice(2), 16));
    if (code.startsWith("#")) return String.fromCodePoint(parseInt(code.slice(1), 10));
    return ({ amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" } as Record<string, string>)[code.toLowerCase()] ?? entity;
  });
}

async function translateBatch(texts: string[], source: Language, target: Language) {
  const key = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!key) throw new HttpError(503, "Automatic translation is not configured.");
  const response = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(key)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: texts, source, target, format: "text" }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    },
  ).catch(() => null);
  if (!response?.ok) throw new HttpError(503, "Automatic translation is unavailable. Please retry.");
  const body = await response.json();
  const translations = body?.data?.translations;
  if (!Array.isArray(translations) || translations.length !== texts.length)
    throw new HttpError(503, "Automatic translation returned an incomplete response.");
  return translations.map((item: { translatedText: string }) => decodeEntities(item.translatedText));
}

export async function completeProjectTranslations(input: unknown, previous?: unknown, allowUntranslatedDraft = false): Promise<unknown> {
  const document = structuredClone(input);
  if (allowUntranslatedDraft && !process.env.GOOGLE_TRANSLATE_API_KEY) return document;
  const jobs: TranslationJob[] = [];
  function visit(current: unknown, old: unknown, depth: number) {
    if (!current || typeof current !== "object" || depth > 8) return;
    if (Array.isArray(current)) {
      current.forEach((item, index) => visit(item, Array.isArray(old) ? old[index] : undefined, depth + 1));
      return;
    }
    const values = current as Record<string, unknown>;
    const before = old && typeof old === "object" ? old as Record<string, unknown> : {};
    if (typeof values.en === "string" && typeof values.te === "string") {
      const enChanged = values.en !== before.en;
      const teChanged = values.te !== before.te;
      const source: Language | null =
        values.en && (enChanged && !teChanged || !values.te) ? "en" :
        values.te && (teChanged && !enChanged || !values.en) ? "te" : null;
      if (source) {
        const target = source === "en" ? "te" : "en";
        jobs.push({ target, text: values[source] as string, apply: (value) => { values[target] = value; } });
      }
      return;
    }
    for (const [key, value] of Object.entries(values)) visit(value, before[key], depth + 1);
  }
  visit(document, previous, 0);
  if (jobs.length > 128 || jobs.reduce((total, job) => total + job.text.length, 0) > 40000)
    throw new HttpError(413, "Project text is too large to translate.");
  for (const target of ["en", "te"] as const) {
    const matching = jobs.filter((job) => job.target === target);
    for (let index = 0; index < matching.length; index += 128) {
      const batch = matching.slice(index, index + 128);
      const translated = await translateBatch(batch.map((job) => job.text), target === "en" ? "te" : "en", target);
      batch.forEach((job, offset) => job.apply(translated[offset]));
    }
  }
  return document;
}
