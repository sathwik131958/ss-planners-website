/** A very small form schema: each rule returns an error key, or null when the value is fine. */
export type Rule = (value: string) => ErrorKey | null;
export type ErrorKey = "required" | "phone";

/** Returns the 10-digit number, or null if it is not an Indian mobile number. */
export function normalizeMobile(input: string): string | null {
  let digits = input.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export const required: Rule = (value) => (value.trim() ? null : "required");
export const mobile: Rule = (value) => required(value) ?? (normalizeMobile(value) ? null : "phone");

export function validate<K extends string>(schema: Record<K, Rule>, values: Record<string, string>) {
  const errors: Partial<Record<K, ErrorKey>> = {};
  for (const key of Object.keys(schema) as K[]) {
    const error = schema[key](values[key] ?? "");
    if (error) errors[key] = error;
  }
  return errors;
}
