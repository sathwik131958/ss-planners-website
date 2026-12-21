import site from "@/data/site.json";
import ui from "@/data/ui.json";

export { site, ui };

/** CONFIRM WITH CLIENT: the first number is used for the Call button. */
export const primaryPhone = site.phones[0];
export const telLink = (phone: string) => `tel:+91${phone}`;
export const formatPhone = (phone: string) => `${phone.slice(0, 5)} ${phone.slice(5)}`;

export const navItems = [
  ["home", ""],
  ["packages", "/packages"],
  ["estimator", "/estimator"],
  ["services", "/services"],
  ["projects", "/projects"],
  ["process", "/process"],
  ["dailyUpdate", "/daily-update"],
  ["team", "/team"],
  ["plans", "/plans"],
  ["faq", "/faq"],
  ["contact", "/contact"],
] as const;
