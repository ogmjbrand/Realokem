"use client";

import Link from "next/link";
import { Field, Input } from "@/components/ui/Field";
import { FormShell } from "./FormShell";

function validate(data: FormData): Record<string, string> {
  const errors: Record<string, string> = {};
  const email = String(data.get("email") ?? "").trim();
  const password = String(data.get("password") ?? "");

  if (!email) errors.email = "Enter the email address on your account.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Enter your password.";

  return errors;
}

export function LoginForm() {
  return (
    <FormShell
      title="Sign in"
      description="Access your portfolio, funding and account activity."
      submitLabel="Sign in"
      validate={validate}
      footer={
        <>
          No account yet?{" "}
          <Link
            href="/get-started"
            className="text-emerald-700 underline underline-offset-4"
          >
            Create one
          </Link>
        </>
      }
    >
      {(_status, errors) => (
        <>
          <Field id="email" label="Email address" required error={errors.email}>
            <Input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </Field>

          <Field id="password" label="Password" required error={errors.password}>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
          </Field>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 text-[0.8125rem] text-ink-500">
              <input
                type="checkbox"
                name="remember"
                className="h-4.5 w-4.5 rounded-xs border border-ink-900/30 accent-[color:var(--color-emerald-600)]"
              />
              Keep me signed in
            </label>
            <Link
              href="/contact"
              className="text-[0.8125rem] text-emerald-700 underline underline-offset-4"
            >
              Forgotten your password?
            </Link>
          </div>
        </>
      )}
    </FormShell>
  );
}
