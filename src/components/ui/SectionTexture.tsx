import Image from "next/image";
import { cx } from "@/lib/utils";

/**
 * A photographic texture behind a dark section.
 *
 * Held at very low opacity behind the section's own scrim, so it reads as
 * grain and depth rather than as a picture — which is the only way a stock
 * image belongs under body copy without competing with it. Purely
 * decorative: empty alt, aria-hidden, never load-bearing for meaning.
 *
 * Sections that use this must already establish a stacking context
 * (`relative isolate`) and place their content above it.
 */
export function SectionTexture({
  src,
  className,
  opacity = "opacity-[0.07]",
  position = "object-center",
}: {
  src: string;
  className?: string;
  opacity?: string;
  position?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className={cx("object-cover", position, opacity)}
      />
    </div>
  );
}
