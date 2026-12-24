import { existsSync } from "node:fs";
import path from "node:path";
import type { Lang } from "@/lib/i18n";
import { ListenControl } from "./ListenControl";

type Clip = "home" | "estimator" | "contact";

/** Render only when an approved local recording exists for this page and language. */
export function AudioPrompt({ clip, lang, className }: { clip: Clip; lang: Lang; className?: string }) {
  const filename = ["mp3", "wav"]
    .map((extension) => `${clip}.${lang}.${extension}`)
    .find((name) => existsSync(path.join(process.cwd(), "public", "audio", name)));
  if (!filename) return null;
  return <div className={className}><ListenControl src={`/audio/${filename}`} lang={lang} /></div>;
}
