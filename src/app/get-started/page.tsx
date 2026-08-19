import type { Metadata } from "next";
import { RegisterForm } from "@/components/forms/RegisterForm";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { howItWorks } from "@/content/site";

export const metadata: Metadata = {
  title: "Create your account",
  description:
    "Open a Realokem account. Registration takes a few minutes, and identity verification is completed before the account is activated.",
  alternates: { canonical: "/get-started" },
};

export default function GetStartedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get started"
        title="Open your Realokem account."
        lead="Four steps from registration to a funded portfolio. Nothing is committed until you choose an investment."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Get started", href: "/get-started" },
        ]}
      />

      <section className="grain section-y bg-paper-50">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <RegisterForm />
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <Reveal>
                <h2 className="label-caps text-emerald-700">What happens next</h2>
                <ol className="mt-6 space-y-6">
                  {howItWorks.steps.map((step) => (
                    <li key={step.index} className="flex gap-4">
                      <span
                        data-numeric
                        aria-hidden="true"
                        className="font-display text-sm text-ink-400"
                      >
                        {step.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[0.9375rem] font-medium text-ink-900">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-500">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal delay={1}>
                <div className="mt-10 rounded-lg border border-ink-900/12 bg-paper-100 p-5">
                  <h3 className="text-[0.9375rem] font-medium text-ink-900">
                    Before you invest
                  </h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-500">
                    Investment involves risk, including the possible loss of
                    capital. Read the risk disclosure and consider whether an
                    investment suits your circumstances and horizon.
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
