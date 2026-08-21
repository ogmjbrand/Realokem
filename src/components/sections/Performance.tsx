import { ActivityBars, AllocationRing, Sparkline } from "@/components/ui/charts";
import { SectionTexture } from "@/components/ui/SectionTexture";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  DEMO_LABEL,
  demoActivity,
  demoAllocation,
  demoInsights,
  demoPositions,
  demoPortfolioSeries,
} from "@/content/demo";
import { cx, formatCurrency, formatSignedPct } from "@/lib/utils";

const spark = demoPortfolioSeries.map((d) => d.value);

/**
 * Analytics shown as interface, not as claims. Realokem publishes no
 * company performance figures here — every number belongs to the sample
 * portfolio and is labelled as demonstration data.
 */
export function Performance() {
  return (
    <section
      id="performance"
      className="grain section-y relative isolate overflow-hidden bg-paper-50"
    >
      <SectionTexture
        src="/media/tex-performance.jpg"
        opacity="opacity-[0.04]"
        className="-z-10"
      />
      <div className="container-page">
        <SectionHeading
          eyebrow="Portfolio analytics"
          headline="The tools you use to judge your own position."
          body="Allocation, contribution and market-level detail are presented the same way for every account, so a portfolio can be read quickly and reviewed honestly."
          className="max-w-3xl"
        />

        <div className="mt-10 grid gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-12">
          {/* Allocation */}
          <Reveal className="min-w-0 lg:col-span-4">
            <Panel title="Asset allocation" caption="Sample portfolio">
              <div className="flex flex-col gap-5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-6">
                <div className="h-24 w-24 shrink-0 text-ink-900 min-[400px]:h-28 min-[400px]:w-28 sm:h-32 sm:w-32">
                  <AllocationRing segments={demoAllocation} />
                </div>
                <ul className="min-w-0 flex-1 space-y-2 text-[0.8125rem]">
                  {demoAllocation.slice(0, 4).map((a) => (
                    <li key={a.label} className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-xs"
                          style={{ backgroundColor: a.tone }}
                        />
                        <span className="truncate text-ink-500">{a.label}</span>
                      </span>
                      <span data-numeric className="shrink-0 text-ink-900">
                        {a.pct}%
                      </span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between gap-3 text-ink-400">
                    <span>Other markets</span>
                    <span data-numeric>16%</span>
                  </li>
                </ul>
              </div>
            </Panel>
          </Reveal>

          {/* Contribution vs growth */}
          <Reveal delay={1} className="min-w-0 lg:col-span-8">
            <Panel
              title="Investment activity"
              caption="Contributions and growth, last twelve months"
            >
              <div className="h-40 sm:h-48">
                <ActivityBars
                  data={demoActivity}
                  label="Sample monthly investment activity, showing contributions and growth over twelve months."
                />
              </div>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.75rem] text-ink-500">
                <li className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-xs bg-teal-700"
                  />
                  Contributions
                </li>
                <li className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-xs bg-teal-300"
                  />
                  Growth
                </li>
              </ul>
            </Panel>
          </Reveal>

          {/* Positions table */}
          <Reveal delay={1} className="min-w-0 lg:col-span-8">
            <Panel title="Positions by market" caption="Sample portfolio">
              {/* Phones read this as rows; the table is mounted only at
                  widths where every column is legible without dragging. */}
              <ul className="space-y-4 sm:hidden">
                {demoPositions.map((p) => (
                  <li
                    key={p.market}
                    className="flex items-center justify-between gap-4 border-b border-ink-900/8 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-[0.9375rem] font-medium text-ink-900">
                        {p.market}
                      </p>
                      <p className="mt-0.5 text-[0.75rem] text-ink-400">
                        {p.plan} plan
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p data-numeric className="text-[0.9375rem] text-ink-900">
                        {formatCurrency(p.value)}
                      </p>
                      <p
                        data-numeric
                        className={cx(
                          "mt-0.5 text-[0.75rem]",
                          p.changePct >= 0
                            ? "text-[color:var(--color-signal-up-ink)]"
                            : "text-[color:var(--color-signal-down-ink)]",
                        )}
                      >
                        {formatSignedPct(p.changePct)} &middot; 90D
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="hidden sm:block">
                <table className="w-full min-w-[30rem] border-collapse text-left">
                  <caption className="sr-only">
                    Sample positions by market, with value and period change
                  </caption>
                  <thead>
                    <tr className="border-b border-ink-900/12">
                      {["Market", "Plan", "Value", "90D", "Trend"].map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="label-caps whitespace-nowrap py-2.5 pr-4 font-medium text-ink-400 last:pr-0 last:text-right"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {demoPositions.map((p) => (
                      <tr
                        key={p.market}
                        className="border-b border-ink-900/8 last:border-0"
                      >
                        <th
                          scope="row"
                          className="whitespace-nowrap py-3 pr-4 text-left text-[0.8125rem] font-medium text-ink-900"
                        >
                          {p.market}
                        </th>
                        <td className="whitespace-nowrap py-3 pr-4 text-[0.8125rem] text-ink-500">
                          {p.plan}
                        </td>
                        <td
                          data-numeric
                          className="whitespace-nowrap py-3 pr-4 text-[0.8125rem] text-ink-900"
                        >
                          {formatCurrency(p.value)}
                        </td>
                        <td
                          data-numeric
                          className={cx(
                            "whitespace-nowrap py-3 pr-4 text-[0.8125rem]",
                            p.changePct >= 0
                              ? "text-[color:var(--color-signal-up-ink)]"
                              : "text-[color:var(--color-signal-down-ink)]",
                          )}
                        >
                          {formatSignedPct(p.changePct)}
                        </td>
                        <td className="w-24 py-3 pl-4">
                          <Sparkline
                            values={spark.map(
                              (v, i) => v * (1 + (p.changePct / 100) * (i / spark.length)),
                            )}
                            positive={p.changePct >= 0}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          </Reveal>

          {/* Insights */}
          <Reveal delay={2} className="min-w-0 lg:col-span-4">
            <Panel title="Portfolio insights" caption="Generated from the sample account">
              <ul className="space-y-5">
                {demoInsights.map((insight) => (
                  <li key={insight.label} className="border-b border-ink-900/8 pb-5 last:border-0 last:pb-0">
                    <h4 className="label-caps text-teal-700">{insight.label}</h4>
                    <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-500">
                      {insight.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Panel>
          </Reveal>
        </div>

        <Reveal>
          <p className="mt-6 text-[0.75rem] text-ink-400">
            {DEMO_LABEL}. Realokem publishes no performance record on this page;
            any figure shown belongs to an illustrative portfolio.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function Panel({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-full flex-col rounded-lg border border-ink-900/12 bg-paper-50 p-4 sm:p-6">
      <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-sm font-medium text-ink-900">{title}</h3>
        <p className="text-[0.6875rem] text-ink-400">{caption}</p>
      </header>
      <div className="flex-1">{children}</div>
    </section>
  );
}
