import { describe, expect, it } from "vitest";
import { estimateRange, formatAmount } from "./estimate";

describe("estimateRange", () => {
  it("uses the brochure's ₹2,000–₹2,200 per sq ft range", () => {
    expect(estimateRange(1200)).toEqual({ low: 2400000, high: 2640000 });
  });
});

describe("formatAmount", () => {
  it("uses lakh and crore", () => {
    expect(formatAmount(2400000)).toBe("₹24.0 lakh");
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
