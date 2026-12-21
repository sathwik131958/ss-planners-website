export type Lead = Record<string, string>;

/**
 * DEMO: the lead is only logged to the browser console. Nothing is stored or sent.
 *
 * PHASE 1: replace the body with a real API call, e.g.
 *   await fetch("/api/leads", { method: "POST", body: JSON.stringify(lead) });
 * which stores the lead and notifies the owner by WhatsApp, SMS or email.
 */
export function submitLead(source: "estimator" | "contact", lead: Lead): void {
  console.log("[demo lead]", { source, ...lead, submittedAt: new Date().toISOString() });
}
