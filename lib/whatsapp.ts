import site from "@/data/site.json";

/**
 * CONFIRM WITH CLIENT: the phone numbers in data/site.json come from the business card,
 * and the first one is assumed to be on WhatsApp.
 */
export function whatsappLink(message: string, number: string = site.whatsapp): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** A readable message from labelled form values; empty values are left out. */
export function buildMessage(intro: string, lines: [label: string, value: string | undefined][]): string {
  const body = lines.filter(([, value]) => value?.trim()).map(([label, value]) => `${label}: ${value!.trim()}`);
  return [intro, ...body].join("\n");
}
