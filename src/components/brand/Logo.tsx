import Link from "next/link";
import { useId } from "react";
import { cx } from "@/lib/utils";

/**
 * REALOKEM identity.
 *
 * A stand-in built to the logo's visual language, not the logo file: an RK
 * monogram banded near-black → teal → orange → gold with a gold keyline, sat
 * under the orbit arc. Replace with the supplied artwork when it is
 * available — see PLACEHOLDERS.md.
 */

export function RealokemMark({
  className,
  accent = true,
}: {
  className?: string;
  accent?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 40 30"
      fill="none"
      aria-hidden="true"
      className={cx("shrink-0", className)}
    >
      <defs>
        {/* The mark's banding: near-black into teal, orange, gold, with hard
            stops so the colours read as layers rather than a blend. */}
        <linearGradient id={`rk-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-ink-900)" />
          <stop offset="34%" stopColor="var(--color-ink-900)" />
          <stop offset="34%" stopColor="var(--color-teal-600)" />
          <stop offset="58%" stopColor="var(--color-teal-600)" />
          <stop offset="58%" stopColor="var(--color-orange-500)" />
          <stop offset="78%" stopColor="var(--color-orange-500)" />
          <stop offset="78%" stopColor="var(--color-gold-400)" />
          <stop offset="100%" stopColor="var(--color-gold-400)" />
        </linearGradient>
        <linearGradient id={`rk-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-gold-500)" />
          <stop offset="50%" stopColor="var(--color-gold-200)" />
          <stop offset="100%" stopColor="var(--color-gold-500)" />
        </linearGradient>
      </defs>

      {/* The orbit arc from the logo, kept light so it frames the monogram
          instead of crowding it at small sizes. */}
      {accent ? (
        <path
          d="M3 11A18 11 0 0 1 37 11"
          stroke={`url(#rk-ring-${uid})`}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
      ) : null}

      <text
        x="20"
        y="29"
        textAnchor="middle"
        fontFamily="var(--font-inter), system-ui, sans-serif"
        fontSize="26"
        fontWeight="800"
        letterSpacing="-1.2"
        fill={`url(#rk-${uid})`}
        stroke="var(--color-gold-500)"
        strokeWidth="0.7"
        paintOrder="stroke"
      >
        RK
      </text>
    </svg>
  );
}

export function Wordmark({
  className,
  markClassName,
  showMark = true,
  gold = false,
  tagline = false,
}: {
  className?: string;
  markClassName?: string;
  showMark?: boolean;
  /** Render the wordmark in the mark's metallic gold. Dark grounds only. */
  gold?: boolean;
  /** Show the "Invest · Grow · Secure" line from the logo lockup. */
  tagline?: boolean;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      {showMark ? <RealokemMark className={cx("h-8 w-10", markClassName)} /> : null}
      <span className="flex flex-col gap-1">
        <span
          className={cx(
            "text-[0.9375rem] font-semibold uppercase leading-none tracking-[0.2em]",
            /* The wordmark is metallic in the mark, so it is metallic here:
               a gold gradient clipped to the glyphs. `text-gold-400` is the
               fallback wherever background-clip is unsupported. */
            gold &&
              "bg-gradient-to-b from-gold-200 via-gold-400 to-gold-600 bg-clip-text text-gold-400 [-webkit-text-fill-color:transparent]",
          )}
        >
          Realokem
        </span>
        {tagline ? (
          <span className="text-[0.5rem] uppercase leading-none tracking-[0.34em] text-gold-500">
            Invest &middot; Grow &middot; Secure
          </span>
        ) : null}
      </span>
    </span>
  );
}

export function LogoLink({
  className,
  markClassName,
  gold = false,
  tagline = false,
}: {
  className?: string;
  markClassName?: string;
  gold?: boolean;
  tagline?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Realokem — home"
      className={cx("inline-flex items-center rounded-xs", className)}
    >
      <Wordmark markClassName={markClassName} gold={gold} tagline={tagline} />
    </Link>
  );
}
