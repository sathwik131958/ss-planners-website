import { describe, expect, it } from "vitest";
import { estimateRange, floorsCount, formatAmount, suggestedBuiltUp } from "./estimate";

describe("estimateRange", () => {
  it("gives ±8% around area × rate for a ground floor house", () => {
    expect(estimateRange(1200, 2000, "G")).toEqual({ base: 2400000, low: 2208000, high: 2592000 });
  });
  it("applies the floor factor", () => {
    expect(estimateRange(2000, 2400, "G+1").base).toBe(4656000);
    expect(estimateRange(2700, 2000, "G+2").base).toBe(5130000);
  });
  it("accepts another range percentage", () => {
    expect(estimateRange(1000, 1800, "G", 10)).toEqual({ base: 1800000, low: 1620000, high: 1980000 });
  });
});

describe("suggestedBuiltUp", () => {
  it("is plot sq yards × 9 × coverage × number of floors", () => {
    expect(floorsCount("G+2")).toBe(3);
    expect(suggestedBuiltUp(150, "G")).toBe(878);
    expect(suggestedBuiltUp(150, "G+1")).toBe(1755);
    expect(suggestedBuiltUp(200, "G+2", 50)).toBe(2700);
  });
});

describe("formatAmount", () => {
  it("uses lakh and crore", () => {
    expect(formatAmount(2208000)).toBe("₹22.1 lakh");
    expect(formatAmount(12500000)).toBe("₹1.25 crore");
    expect(formatAmount(2400000, "te")).toBe("₹24.0 లక్షలు");
  });
  it("never shows 100.0 lakh", () => {
    expect(formatAmount(9996000)).toBe("₹1.00 crore");
  });
  it("writes small sums with Indian grouping", () => {
    expect(formatAmount(95000)).toBe("₹95,000");
  });
});
