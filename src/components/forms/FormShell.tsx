"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/utils";

export type FormStatus = "idle" | "invalid" | "submitted";

/**
 * Forms on this site are not yet wired to a backend, and they say so.
 *
 * Rather than fake a successful submission, each form validates on the
 * client, reports what it found, and then states plainly that the delivery
 * endpoint has still to be connected by Realokem. That keeps the empty,
 * error and confirmation states real and reviewable without misleading
 * anyone who fills the form in.
 */
export function FormShell({
  title,
  description,
  submitLabel,
  children,
  validate,
  footer,
}: {
  title: string;
  description?: string;
  submitLabel: string;
  children: (status: FormStatus, errors: Record<string, string>) => ReactNode;
  validate: (data: FormData) => Record<string, string>;
  footer?: ReactNode;
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = validate(data);
    setErrors(found);
    setStatus(Object.keys(found).length > 0 ? "invalid" : "submitted");
  }

  return (
    <div className="rounded-lg border border-ink-900/12 bg-paper-50 p-6 sm:p-8">
      <h2 className="font-display text-2xl text-ink-900 sm:text-3xl">{title}</h2>
      {description ? (
        <p className="mt-2.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-500">
          {description}
        </p>
      ) : null}

      <form onSubmit={onSubmit} noValidate className="mt-8">
        <div aria-live="polite">
          {status === "invalid" && Object.keys(errors).length > 0 ? (
            <Notice tone="error">
              <p className="font-medium">
                {Object.keys(errors).length === 1
                  ? "One field needs attention"
                  : `${Object.keys(errors).length} fields need attention`}
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                {Object.entries(errors).map(([key, message]) => (
                  <li key={key}>{message}</li>
                ))}
              </ul>
            </Notice>
          ) : null}

          {status === "submitted" ? (
            <Notice tone="pending">
              <p className="font-medium">Details captured on this device only</p>
              <p className="mt-1.5">
                Nothing has been sent. This form is not yet connected to
                Realokem&rsquo;s systems — the submission endpoint is configured
                before launch, and no data leaves your browser until it is.
              </p>
            </Notice>
          ) : null}
        </div>

        <div className="space-y-6">{children(status, errors)}</div>

        <div className="mt-8 flex flex-col gap-4 border-t border-ink-900/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            {submitLabel}
          </Button>
          {footer ? (
            <div className="text-[0.75rem] leading-relaxed text-ink-400">{footer}</div>
          ) : null}
        </div>
      </form>
    </div>
  );
}

export function Notice({
  tone,
  children,
}: {
  tone: "error" | "pending";
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "mb-7 rounded-sm border p-4 text-[0.8125rem] leading-relaxed",
        tone === "error"
          ? "border-[color:var(--color-signal-down-ink)]/35 bg-[color:var(--color-signal-down-ink)]/[0.06] text-ink-900"
          : "border-amber-500/35 bg-amber-500/[0.08] text-ink-900",
      )}
    >
      {children}
    </div>
  );
}
