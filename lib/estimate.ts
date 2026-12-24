import type { Lang } from "./i18n";

export const MIN_AREA = 200;
export const MAX_AREA = 20000;
export const PACKAGE_RATE_MIN = 2000;
export const PACKAGE_RATE_MAX = 2200;

/** area is the total built-up area across all floors, in sq ft. */
export function estimateRange(area: number) {
  return {
    low: Math.round(area * PACKAGE_RATE_MIN),
    high: Math.round(area * PACKAGE_RATE_MAX),
  };
}

const words = { en: { lakh: "lakh", crore: "crore" }, te: { lakh: "లక్షలు", crore: "కోట్లు" } };

/** Indian numbering: "₹24.0 lakh", "₹1.25 crore"; smaller sums are written in full. */
export function formatAmount(rupees: number, lang: Lang = "en"): string {
  if (rupees < 100_000) return `₹${rupees.toLocaleString("en-IN")}`;
  const lakh = (rupees / 100_000).toFixed(1);
  if (Number(lakh) < 100) return `₹${lakh} ${words[lang].lakh}`;
  return `₹${(rupees / 10_000_000).toFixed(2)} ${words[lang].crore}`;
}

export const formatRate = (rate: number) => `₹${rate.toLocaleString("en-IN")}`;
