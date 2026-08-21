import Link from "next/link";
import { cx } from "@/lib/utils";

/**
 * REALOKEM identity.
 *
 * The mark is a chamfered aperture — a seal form, cut open at the top right —
 * with an ascending stroke passing through it. Security and growth in one
 * geometric figure, legible down to 20px. The wordmark is set in the UI
 * typeface at wide tracking so it reads as institutional rather than
 * decorative; the amber keyline is the only ornament.
 */

export function RealokemMark({
  className,
  accent = true,
}: {
  className?: string;
  accent?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cx("shrink-0", className)}
    >
      {/* Seal: square with the top-right corner cut away. */}
      <path
        d="M2.75 2.75h17.1L29.25 12.15v17.1H2.75V2.75Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="miter"
        opacity="0.55"
      />
      {/* The cut edge, drawn heavier — the aperture. */}
      <path
        d="M19.85 2.75 29.25 12.15"
        stroke={accent ? "var(--color-amber-400)" : "currentColor"}
        strokeWidth="1.6"
      />
      {/* Ascending stroke. */}
      <path
        d="M8 22.5l5.6-5.9 4 4.05L24.4 12"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="24.4" cy="12" r="1.85" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({
  className,
  markClassName,
  showMark = true,
}: {
  className?: string;
  markClassName?: string;
  showMark?: boolean;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      {showMark ? <RealokemMark className={cx("h-7 w-7", markClassName)} /> : null}
      <span className="text-[0.9375rem] font-semibold uppercase leading-none tracking-[0.2em]">
        Realokem
      </span>
    </span>
  );
}

export function LogoLink({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Realokem — home"
      className={cx("inline-flex items-center rounded-xs", className)}
    >
      <Wordmark markClassName={markClassName} />
    </Link>
  );
}
