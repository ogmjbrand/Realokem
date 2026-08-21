import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { BrandRule } from "@/components/brand/BrandRule";
import { Placeholder, PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { funding, referral } from "@/content/deals";

/**
 * Funding and the introduction programme, held in one field.
 *
 * Both are transactional subjects, so they are set as ruled lists rather
 * than cards — a phone reads them top to bottom without a single box, and
 * the two halves separate on a rule from `lg`. Commercial terms neither of
 * us can verify (processing windows, any payable rate) render as marked
 * slots rather than invented numbers.
 */
export function FundingAndReferral() {
  return (
    <section id="funding" className="section-y bg-paper-100">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Funding */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label-caps flex items-center gap-3 text-teal-700">
                <BrandRule className="w-9" />
                {funding.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-display-3 text-ink-900">
                {funding.headline}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-ink-500">
                {funding.body}
              </p>
            </Reveal>

            <dl className="mt-8 border-t border-ink-900/12">
              {funding.methods.map((m, i) => (
                <Reveal
                  key={m.name}
                  delay={i}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink-900/12 py-4"
                >
                  <dt className="text-[1.0625rem] text-ink-900">{m.name}</dt>
                  <dd className="text-[0.875rem] text-ink-400">{m.detail}</dd>
                </Reveal>
              ))}
              <Reveal
                delay={3}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-ink-900/12 py-4"
              >
                <dt className="text-[1.0625rem] text-ink-900">Processing time</dt>
                <dd>
                  {funding.processing ? (
                    <span className="text-[0.875rem] text-ink-400">
                      {funding.processing}
                    </span>
                  ) : (
                    <Placeholder label="Processing window" />
                  )}
                </dd>
              </Reveal>
            </dl>

            <Reveal delay={4}>
              <p className="mt-5 text-[0.8125rem] leading-relaxed text-ink-400">
                {funding.note}
              </p>
            </Reveal>
          </div>

          {/* Introductions */}
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="label-caps flex items-center gap-3 text-teal-700">
                <BrandRule className="w-9" />
                {referral.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-display-3 text-ink-900">
                {referral.headline}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-4 max-w-[44ch] leading-relaxed text-ink-500">
                {referral.body}
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-y border-ink-900/12 py-5">
                <span className="label-caps text-ink-400">Programme rate</span>
                {referral.rate ? (
                  <span
                    data-numeric
                    className="font-display text-3xl leading-none text-ink-900"
                  >
                    {referral.rate}
                  </span>
                ) : (
                  <Placeholder label="Rate & terms" />
                )}
              </div>
            </Reveal>

            <ol className="mt-6 space-y-4">
              {referral.steps.map((step, i) => (
                <Reveal
                  as="li"
                  key={step}
                  delay={i}
                  className="flex gap-4 text-[0.9375rem] leading-relaxed text-ink-700"
                >
                  <span
                    data-numeric
                    aria-hidden="true"
                    className="font-mono text-[0.6875rem] text-ink-400"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step}
                </Reveal>
              ))}
            </ol>

            <Reveal delay={3}>
              <PlaceholderNote className="mt-6">{referral.note}</PlaceholderNote>
            </Reveal>

            <Reveal delay={4}>
              <ButtonLink href="/contact" variant="secondary" className="mt-7">
                Ask about the programme
                <ArrowGlyph />
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
