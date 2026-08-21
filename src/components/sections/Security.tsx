import { SectionTexture } from "@/components/ui/SectionTexture";
import Link from "next/link";
import { Placeholder, PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { security } from "@/content/site";

export function Security() {
  return (
    <section
      id="security"
      className="section-y relative isolate overflow-hidden bg-ink-950 text-paper-50"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <SectionTexture src="/media/tex-security.jpg" opacity="opacity-[0.06]" />
        <div className="absolute right-0 top-0 h-[30rem] w-[30rem] translate-x-1/3 rounded-full bg-[radial-gradient(circle,var(--color-teal-800)_0%,transparent_66%)] opacity-35 blur-[70px]" />
      </div>

      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow tone="dark">{security.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-display-3 text-paper-50 sm:text-display-2">
                {security.headline}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-[46ch] text-lead text-ink-300">
                {security.body}
              </p>
            </Reveal>

            {/* Regulatory status: shown only when it can be evidenced. */}
            <Reveal delay={3}>
              <div className="mt-9 rounded-lg border border-paper-50/12 bg-paper-50/[0.03] p-5">
                <h3 className="label-caps text-ink-300">Regulatory status</h3>
                {security.regulatory ? (
                  <p className="mt-3 text-sm text-paper-50">
                    {security.regulatory.authority} &middot;{" "}
                    <span data-numeric>{security.regulatory.reference}</span>
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    <Placeholder label="Authority & reference number" tone="dark" />
                    <PlaceholderNote tone="dark">
                      No licence, registration or certification is displayed
                      until Realokem supplies documentation that can be
                      independently checked.
                    </PlaceholderNote>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={4}>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {security.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center gap-2 text-sm text-ink-200 underline-offset-4 transition-colors hover:text-paper-50 hover:underline"
                    >
                      {l.label}
                      <span aria-hidden="true" className="text-ink-350">
                        &#8599;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-lg border border-paper-50/12 bg-paper-50/10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {security.topics.map((t, i) => (
              <Reveal
                as="li"
                key={t.title}
                delay={i % 2}
                className="bg-ink-950 p-5 sm:p-6"
              >
                <ShieldGlyph />
                <h3 className="mt-4 text-[0.9375rem] font-medium text-paper-50">
                  {t.title}
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-350">
                  {t.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ShieldGlyph() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="h-5 w-5 text-teal-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="miter"
    >
      <path d="M10 2 3.5 4.3v5.2c0 3.6 2.6 6.9 6.5 8.5 3.9-1.6 6.5-4.9 6.5-8.5V4.3L10 2Z" />
      <path d="M7.2 10.1 9.2 12l3.6-3.9" strokeLinecap="square" />
    </svg>
  );
}
