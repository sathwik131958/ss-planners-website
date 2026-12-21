/** Planned and actual duration drawn to the same scale. */
export function Timeline({ rows }: { rows: { label: string; months: number; text: string; late?: boolean }[] }) {
  const longest = Math.max(...rows.map((r) => r.months));
  return (
    <dl className="space-y-3">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="flex justify-between gap-3">
            <dt className="font-semibold">{row.label}</dt>
            <dd>{row.text}</dd>
          </div>
          <div aria-hidden="true" className="mt-1 h-3 rounded-full bg-line">
            <div className={`h-full rounded-full ${row.late ? "bg-orange" : "bg-teal"}`} style={{ width: `${(row.months / longest) * 100}%` }} />
          </div>
        </div>
      ))}
    </dl>
  );
}
