import { cx } from "@/lib/utils";

/**
 * The four-band rule.
 *
 * The Realokem mark is a numeral cut into four horizontal bands — charcoal,
 * teal, orange, gold. This is that banding reduced to a rule, and it is the
 * site's signature device: it sits under every section eyebrow and along the
 * seams between fields, so the page keeps referring back to the logo without
 * ever repeating it.
 *
 * Purely decorative, so it is hidden from assistive technology.
 */

/* The mark's four colours, in the order they band across the monogram. */
const BANDS = [
  "bg-ink-800",
  "bg-teal-600",
  "bg-orange-500",
  "bg-gold-400",
] as const;

const BANDS_ON_DARK = [
  "bg-paper-50/20",
  "bg-teal-400",
  "bg-orange-500",
  "bg-gold-400",
] as const;

export function BrandRule({
  tone = "light",
  className,
  height = "h-[3px]",
}: {
  tone?: "light" | "dark";
  className?: string;
  height?: string;
}) {
  const bands = tone === "dark" ? BANDS_ON_DARK : BANDS;
  return (
    <span
      aria-hidden="true"
      className={cx("inline-flex overflow-hidden rounded-full", height, className)}
    >
      {bands.map((b, i) => (
        <span
          key={i}
          className={cx(
            "h-full",
            b,
            /* Uneven widths, like the bands in the mark. */
            ["w-[22%]", "w-[30%]", "w-[26%]", "w-[22%]"][i],
          )}
        />
      ))}
    </span>
  );
}

/** Full-bleed seam used between fields. */
export function BrandSeam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx("flex h-[3px] w-full overflow-hidden", className)}
    >
      <span className="h-full w-[38%] bg-ink-800" />
      <span className="h-full w-[24%] bg-teal-600" />
      <span className="h-full w-[22%] bg-orange-500" />
      <span className="h-full w-[16%] bg-gold-400" />
    </div>
  );
}
