import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandRule } from "@/components/brand/BrandRule";
import { LoginForm } from "@/components/forms/LoginForm";
import { Reveal } from "@/components/ui/Reveal";
import { security } from "@/content/site";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to your Realokem account to review your portfolio, funding and account activity.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <>
      {/* The mark itself is the field behind the sign-in.
          It is scaled past the viewport and dimmed hard, so it reads as
          brand architecture rather than a logo pasted on a page — and the
          form stays the brightest thing on screen. */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-paper-50">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Image
            src="/media/realokem-lockup.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-[1.25] object-contain object-[50%_38%] opacity-60 sm:scale-110 sm:object-[70%_45%] lg:scale-100 lg:object-right"
          />
          {/* Scrims: heaviest where the copy sits. */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/55 to-ink-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/72 to-ink-950/30 lg:via-ink-950/78 lg:to-ink-950/25" />
          <div className="grid-field absolute inset-0 opacity-40" />
        </div>

        <div className="container-page pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-40">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.75rem] text-ink-350">
              <li>
                <Link href="/" className="transition-colors hover:text-paper-50">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-ink-500">
                &#47;
              </li>
              <li>
                <Link href="/login" className="transition-colors hover:text-paper-50">
                  Sign in
                </Link>
              </li>
            </ol>
          </nav>

          <Reveal>
            <p className="label-caps flex items-center gap-3 text-gold-400">
              <BrandRule tone="dark" className="w-9" />
              Investor access
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-5 max-w-3xl font-display text-display-2 text-paper-50">
              Sign in to Realokem.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-[46ch] text-lead text-ink-200">
              Your portfolio, distributions and the document room for every
              opportunity you hold.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="grain section-y bg-paper-50">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <LoginForm />
            </div>

            <aside className="lg:col-span-5 lg:col-start-8">
              <Reveal>
                <h2 className="label-caps text-teal-700">
                  Keeping your account safe
                </h2>
                <ul className="mt-6 space-y-5">
                  {security.topics.slice(0, 4).map((t) => (
                    <li key={t.title} className="border-b border-ink-900/10 pb-5 last:border-0">
                      <h3 className="text-[0.9375rem] font-medium text-ink-900">
                        {t.title}
                      </h3>
                      <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-500">
                        {t.body}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.8125rem] leading-relaxed text-ink-400">
                  Realokem will never ask for your password by email or phone.
                  If a message asks you to confirm credentials, do not respond
                  to it — contact support instead.
                </p>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
