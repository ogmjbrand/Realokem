import Link from "next/link";
import Image from "next/image";
import { cx } from "@/lib/utils";

/**
 * REALOKEM identity — the supplied artwork.
 *
 * The RK monogram is the real logo with its neutral black ground keyed to
 * alpha, so it sits on any dark field without a visible plate. The wordmark
 * beside it is set in type rather than image, so it stays crisp at every size
 * and the tagline can travel with it.
 */

export function RealokemMark({ className }: { className?: string }) {
  return (
    <Image
      src="/media/realokem-mark.png"
      alt=""
      aria-hidden="true"
      width={360}
      height={250}
      priority
      className={cx("w-auto object-contain", className)}
    />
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
      {showMark ? <RealokemMark className={cx("h-8", markClassName)} /> : null}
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
