import { SectionTexture } from "@/components/ui/SectionTexture";
import { RealokemMark } from "@/components/brand/Logo";
import { DashboardMobile } from "./DashboardMobile";
import { AllocationRing, PerformanceChart } from "@/components/ui/charts";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import {
  DEMO_LABEL,
  demoAccount,
  demoAllocation,
  demoPortfolioSeries,
  demoTransactions,
} from "@/content/demo";
import { cx, formatCurrency, formatSignedPct } from "@/lib/utils";

const series = demoPortfolioSeries.map((d) => d.value);

/**
 * A working slice of the product interface rather than a screenshot: the
 * layout, type scale and data marks are the same components used everywhere
 * else on the site, so the dashboard is genuinely responsive down to 320px.
 * All figures are synthetic and labelled as such.
 */
export function DashboardPreview() {
  return (
    <section
      id="dashboard"
      className="section-y relative isolate overflow-hidden bg-ink-950 text-paper-50"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <SectionTexture src="/media/tex-dashboard.jpg" opacity="opacity-[0.05]" />
        <div className="grid-field absolute inset-0 opacity-45" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-paper-50/12 to-transparent" />
      </div>

      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow tone="dark">The Realokem dashboard</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-display-3 text-paper-50 sm:text-display-2">
                Everything you hold, in one legible view.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <p className="max-w-[42ch] text-[0.9375rem] leading-relaxed text-ink-300">
              Value, allocation and activity in one place — composed for the
              screen you are on.
            </p>
          </Reveal>
        </div>

        {/* Two compositions, not one reflowed. The phone gets its own
            hierarchy; the desktop mock only mounts where there is room for
            it to be read rather than shrunk. */}
        <Reveal delay={2} className="mt-10 lg:hidden">
          <DashboardMobile />
        </Reveal>
        <Reveal delay={2} className="mt-12 hidden lg:mt-16 lg:block">
          <DashboardMock />
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-xl border border-paper-50/12 bg-ink-900/70 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)] backdrop-blur-sm">
      {/* Application chrome */}
      <div className="flex items-center justify-between gap-4 border-b border-paper-50/10 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5 text-paper-50">
          <RealokemMark className="h-6 w-6" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em]">
            Realokem
          </span>
        </div>

        <nav aria-hidden="true" className="hidden items-center gap-1 md:flex">
          {["Overview", "Portfolio", "Markets", "Activity"].map((t, i) => (
            <span
              key={t}
              className={cx(
                "rounded-xs px-3 py-1.5 text-xs",
                i === 0 ? "bg-paper-50/10 text-paper-50" : "text-ink-350",
              )}
            >
              {t}
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="label-caps hidden text-ink-350 sm:inline">
            {demoAccount.currency}
          </span>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-paper-50/15 bg-paper-50/[0.06] text-[0.6875rem] tracking-wider text-ink-200"
          >
            {demoAccount.holderInitials}
          </span>
        </div>
      </div>

      <div className="grid min-w-0 gap-px bg-paper-50/8 lg:grid-cols-12">
        {/* ---------------------------------------------------- Left column */}
        <div className="grid min-w-0 gap-px bg-paper-50/8 lg:col-span-8">
          {/* Summary tiles */}
          <div className="grid min-w-0 grid-cols-2 gap-px bg-paper-50/8 xl:grid-cols-4">
            <Stat
              label="Portfolio value"
              value={formatCurrency(demoAccount.portfolioValue, true)}
              delta={demoAccount.periodChangePct}
              caption={demoAccount.periodLabel}
              emphasis
            />
            <Stat
              label="Available balance"
              value={formatCurrency(demoAccount.availableBalance, true)}
              caption="Ready to allocate"
            />
            <Stat
              label="Invested capital"
              value={formatCurrency(demoAccount.investedCapital)}
              caption="Across 6 markets"
            />
            <Stat
              label="Active investments"
              value={String(demoAccount.activeInvestments)}
              caption="2 plans"
            />
          </div>

          {/* Performance chart */}
          <div className="min-w-0 bg-ink-900 p-4 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-sm font-medium text-paper-50">
                Portfolio performance
              </h3>
              <div className="flex items-center gap-1">
                {["30D", "90D", "1Y", "All"].map((r, i) => (
                  <span
                    key={r}
                    aria-hidden="true"
                    className={cx(
                      "rounded-xs px-2 py-1 text-[0.6875rem]",
                      i === 1
                        ? "bg-teal-400/12 text-teal-300"
                        : "text-ink-350",
                    )}
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              {/* Y axis, rendered as HTML so the type stays crisp */}
              <ul
                aria-hidden="true"
                className="flex shrink-0 flex-col justify-between py-1 text-[0.6875rem] text-ink-350"
              >
                <li>150k</li>
                <li>140k</li>
                <li>130k</li>
                <li>120k</li>
              </ul>
              <PerformanceChart
                values={series}
                className="h-40 flex-1 text-paper-50 sm:h-56"
                label="Sample portfolio performance over ninety days, trending upward from about one hundred and twenty-nine thousand to about one hundred and forty-nine thousand US dollars."
              />
            </div>

            <ul
              aria-hidden="true"
              className="mt-3 flex justify-between pl-11 text-[0.6875rem] text-ink-350"
            >
              <li>Wk 1</li>
              <li className="hidden sm:list-item">Wk 4</li>
              <li>Wk 7</li>
              <li className="hidden sm:list-item">Wk 10</li>
              <li>Wk 13</li>
            </ul>
          </div>

          {/* Recent transactions */}
          <div className="min-w-0 bg-ink-900 p-4 sm:p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-sm font-medium text-paper-50">
                Recent transactions
              </h3>
              <span aria-hidden="true" className="text-[0.6875rem] text-ink-350">
                Last 30 days
              </span>
            </div>

            <div className="scroll-x-contained -mx-4 mt-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[34rem] border-collapse text-left">
                <caption className="sr-only">
                  Sample recent account transactions
                </caption>
                <thead>
                  <tr className="border-b border-paper-50/10">
                    {["Reference", "Type", "Detail", "Amount", "Status"].map(
                      (h) => (
                        <th
                          key={h}
                          scope="col"
                          className="label-caps whitespace-nowrap py-2.5 pr-4 font-medium text-ink-350 last:pr-0 last:text-right"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {demoTransactions.map((t) => (
                    <tr
                      key={t.id}
                      className="border-b border-paper-50/[0.06] last:border-0"
                    >
                      <td
                        data-numeric
                        className="whitespace-nowrap py-3 pr-4 font-mono text-[0.6875rem] text-ink-350"
                      >
                        {t.id}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-4 text-[0.8125rem] text-paper-50">
                        {t.type}
                      </td>
                      <td className="py-3 pr-4 text-[0.8125rem] text-ink-300">
                        {t.detail}
                      </td>
                      <td
                        data-numeric
                        className={cx(
                          "whitespace-nowrap py-3 pr-4 text-[0.8125rem]",
                          t.amount >= 0 ? "text-teal-300" : "text-ink-200",
                        )}
                      >
                        {t.amount >= 0 ? "+" : "−"}
                        {formatCurrency(Math.abs(t.amount))}
                      </td>
                      <td className="py-3 text-right">
                        <StatusPill status={t.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* --------------------------------------------------- Right column */}
        <div className="grid min-w-0 gap-px bg-paper-50/8 lg:col-span-4">
          {/* Allocation */}
          <div className="min-w-0 bg-ink-900 p-4 sm:p-6">
            <h3 className="text-sm font-medium text-paper-50">
              Investment allocation
            </h3>
            <div className="mt-5 flex items-center gap-5 sm:gap-6">
              <div className="relative h-28 w-28 shrink-0 text-paper-50 sm:h-32 sm:w-32">
                <AllocationRing segments={demoAllocation} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    data-numeric
                    className="font-display text-xl leading-none text-paper-50"
                  >
                    6
                  </span>
                  <span className="mt-1 text-[0.6875rem] uppercase tracking-[0.12em] text-ink-350">
                    Markets
                  </span>
                </div>
              </div>
              <ul className="min-w-0 flex-1 space-y-2">
                {demoAllocation.map((a) => (
                  <li
                    key={a.label}
                    className="flex items-center justify-between gap-3 text-[0.75rem]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-xs"
                        style={{ backgroundColor: a.tone }}
                      />
                      <span className="truncate text-ink-300">{a.label}</span>
                    </span>
                    <span data-numeric className="shrink-0 text-paper-50">
                      {a.pct}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Movements */}
          <div className="min-w-0 bg-ink-900 p-4 sm:p-6">
            <h3 className="text-sm font-medium text-paper-50">
              Deposits &amp; withdrawals
            </h3>
            <ul className="mt-4 space-y-3">
              <MovementRow
                label="Deposit"
                detail="Bank transfer · 12 Mar"
                amount={15_000}
                status="Completed"
              />
              <MovementRow
                label="Withdrawal"
                detail="Linked account · 09 Mar"
                amount={-3_200}
                status="Processing"
              />
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <span
                aria-hidden="true"
                className="inline-flex min-h-10 items-center justify-center rounded-xs bg-teal-600 px-3 text-xs font-medium text-paper-50"
              >
                Deposit
              </span>
              <span
                aria-hidden="true"
                className="inline-flex min-h-10 items-center justify-center rounded-xs border border-paper-50/20 px-3 text-xs text-paper-50"
              >
                Withdraw
              </span>
            </div>
          </div>

          {/* Active investments */}
          <div className="min-w-0 bg-ink-900 p-4 sm:p-6">
            <h3 className="text-sm font-medium text-paper-50">
              Active investments
            </h3>
            <ul className="mt-4 space-y-3.5">
              {[
                { name: "Equities", plan: "Core", pct: 78 },
                { name: "Real estate", plan: "Core", pct: 54 },
                { name: "Digital assets", plan: "Core", pct: 31 },
              ].map((p) => (
                <li key={p.name}>
                  <div className="flex items-baseline justify-between gap-3 text-[0.75rem]">
                    <span className="truncate text-ink-200">{p.name}</span>
                    <span className="shrink-0 text-ink-350">{p.plan}</span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-2 h-1 w-full overflow-hidden rounded-xs bg-paper-50/10"
                  >
                    <div
                      className="h-full bg-teal-400/80"
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[0.6875rem] text-ink-350">
                    {p.pct}% of term elapsed
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="border-t border-paper-50/10 bg-ink-950 px-4 py-3 text-[0.6875rem] text-ink-350 sm:px-6">
        {DEMO_LABEL}. Figures are illustrative and do not represent a real
        account or any Realokem performance record.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function Stat({
  label,
  value,
  caption,
  delta,
  emphasis,
}: {
  label: string;
  value: string;
  caption: string;
  delta?: number;
  emphasis?: boolean;
}) {
  return (
    <div className={cx("bg-ink-900 p-4 sm:p-5", emphasis && "bg-ink-850")}>
      <p className="label-caps min-h-[2.1em] leading-[1.4] text-ink-350">{label}</p>
      <p
        data-numeric
        className={cx(
          "mt-3 font-display leading-none text-paper-50",
          emphasis ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-2xl",
        )}
      >
        {value}
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
        {delta !== undefined ? (
          <span
            data-numeric
            className="text-[0.6875rem] text-teal-300"
          >
            {formatSignedPct(delta)}
          </span>
        ) : null}
        <span className="text-[0.6875rem] text-ink-350">{caption}</span>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const processing = status !== "Completed";
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs border px-2 py-1 text-[0.6875rem]",
        processing
          ? "border-gold-400/30 bg-gold-400/10 text-gold-300"
          : "border-teal-400/25 bg-teal-400/10 text-teal-300",
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "h-1 w-1 rounded-full",
          processing ? "bg-gold-400" : "bg-teal-400",
        )}
      />
      {status}
    </span>
  );
}

function MovementRow({
  label,
  detail,
  amount,
  status,
}: {
  label: string;
  detail: string;
  amount: number;
  status: string;
}) {
  return (
    <li className="flex items-start justify-between gap-3 border-b border-paper-50/[0.06] pb-3 last:border-0 last:pb-0">
      <div className="min-w-0">
        <p className="text-[0.8125rem] text-paper-50">{label}</p>
        <p className="mt-0.5 truncate text-[0.6875rem] text-ink-350">{detail}</p>
      </div>
      <div className="shrink-0 text-right">
        <p
          data-numeric
          className={cx(
            "text-[0.8125rem]",
            amount >= 0 ? "text-teal-300" : "text-ink-200",
          )}
        >
          {amount >= 0 ? "+" : "−"}
          {formatCurrency(Math.abs(amount))}
        </p>
        <p className="mt-1 text-[0.6875rem] text-ink-350">{status}</p>
      </div>
    </li>
  );
}
