"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

let activeAudio: HTMLAudioElement | null = null;

export function ListenControl({ src, lang }: { src: string; lang: Lang }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    const stopped = () => {
      setPlaying(false);
      if (activeAudio === element) activeAudio = null;
    };
    element.addEventListener("pause", stopped);
    element.addEventListener("ended", stopped);
    element.addEventListener("error", stopped);
    return () => {
      element.pause();
      if (activeAudio === element) activeAudio = null;
      element.removeEventListener("pause", stopped);
      element.removeEventListener("ended", stopped);
      element.removeEventListener("error", stopped);
    };
  }, []);

  async function toggle() {
    const element = audio.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      element.currentTime = 0;
      return;
    }
    if (activeAudio && activeAudio !== element) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }
    activeAudio = element;
    try {
      await element.play();
      setPlaying(true);
    } catch {
      if (activeAudio === element) activeAudio = null;
      setPlaying(false);
    }
  }

  return (
    <span className="inline-flex items-center">
      <audio ref={audio} src={src} preload="none" />
      <button type="button" onClick={toggle} className="btn btn-secondary min-h-10 px-3 py-1 text-sm" aria-label={lang === "te" ? (playing ? "ఆడియో ఆపండి" : "ఆడియో వినండి") : (playing ? "Stop audio" : "Listen to audio")}>
        {lang === "te" ? (playing ? "ఆపండి" : "వినండి") : (playing ? "Stop" : "Listen")}
      </button>
    </span>
  );
}
