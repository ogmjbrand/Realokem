"use client";

import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { FormShell } from "./FormShell";

function validate(data: FormData): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const topic = String(data.get("topic") ?? "");
  const message = String(data.get("message") ?? "").trim();

  if (!name) errors.name = "Enter your name.";
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email address.";
  if (!topic) errors.topic = "Choose what your message is about.";
  if (!message) errors.message = "Tell us how we can help.";
  else if (message.length < 20)
    errors.message = "Add a little more detail — at least 20 characters.";

  return errors;
}

export function ContactForm() {
  return (
    <FormShell
      title="Send a message"
      description="Account, funding and platform questions are answered by the support team."
      submitLabel="Send message"
      validate={validate}
    >
      {(_status, errors) => (
        <>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="name" label="Name" required error={errors.name}>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
            </Field>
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
          </div>

          <Field id="topic" label="What is this about?" required error={errors.topic}>
            <Select
              id="topic"
              name="topic"
              defaultValue=""
              aria-invalid={Boolean(errors.topic)}
              aria-describedby={errors.topic ? "topic-error" : undefined}
            >
              <option value="" disabled>
                Select a topic
              </option>
              <option>Opening an account</option>
              <option>Funding and withdrawals</option>
              <option>Investment plans</option>
              <option>Account security</option>
              <option>Something else</option>
            </Select>
          </Field>

          <Field
            id="message"
            label="Message"
            required
            hint="Please do not include passwords or full account numbers."
            error={errors.message}
          >
            <Textarea
              id="message"
              name="message"
              rows={6}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : "message-hint"}
            />
          </Field>
        </>
      )}
    </FormShell>
  );
}
