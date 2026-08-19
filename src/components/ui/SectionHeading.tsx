import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Tone = "light" | "dark";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      className={cx(
        "label-caps flex items-center gap-3",
        tone === "dark" ? "text-emerald-300" : "text-emerald-700",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "h-px w-6",
          tone === "dark" ? "bg-emerald-300/50" : "bg-emerald-700/40",
        )}
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  headline,
  body,
  tone = "light",
  align = "start",
  className,
  children,
}: {
  eyebrow?: string;
  headline: ReactNode;
  body?: ReactNode;
  tone?: Tone;
  align?: "start" | "center";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}
      <Reveal delay={1}>
        <h2
          className={cx(
            "mt-5 font-display text-display-3 sm:text-display-2",
            tone === "dark" ? "text-paper-50" : "text-ink-900",
          )}
        >
          {headline}
        </h2>
      </Reveal>
      {body ? (
        <Reveal delay={2}>
          <p
            className={cx(
              "mt-5 max-w-[58ch] text-lead",
              tone === "dark" ? "text-ink-300" : "text-ink-500",
            )}
          >
            {body}
          </p>
        </Reveal>
      ) : null}
      {children}
    </div>
  );
}
