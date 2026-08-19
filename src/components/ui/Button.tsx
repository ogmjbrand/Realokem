import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-sm font-medium " +
  "transition-[background-color,color,border-color,transform] duration-200 ease-out " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-55 " +
  "whitespace-nowrap select-none";

/* Touch targets never drop below 44px in height. */
const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm tracking-[-0.01em]",
  lg: "min-h-13 px-6 text-[0.9375rem] tracking-[-0.01em]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-emerald-600 text-paper-50 hover:bg-emerald-700 " +
    "shadow-[0_1px_0_0_rgba(255,255,255,0.12)_inset]",
  secondary:
    "border border-ink-900/20 text-ink-900 hover:border-ink-900/45 hover:bg-ink-900/[0.04]",
  onDark:
    "border border-paper-50/25 text-paper-50 hover:border-paper-50/55 hover:bg-paper-50/[0.07]",
  ghost: "text-ink-900 hover:text-emerald-700",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button className={cx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "className" | "children"
  >) {
  const external = href.startsWith("http");
  if (external) {
    return (
      <a
        href={href}
        rel="noopener noreferrer"
        target="_blank"
        className={cx(base, sizes[size], variants[variant], className)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className={cx(base, sizes[size], variants[variant], className)}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cx(
        "h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5",
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
