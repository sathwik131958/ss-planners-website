export const languages = ["en", "te"] as const;
export type Lang = (typeof languages)[number];
export type Localized = { en: string; te: string };

export function isLang(value: string): value is Lang {
  return (languages as readonly string[]).includes(value);
}

/** Pick one language from a translatable field. */
export function t(field: Localized, lang: Lang): string {
  return field[lang] || field.en;
}

/** Pick one language for every field in a group, e.g. a whole block of labels. */
export function getLocalized<K extends string>(group: Record<K, Localized>, lang: Lang): Record<K, string> {
  return Object.fromEntries(
    Object.entries<Localized>(group).map(([key, value]) => [key, t(value, lang)]),
  ) as Record<K, string>;
}

/** Replace {name} placeholders. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}

export function href(lang: Lang, path = ""): string {
  return `/${lang}${path}`;
}

/** The same page in another language. */
export function switchLangPath(pathname: string, lang: Lang): string {
  const parts = pathname.split("/");
  if (parts[1] && isLang(parts[1])) parts[1] = lang;
  else return `/${lang}/`;
  return parts.join("/");
}
