import Image from "next/image";
import { type Lang } from "@/lib/i18n";

export function Hero({ lang }: { lang: Lang }) {
  return (
    <section aria-label={lang === "te" ? "ఎస్ ఎస్ ప్లానర్స్ అండ్ బిల్డర్స్" : "SS Planners & Builders"} className="w-full overflow-hidden bg-surface-soft">
      <Image src="/images/hero-powerpoint.png" alt="SS Planners & Builders brochure" width={2400} height={1643} sizes="100vw" priority className="block h-auto w-full" />
    </section>
  );
}
