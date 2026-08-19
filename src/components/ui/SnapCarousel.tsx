"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/utils";

/**
 * Horizontal snap carousel for small screens.
 *
 * Scrolling is native — CSS scroll-snap, one card per swipe — so momentum,
 * accessibility and keyboard scrolling all behave the way the platform
 * intends. The dots below are a position readout AND a control: they are real
 * buttons, so the carousel is operable without a touchscreen.
 *
 * The parent decides where this applies; above the carousel breakpoint the
 * same children are usually laid out as a grid instead.
 */
export function SnapCarousel({
  children,
  label,
  className,
  trackClassName,
}: {
  children: ReactNode[];
  label: string;
  className?: string;
  trackClassName?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const readIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    if (!items.length) return;
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    items.forEach((el, i) => {
      const c = el.offsetLeft + el.offsetWidth / 2;
      const d = Math.abs(c - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setIndex(best);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(readIndex);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    readIndex();
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [readIndex]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const el = track.children[i] as HTMLElement | undefined;
    if (!el) return;
    track.scrollTo({
      left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <div className={className}>
      <ul
        ref={trackRef}
        aria-label={label}
        className={cx(
          "scroll-x-contained no-scrollbar flex snap-x snap-mandatory gap-4 pb-1",
          trackClassName,
        )}
      >
        {children.map((child, i) => (
          <li
            key={i}
            className="w-[86%] shrink-0 snap-center sm:w-[62%]"
            aria-current={i === index ? "true" : undefined}
          >
            {child}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-center gap-2.5">
        {children.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to item ${i + 1} of ${children.length}`}
            aria-current={i === index ? "true" : undefined}
            className="group inline-flex h-11 w-6 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={cx(
                "block h-1.5 rounded-full transition-all duration-300",
                i === index
                  ? "w-6 bg-emerald-600"
                  : "w-1.5 bg-ink-900/25 group-hover:bg-ink-900/45",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
