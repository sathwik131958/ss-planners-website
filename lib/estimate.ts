import rates from "@/data/rates.json";
import type { Lang } from "./i18n";

export type Floors = keyof typeof rates.floorFactor;
export const floorOptions = Object.keys(rates.floorFactor) as Floors[];
export const floorsCount = (floors: Floors) => floorOptions.indexOf(floors) + 1;

export const MIN_AREA = 200;
export const MAX_AREA = 20000;

/** area is the total built-up area across all floors, in sq ft. */
export function estimateRange(area: number, ratePerSqft: number, floors: Floors, rangePercent = rates.rangePercent) {
  const base = area * ratePerSqft * rates.floorFactor[floors];
  return {
    base: Math.round(base),
    low: Math.round(base * (1 - rangePercent / 100)),
    high: Math.round(base * (1 + rangePercent / 100)),
  };
}

export function suggestedBuiltUp(plotSqYards: number, floors: Floors, coveragePercent = rates.plotHelper.coveragePercent) {
  return Math.round(plotSqYards * 9 * (coveragePercent / 100) * floorsCount(floors));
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
