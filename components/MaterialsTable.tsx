import { type Lang, type Localized, t } from "@/lib/i18n";

type Material = { item: Localized; brand: string; grade: string };

export function MaterialsTable({ materials, lang, caption, itemLabel, brandLabel }: {
  materials: Material[]; lang: Lang; caption: string; itemLabel: string; brandLabel: string;
}) {
  return (
    <table className="w-full table-fixed text-left text-sm">
      <caption className="pb-2 text-left text-base font-bold text-content">{caption}</caption>
      <thead>
        <tr className="border-b border-stroke text-content-muted">
          <th scope="col" className="py-2 pr-2 font-semibold">{itemLabel}</th>
          <th scope="col" className="py-2 font-semibold">{brandLabel}</th>
        </tr>
      </thead>
      <tbody>
        {materials.map((m) => (
          <tr key={m.item.en} className="border-b border-stroke align-top last:border-0">
            <th scope="row" className="w-2/5 break-words py-2 pr-2 font-medium">{t(m.item, lang)}</th>
            <td lang="en" className="break-words py-2">{m.brand}<span className="block text-content-muted">{m.grade}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
