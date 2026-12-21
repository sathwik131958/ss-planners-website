import { describe, expect, it } from "vitest";
import { switchLangPath } from "./i18n";
import { mobile, normalizeMobile, required, validate } from "./validate";
import { buildMessage, whatsappLink } from "./whatsapp";

describe("normalizeMobile", () => {
  it("accepts common ways of writing an Indian mobile number", () => {
    for (const input of ["9948800378", "99488 00378", "+91 99488-00378", "919948800378", "09948800378"]) {
      expect(normalizeMobile(input)).toBe("9948800378");
    }
  });
  it("rejects anything else", () => {
    for (const input of ["", "12345", "5948800378", "99488003789", "abcdefghij"]) {
      expect(normalizeMobile(input)).toBeNull();
    }
  });
});

describe("validate", () => {
  it("returns an error key per failing field", () => {
    expect(validate({ name: required, phone: mobile }, { name: " ", phone: "123" })).toEqual({ name: "required", phone: "phone" });
    expect(validate({ name: required, phone: mobile }, { name: "A", phone: "9948800378" })).toEqual({});
  });
});

describe("whatsapp", () => {
  it("encodes the prefilled message and skips empty lines", () => {
    const message = buildMessage("Hi", [["Name", "Ravi"], ["Budget", ""], ["Plot", "150 & more"]]);
    expect(message).toBe("Hi\nName: Ravi\nPlot: 150 & more");
    expect(whatsappLink(message, "911234567890")).toBe(`https://wa.me/911234567890?text=${encodeURIComponent(message)}`);
  });
});

describe("switchLangPath", () => {
  it("keeps the visitor on the same page", () => {
    expect(switchLangPath("/en/projects/parkal-2bhk/", "te")).toBe("/te/projects/parkal-2bhk/");
    expect(switchLangPath("/te", "en")).toBe("/en");
  });
});
