import type { Metadata } from "next";
import { LoginForm } from "@/components/forms/LoginForm";
import { PageHero } from "@/components/ui/PageHero";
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
      <PageHero
        eyebrow="Account access"
        title="Sign in to Realokem."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Sign in", href: "/login" },
        ]}
      />

      <section className="grain section-y bg-paper-50">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <LoginForm />
            </div>

            <aside className="lg:col-span-5 lg:col-start-8">
              <Reveal>
                <h2 className="label-caps text-emerald-700">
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
