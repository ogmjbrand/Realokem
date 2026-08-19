import { cx } from "@/lib/utils";

/**
 * A visibly unfilled slot.
 *
 * Used wherever the site would otherwise have to invent something only
 * Realokem can verify — contact details, commercial terms, licence numbers,
 * client quotes. It is deliberately legible rather than hidden: a visitor
 * should be able to tell that a value is pending, and the client should be
 * able to see at a glance what still needs supplying.
 */

type Tone = "light" | "dark";

const toneStyles: Record<Tone, string> = {
  light: "border-ink-900/25 text-ink-500 bg-ink-900/[0.025]",
  dark: "border-paper-50/25 text-ink-200 bg-paper-50/[0.03]",
};

export function Placeholder({
  label,
  tone = "light",
  className,
}: {
  label: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-xs border border-dashed px-2 py-1",
        "font-mono text-[0.6875rem] leading-none tracking-tight",
        toneStyles[tone],
        className,
      )}
      title={`${label} — to be supplied by Realokem`}
    >
      <span aria-hidden="true" className="text-current/75">
        &#8213;
      </span>
      {label}
      <span className="sr-only"> — to be supplied by Realokem</span>
    </span>
  );
}

/**
 * The large-figure variant, for pricing and plan tables where a dashed chip
 * would break the typographic scale.
 */
export function FigurePlaceholder({
  caption,
  tone = "light",
  className,
}: {
  caption: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cx("inline-flex flex-col gap-1", className)}>
      <span
        aria-hidden="true"
        className={cx(
          "font-display text-3xl leading-none",
          tone === "dark" ? "text-ink-350" : "text-ink-400",
        )}
      >
        &#8212;
      </span>
      <span
        className={cx(
          "font-mono text-[0.6875rem] uppercase tracking-[0.14em]",
          tone === "dark" ? "text-ink-350" : "text-ink-400",
        )}
      >
        {caption}
        <span className="sr-only"> — to be confirmed by Realokem</span>
      </span>
    </span>
  );
}

/** Section-level note explaining why placeholders are present. */
export function PlaceholderNote({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      className={cx(
        "flex items-start gap-2.5 text-[0.8125rem] leading-relaxed",
        tone === "dark" ? "text-ink-300" : "text-ink-500",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
          tone === "dark" ? "bg-brass-400" : "bg-brass-500",
        )}
      />
      <span>{children}</span>
    </p>
  );
}
