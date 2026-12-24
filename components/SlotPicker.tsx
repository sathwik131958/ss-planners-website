"use client";

import type { Lang } from "@/lib/i18n";
import { useClientValue } from "@/lib/useClientValue";

const DAYS = 14;
const times = ["morning", "afternoon", "evening"] as const;
export type Slot = { day: string; time: string };

export function formatDay(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "te" ? "te-IN" : "en-IN", { weekday: "short", day: "numeric", month: "short" }).format(
    new Date(`${iso}T00:00`),
  );
}

/** The 14 days after today, in the visitor's own time zone. */
function nextDays(today: string) {
  return Array.from({ length: DAYS }, (_, i) => {
    const date = new Date(`${today}T00:00`);
    date.setDate(date.getDate() + i + 1);
    return date.toLocaleDateString("en-CA");
  });
}

export function SlotPicker({ lang, labels, value, onChange }: {
  lang: Lang;
  labels: Record<"title" | "day" | "time" | "note" | "clear" | (typeof times)[number], string>;
  value: Slot;
  onChange: (slot: Slot) => void;
}) {
  const today = useClientValue(() => new Date().toLocaleDateString("en-CA"));

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="font-semibold text-content">{labels.day}</legend>
        <div className="mt-1 grid min-h-24 grid-cols-2 gap-2 min-[375px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-7">
          {today && nextDays(today).map((day) => (
            <label key={day} className="choice text-sm">
              <input type="radio" name="day" className="sr-only" checked={value.day === day} onChange={() => onChange({ ...value, day })} />
              {formatDay(day, lang)}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-semibold text-content">{labels.time}</legend>
        <div className="mt-1 grid grid-cols-3 gap-2">
          {times.map((time) => (
            <label key={time} className="choice text-sm">
              <input type="radio" name="time" className="sr-only" checked={value.time === time} onChange={() => onChange({ ...value, time })} />
              {labels[time]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted">{labels.note}</p>
        {(value.day || value.time) && (
          <button type="button" className="min-h-11 font-semibold text-link underline" onClick={() => onChange({ day: "", time: "" })}>{labels.clear}</button>
        )}
      </div>
    </div>
  );
}
