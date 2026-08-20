import Image from "next/image";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { MarketIcon } from "@/components/ui/MarketIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SnapCarousel } from "@/components/ui/SnapCarousel";
import { opportunities, opportunitiesMeta, type Opportunity } from "@/content/site";
import { cx } from "@/lib/utils";

const volatilityTone = {
  Lower: "text-emerald-700 border-emerald-600/25 bg-emerald-600/[0.07]",
  Moderate: "text-brass-700 border-brass-500/35 bg-brass-500/[0.08]",
  Higher:
    "text-[color:var(--color-signal-down-ink)] border-[color:var(--color-signal-down-ink)]/25 bg-[color:var(--color-signal-down-ink)]/[0.06]",
} as const;

export function InvestmentOpportunities() {
  const lastIndex = opportunities.length - 1;

  return (
    <section id="investments" className="section-y bg-paper-100">
      <div className="container-page">
        <SectionHeading
          eyebrow={opportunitiesMeta.eyebrow}
          headline={opportunitiesMeta.headline}
          body={opportunitiesMeta.body}
          className="lg:max-w-3xl"
        />

        {/* Phones swipe through the markets one at a time; from `sm` up there
            is room to lay them out as one hairline-separated block. */}
        <Reveal className="mt-12 sm:hidden">
          <SnapCarousel
            label="Investment markets"
            trackClassName="-mx-5 px-5"
          >
            {opportunities.map((o) => (
              <OpportunityCard key={o.id} o={o} bordered />
            ))}
          </SnapCarousel>
        </Reveal>

        <ul className="mt-12 hidden gap-px overflow-hidden rounded-lg border border-ink-900/12 bg-ink-900/12 sm:grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {opportunities.map((o, i) => {
            /* The final market fills the remaining run so the block closes
               flush, and switches to a horizontal reading order where there
               is room for it. */
            const isWide = i === lastIndex;
            return (
              <Reveal
                as="li"
                key={o.id}
                delay={i % 3}
                className={cx(
                  "bg-paper-50",
                  isWide && "sm:col-span-2 lg:col-span-3",
                )}
              >
                <OpportunityCard o={o} wide={isWide} />
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={1}>
          <p className="mt-6 max-w-[80ch] text-[0.8125rem] leading-relaxed text-ink-400">
            {opportunitiesMeta.disclosure}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function OpportunityCard({
  o,
  wide = false,
  bordered = false,
}: {
  o: Opportunity;
  wide?: boolean;
  bordered?: boolean;
}) {
  return (
    <article
      className={cx(
        "group relative flex h-full flex-col bg-paper-50 p-6 transition-colors duration-300 hover:bg-white sm:p-7",
        bordered && "rounded-lg border border-ink-900/12",
        wide && "lg:flex-row lg:items-center lg:gap-12",
      )}
    >
      {/* Header image. Decorative: the card reads without it, and the icon
          below still carries the market's identity. */}
      <div
        className={cx(
          "relative -mx-6 -mt-6 mb-6 overflow-hidden bg-ink-950 sm:-mx-7 sm:-mt-7",
          bordered && "rounded-t-lg",
          wide && "lg:mx-0 lg:mt-0 lg:mb-0 lg:w-64 lg:shrink-0 lg:self-stretch lg:rounded-sm",
        )}
      >
        <Image
          src={o.image}
          alt={o.imageAlt}
          width={800}
          height={500}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className={cx(
            "h-40 w-full object-cover opacity-90 transition-[opacity,transform] duration-500 group-hover:opacity-100 sm:h-44",
            wide && "lg:h-full",
          )}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-paper-50/25 to-transparent"
        />
      </div>

      <div className={cx(wide && "lg:max-w-lg")}>
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ink-900/12 bg-paper-100 text-emerald-700 transition-colors duration-300 group-hover:border-emerald-600/30 group-hover:text-emerald-600">
            <MarketIcon name={o.icon} />
          </span>
          <span
            className={cx(
              "label-caps rounded-xs border px-2 py-1.5",
              volatilityTone[o.volatility],
            )}
          >
            {o.volatility} volatility
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl text-ink-900">{o.name}</h3>
        <p className="mt-2.5 leading-relaxed text-ink-500">{o.summary}</p>
      </div>

      <div
        className={cx(
          "mt-5 flex flex-1 flex-col justify-end",
          wide && "lg:mt-0 lg:max-w-md",
        )}
      >
        <p className="border-t border-ink-900/10 pt-4 text-[0.8125rem] leading-relaxed text-ink-500">
          <span className="label-caps mr-2 text-ink-400">Context</span>
          {o.context}
        </p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="text-[0.75rem] text-ink-400">
            Horizon&nbsp;&middot;&nbsp;
            <span className="text-ink-700">{o.horizon}</span>
          </span>
          <ButtonLink
            href="/get-started"
            variant="ghost"
            className="-mr-2 px-2 text-[0.8125rem] text-emerald-700"
          >
            <span className="sr-only">Explore {o.name}</span>
            <span aria-hidden="true">Explore</span>
            <ArrowGlyph />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
