"use client";

import { useEffect, useRef } from "react";
import { type Lang } from "@/lib/i18n";

type Choice = "system" | "light" | "dark";

export function ThemeToggle({ lang }: { lang: Lang }) {
  const select = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ss-theme");
      if ((saved === "light" || saved === "dark") && select.current) select.current.value = saved;
    } catch { /* Storage can be disabled. The device setting still works. */ }
  }, []);

  function choose(next: Choice) {
    if (next === "system") {
      document.documentElement.removeAttribute("data-theme");
      try { localStorage.removeItem("ss-theme"); } catch { /* Keep this visit's choice. */ }
    } else {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("ss-theme", next); } catch { /* Keep this visit's choice. */ }
    }
  }

  const labels = lang === "te"
    ? { label: "రంగుల థీమ్", system: "పరికరం", light: "లైట్", dark: "డార్క్" }
    : { label: "Color theme", system: "Device", light: "Light", dark: "Dark" };

  return (
    <label className="flex items-center gap-1 text-sm font-medium text-content">
      <span className="sr-only">{labels.label}</span>
      <select ref={select} aria-label={labels.label} defaultValue="system" onChange={(event) => choose(event.target.value as Choice)} className="min-h-11 w-25 rounded-lg border border-stroke bg-surface px-1.5 text-content sm:w-auto">
        <option value="system">{labels.system}</option>
        <option value="light">{labels.light}</option>
        <option value="dark">{labels.dark}</option>
      </select>
    </label>
  );
}
