/** Planned and actual duration drawn to the same scale. */
export function Timeline({ rows }: { rows: { label: string; months: number; text: string; late?: boolean }[] }) {
  const longest = Math.max(1, ...rows.map((r) => r.months));
  return (
    <dl className="space-y-3">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-wrap justify-between gap-x-3">
          <dt className="font-semibold">{row.label}</dt>
          <dd>{row.text}</dd>
          <dd aria-hidden="true" className="mt-1 h-3 w-full rounded-full bg-surface-soft">
            <div className={`h-full rounded-full ${row.late ? "bg-orange" : "bg-teal"}`} style={{ width: `${(row.months / longest) * 100}%` }} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
