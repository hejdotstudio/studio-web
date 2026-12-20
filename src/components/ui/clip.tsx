"use client";

import { useEffect, useRef } from "react";

/** A short, silent, looping video. */
export type ClipSource = {
  /** An MP4 (H.264) in /public, e.g. "/work/koutek-beth/clips/home-sm.mp4". */
  src: string;
  /** Its first frame as a JPG: shown until it plays, and instead of it with reduced motion. */
  poster: string;
};

/**
 * A clip of real work. Nothing loads until it comes near the screen; then it plays while
 * it's in view and pauses when it leaves. With reduced motion only the first frame shows.
 * Decorative: the text around it says what it shows.
 */
export function Clip({
  src,
  poster,
  className,
}: ClipSource & { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src;
          video.play().catch(() => {});
        } else video.pause();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden
      tabIndex={-1}
    />
  );
}
