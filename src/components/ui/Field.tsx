import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/utils";

const control =
  "w-full min-h-12 rounded-sm border bg-paper-50 px-3.5 py-3 text-[0.9375rem] text-ink-900 " +
  "placeholder:text-ink-400 transition-colors duration-200 " +
  "focus:border-emerald-600 focus:outline-none focus-visible:outline-none " +
  "aria-[invalid=true]:border-[color:var(--color-signal-down-ink)]";

export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-col", className)}>
      <label htmlFor={id} className="text-[0.8125rem] font-medium text-ink-700">
        {label}
        {required ? (
          <span className="ml-1 text-[color:var(--color-signal-down-ink)]" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-2 text-[0.75rem] font-normal text-ink-400">
            Optional
          </span>
        )}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.75rem] text-ink-400">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">{children}</div>
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 text-[0.75rem] text-[color:var(--color-signal-down-ink)]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Input({
  className,
  ...rest
}: ComponentPropsWithoutRef<"input">) {
  return <input className={cx(control, "border-ink-900/20", className)} {...rest} />;
}

export function Textarea({
  className,
  ...rest
}: ComponentPropsWithoutRef<"textarea">) {
  return (
    <textarea
      className={cx(control, "min-h-32 border-ink-900/20 leading-relaxed", className)}
      {...rest}
    />
  );
}

export function Select({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"select">) {
  return (
    <select className={cx(control, "border-ink-900/20 pr-10", className)} {...rest}>
      {children}
    </select>
  );
}
