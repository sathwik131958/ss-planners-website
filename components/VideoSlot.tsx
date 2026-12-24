import { PlayIcon } from "./Icons";

/** `video` in projects.json: a YouTube link, a path such as /videos/home.mp4, or null. */
export function VideoSlot({ video, title, soonLabel }: { video: string | null; title: string; soonLabel: string }) {
  if (!video) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-lg bg-surface-soft text-content-muted">
        <PlayIcon width={40} height={40} />
        <p className="font-medium">{soonLabel}</p>
      </div>
    );
  }
  const youtube = video.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];
  return youtube ? (
    <iframe className="aspect-video w-full rounded-lg" src={`https://www.youtube-nocookie.com/embed/${youtube}`} title={title} loading="lazy" allowFullScreen />
  ) : (
    <video className="aspect-video w-full rounded-lg" src={video} controls preload="none" aria-label={title} />
  );
}
