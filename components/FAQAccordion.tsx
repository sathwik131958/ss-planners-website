import { type Lang, type Localized, t } from "@/lib/i18n";

/** Native <details>, so it works without JavaScript and with the keyboard. */
export function FAQAccordion({ items, lang }: { items: { question: Localized; answer: Localized }[]; lang: Lang }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item) => (
        <details key={item.question.en} className="group card p-0">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold text-content [&::-webkit-details-marker]:hidden">
            {t(item.question, lang)}
            <span aria-hidden="true" className="text-2xl text-link group-open:rotate-45">+</span>
          </summary>
          <p className="px-4 pb-4">{t(item.answer, lang)}</p>
        </details>
      ))}
    </div>
  );
}
