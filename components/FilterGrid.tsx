"use client";

import { useState } from "react";
import { fill } from "@/lib/i18n";

export type Filter = { key: string; label: string; options: { value: string; label: string }[] };

/** Cards are rendered on the server and only shown or hidden here. */
export function FilterGrid({ filters, items, labels }: {
  filters: Filter[];
  items: { id: string; values: Record<string, string>; card: React.ReactNode }[];
  labels: { all: string; none: string; count: string };
}) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const shown = items.filter((item) => filters.every((f) => !selected[f.key] || item.values[f.key] === selected[f.key]));

  return (
    <>
      <div className="card grid gap-4 bg-surface-soft sm:grid-cols-2 lg:grid-cols-4">
        {filters.map((filter) => (
          <label key={filter.key} className="block font-semibold text-content">
            {filter.label}
            <select className="field min-h-14" value={selected[filter.key] ?? ""} onChange={(e) => setSelected((s) => ({ ...s, [filter.key]: e.target.value }))}>
              <option value="">{labels.all}</option>
              {filter.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p role="status" className="my-4 text-sm font-semibold text-content-muted">{fill(labels.count, { n: shown.length })}</p>
      {shown.length === 0 && <p className="card">{labels.none}</p>}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => <li key={item.id} className="flex">{item.card}</li>)}
      </ul>
    </>
  );
}
