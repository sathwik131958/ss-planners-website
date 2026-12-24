"use client";

import Image from "next/image";
import { useState } from "react";

export function ImageWithFallback({ src, alt, sizes, eager, fallback, fit = "cover" }: {
  src: string; alt: string; sizes: string; eager?: boolean; fallback: React.ReactNode; fit?: "cover" | "contain";
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;

  return (
    <Image
      // An image can fail before React is listening, so check again once mounted.
      ref={(img) => { if (img?.complete && img.naturalWidth === 0) setFailed(true); }}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={fit === "contain" ? "object-contain" : "object-cover"}
      onError={() => setFailed(true)}
    />
  );
}
