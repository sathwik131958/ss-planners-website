import { existsSync } from "node:fs";
import path from "node:path";
import { type Lang, t } from "@/lib/i18n";
import { ui } from "@/lib/site";
import { ImageIcon } from "./Icons";
import { ImageWithFallback } from "./ImageWithFallback";

/**
 * Shows /public{src} if the file is there, and a neutral placeholder if it is missing or fails.
 * Server component: the check happens at build time, so rebuild after adding images.
 */
export function SafeImage({ src, alt, lang, className = "aspect-[4/3]", sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", eager }: {
  src: string; alt: string; lang: Lang; className?: string; sizes?: string; eager?: boolean;
}) {
  const placeholder = (
    <span role="img" aria-label={alt} className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-surface-soft text-content-muted">
      <ImageIcon width={32} height={32} />
      <span className="text-sm font-medium">{t(ui.common.imageUnavailable, lang)}</span>
    </span>
  );
  const exists = src.startsWith("/api/project-images/") || existsSync(path.join(process.cwd(), "public", src));

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      {exists ? <ImageWithFallback key={src} src={src} alt={alt} sizes={sizes} eager={eager} fallback={placeholder} /> : placeholder}
    </div>
  );
}
