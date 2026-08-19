"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/utils";

/**
 * Decorative background video.
 *
 * The video carries no information, so it never blocks the page: the poster
 * is what renders first, the file is fetched at low priority, and the whole
 * thing is skipped outright for visitors who ask for reduced motion or who
 * are on a metered connection. Those visitors keep the poster still, which
 * is a graded frame of the same footage — so the hero looks composed either
 * way rather than obviously missing something.
 */

type NetworkInformation = { saveData?: boolean };

export function BackgroundVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: NetworkInformation })
      .connection;

    const decide = () => setPlay(!motionQuery.matches && !conn?.saveData);

    decide();
    motionQuery.addEventListener("change", decide);
    return () => motionQuery.removeEventListener("change", decide);
  }, []);

  /* Pause while the hero is off-screen — no point decoding frames nobody
     is looking at. */
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !play) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  if (!play) {
    return (
      // Plain <img>: decorative and already sized. next/image would add a lazy
      // placeholder that flashes behind the headline.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={cx("h-full w-full object-cover", className)}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className={cx("h-full w-full object-cover", className)}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      /* Some engines still surface a muted video to the a11y tree. */
      role="presentation"
    />
  );
}
