import Link from "next/link";
import { cx } from "@/lib/utils";

/**
 * REALOKEM identity.
 *
 * The mark is a chamfered aperture — a seal form, cut open at the top right —
 * with an ascending stroke passing through it. Security and growth in one
 * geometric figure, legible down to 20px. The wordmark is set in the UI
 * typeface at wide tracking so it reads as institutional rather than
 * decorative; the gold keyline is the only ornament.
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
        stroke={accent ? "var(--color-gold-400)" : "currentColor"}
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
      {showMark ? <RealokemMark className={cx("h-7 w-7", markClassName)} /> : null}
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
