"use client";

import Link from "next/link";
import { Field, Input, Select } from "@/components/ui/Field";
import { FormShell } from "./FormShell";

function validate(data: FormData): Record<string, string> {
  const errors: Record<string, string> = {};
  const first = String(data.get("firstName") ?? "").trim();
  const last = String(data.get("lastName") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const password = String(data.get("password") ?? "");
  const country = String(data.get("country") ?? "");

  if (!first) errors.firstName = "Enter your first name.";
  if (!last) errors.lastName = "Enter your last name.";
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Choose a password.";
  else if (password.length < 10)
    errors.password = "Use at least 10 characters for your password.";
  if (!country) errors.country = "Select your country of residence.";
  if (!data.get("terms"))
    errors.terms = "Confirm you have read the terms and risk disclosure.";

  return errors;
}

export function RegisterForm() {
  return (
    <FormShell
      title="Create your account"
      description="Registration takes a few minutes. Identity verification is completed before your account is activated."
      submitLabel="Create account"
      validate={validate}
      footer={
        <>
          Already registered?{" "}
          <Link href="/login" className="text-teal-700 underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      {(_status, errors) => (
        <>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="firstName" label="First name" required error={errors.firstName}>
              <Input
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={errors.firstName ? "firstName-error" : undefined}
              />
            </Field>
            <Field id="lastName" label="Last name" required error={errors.lastName}>
              <Input
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={errors.lastName ? "lastName-error" : undefined}
              />
            </Field>
          </div>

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

          <Field
            id="password"
            label="Password"
            required
            hint="At least 10 characters."
            error={errors.password}
          >
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "password-error" : "password-hint"
              }
            />
          </Field>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              id="country"
              label="Country of residence"
              required
              error={errors.country}
            >
              <Select
                id="country"
                name="country"
                defaultValue=""
                autoComplete="country-name"
                aria-invalid={Boolean(errors.country)}
                aria-describedby={errors.country ? "country-error" : undefined}
              >
                <option value="" disabled>
                  Select a country
                </option>
                <option>Australia</option>
                <option>Canada</option>
                <option>France</option>
                <option>Germany</option>
                <option>Hong Kong SAR</option>
                <option>Ireland</option>
                <option>Netherlands</option>
                <option>Singapore</option>
                <option>Switzerland</option>
                <option>United Arab Emirates</option>
                <option>United Kingdom</option>
                <option>United States</option>
                <option>Other</option>
              </Select>
            </Field>
            <Field id="phone" label="Phone number">
              <Input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
              />
            </Field>
          </div>

          <div>
            <label className="flex items-start gap-3 text-[0.8125rem] leading-relaxed text-ink-500">
              <input
                type="checkbox"
                name="terms"
                className="mt-0.5 h-4.5 w-4.5 shrink-0 rounded-xs border border-ink-900/30 accent-[color:var(--color-teal-600)]"
                aria-invalid={Boolean(errors.terms)}
              />
              <span>
                I have read the{" "}
                <Link
                  href="/legal/terms"
                  className="text-teal-700 underline underline-offset-4"
                >
                  terms &amp; conditions
                </Link>
                ,{" "}
                <Link
                  href="/legal/privacy"
                  className="text-teal-700 underline underline-offset-4"
                >
                  privacy policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/legal/risk-disclosure"
                  className="text-teal-700 underline underline-offset-4"
                >
                  risk disclosure
                </Link>
                , and I understand that investing can result in the loss of
                capital.
              </span>
            </label>
            {errors.terms ? (
              <p
                role="alert"
                className="mt-2 text-[0.75rem] text-[color:var(--color-signal-down-ink)]"
              >
                {errors.terms}
              </p>
            ) : null}
          </div>
        </>
      )}
    </FormShell>
  );
}
