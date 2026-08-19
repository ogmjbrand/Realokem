import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howItWorks } from "@/content/site";

/**
 * Four steps strung along a single measured rule — horizontal on desktop,
 * vertical on mobile — so the sequence is readable as a path rather than
 * four unrelated boxes.
 */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="grain section-y bg-paper-50">
      <div className="container-page">
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          headline={howItWorks.headline}
          className="max-w-3xl"
        />

        <ol className="relative mt-14 grid gap-0 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* The connecting rule */}
          <span
            aria-hidden="true"
            className="absolute left-[15px] top-2 h-[calc(100%-3rem)] w-px bg-ink-900/12 lg:left-0 lg:top-[15px] lg:h-px lg:w-full"
          />

          {howItWorks.steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.index}
              delay={i}
              className="relative pb-10 pl-12 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-14"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 bg-paper-50 lg:top-0"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
              </span>

              <span
                data-numeric
                className="label-caps text-emerald-700"
                aria-hidden="true"
              >
                Step {step.index}
              </span>
              <h3 className="mt-3 font-display text-2xl text-ink-900 sm:text-[1.75rem]">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[42ch] leading-relaxed text-ink-500">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={2}>
          <div className="mt-12 flex flex-col gap-4 border-t border-ink-900/10 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
            <p className="max-w-[54ch] text-[0.9375rem] text-ink-500">
              Verification requirements and available funding methods are
              confirmed by Realokem during registration.
            </p>
            <ButtonLink href="/get-started" className="shrink-0">
              Create your account
              <ArrowGlyph />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
