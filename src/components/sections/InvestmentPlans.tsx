import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { SectionTexture } from "@/components/ui/SectionTexture";
import { FigurePlaceholder, PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { plans, plansMeta, type Plan } from "@/content/site";
import { cx } from "@/lib/utils";

/**
 * The commercial terms on this page are Realokem's to set. Every figure is
 * rendered from `content/site.ts`, and any value still `null` appears as a
 * marked, empty slot — never as an invented number, a projected return, or a
 * guarantee.
 */
export function InvestmentPlans() {
  return (
    <section id="plans" className="section-y bg-paper-100">
      <div className="container-page">
        <SectionHeading
          eyebrow={plansMeta.eyebrow}
          headline={plansMeta.headline}
          body={plansMeta.body}
          className="max-w-3xl"
        />

        <div className="mt-10 grid gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i}>
              <PlanCard plan={plan} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 grid gap-5 border-t border-ink-900/10 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
            <PlaceholderNote>
              Minimums, maximums, durations, fees and any documented return
              figures are supplied and verified by Realokem before launch. Until
              then these fields stay visibly empty rather than filled with
              indicative numbers.
            </PlaceholderNote>
            <p className="text-[0.8125rem] leading-relaxed text-ink-500">
              <span className="font-medium text-ink-900">Risk. </span>
              {plansMeta.riskNotice}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function PlanCard({ plan }: { plan: Plan }) {
  const featured = Boolean(plan.featured);

  return (
    <article
      className={cx(
        "relative isolate flex h-full flex-col overflow-hidden rounded-lg border p-5 sm:p-8",
        featured
          ? "border-ink-900 bg-ink-950 text-paper-50 shadow-[0_24px_60px_-32px_rgba(7,10,9,0.75)]"
          : "border-ink-900/12 bg-paper-50",
      )}
    >
      {featured ? (
        <SectionTexture
          src="/media/tex-plans.jpg"
          opacity="opacity-[0.08]"
          className="rounded-lg"
        />
      ) : null}

      {featured ? (
        <span className="label-caps absolute -top-px right-6 rounded-b-xs bg-gold-400 px-2.5 py-1.5 text-ink-950">
          Most complete structure
        </span>
      ) : null}

      <header>
        <h3
          className={cx(
            "font-display text-3xl",
            featured ? "text-paper-50" : "text-ink-900",
          )}
        >
          {plan.name}
        </h3>
        <p
          className={cx(
            "mt-2.5 max-w-[34ch] text-[0.9375rem] leading-relaxed",
            featured ? "text-ink-300" : "text-ink-500",
          )}
        >
          {plan.positioning}
        </p>
      </header>

      {/* Headline commercial figure */}
      <div
        className={cx(
          "mt-6 border-t pt-5 sm:mt-7 sm:pt-6",
          featured ? "border-paper-50/12" : "border-ink-900/10",
        )}
      >
        <p
          className={cx(
            "label-caps",
            featured ? "text-ink-350" : "text-ink-400",
          )}
        >
          Minimum investment
        </p>
        <div className="mt-3">
          {plan.minimum ? (
            <p
              data-numeric
              className={cx(
                "font-display text-4xl leading-none",
                featured ? "text-paper-50" : "text-ink-900",
              )}
            >
              {plan.minimum}
            </p>
          ) : (
            <FigurePlaceholder
              caption="To be confirmed"
              tone={featured ? "dark" : "light"}
            />
          )}
        </div>
      </div>

      {/* Term table */}
      {/* Two compact columns on a phone, one ruled list once there is width
          for the label and value to sit on the same line comfortably. */}
      <dl
        className={cx(
          "mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:mt-6 sm:grid-cols-1 sm:gap-0 sm:divide-y",
          featured ? "sm:divide-paper-50/10" : "sm:divide-ink-900/10",
        )}
      >
        <TermRow label="Maximum" value={plan.maximum} featured={featured} />
        <TermRow label="Duration" value={plan.duration} featured={featured} />
        <TermRow
          label="Documented return"
          value={plan.expectedReturn}
          featured={featured}
        />
        <TermRow label="Fees" value={plan.fees} featured={featured} />
      </dl>

      <ul
        className={cx(
          "mt-5 flex-1 space-y-2.5 border-t pt-5 text-sm sm:mt-6 sm:pt-6",
          featured ? "border-paper-50/12" : "border-ink-900/10",
        )}
      >
        {plan.conditions.map((c) => (
          <li key={c} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className={cx(
                "mt-[0.4rem] h-1 w-1 shrink-0 rounded-full",
                featured ? "bg-teal-300" : "bg-teal-600",
              )}
            />
            <span className={featured ? "text-ink-200" : "text-ink-700"}>{c}</span>
          </li>
        ))}
      </ul>

      <ButtonLink
        href="/get-started"
        size="lg"
        variant={featured ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        <span className="sr-only">Select the {plan.name} plan</span>
        <span aria-hidden="true">Select {plan.name}</span>
        <ArrowGlyph />
      </ButtonLink>
    </article>
  );
}

function TermRow({
  label,
  value,
  featured,
}: {
  label: string;
  value: string | null;
  featured: boolean;
}) {
  return (
    <div className="sm:flex sm:items-center sm:justify-between sm:gap-4 sm:py-3">
      <dt
        className={cx(
          "text-[0.75rem] sm:text-sm",
          featured ? "text-ink-350" : "text-ink-500",
        )}
      >
        {label}
      </dt>
      <dd
        data-numeric
        className={cx(
          "mt-1 sm:mt-0 sm:text-right",
          featured ? "text-paper-50" : "text-ink-900",
        )}
      >
        {value ?? (
          <span
            className={cx(
              "font-mono text-[0.6875rem] uppercase tracking-[0.12em]",
              featured ? "text-ink-350" : "text-ink-400",
            )}
          >
            Not yet confirmed
          </span>
        )}
      </dd>
    </div>
  );
}
