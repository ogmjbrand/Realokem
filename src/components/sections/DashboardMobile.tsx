"use client";

import { AllocationRing, PerformanceChart } from "@/components/ui/charts";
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
 * The dashboard as a phone would actually present it.
 *
 * This is not the desktop mock reflowed — it is a different composition with
 * a different information hierarchy. A phone gets the two figures that
 * matter (value and what is free to move), the shape of the trend, where the
 * money sits, and the last three movements. The transaction table, the range
 * switcher, the term-progress bars and the secondary tiles are desktop
 * affordances and are simply not here; nothing is shrunk to fit.
 */
export function DashboardMobile() {
  const latest = demoPortfolioSeries.at(-1)!.value;
  const first = demoPortfolioSeries[0].value;
  const change = ((latest - first) / first) * 100;
  const top = demoAllocation.slice(0, 3);
  const rest = demoAllocation.slice(3).reduce((n, a) => n + a.pct, 0);

  return (
    <div className="overflow-hidden rounded-lg border border-paper-50/12 bg-ink-900">
      {/* Headline figure — the one number a phone screen is for */}
      <div className="px-5 pt-6">
        <p className="label-caps text-ink-350">Portfolio value</p>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p data-numeric className="font-display text-[2.5rem] leading-none text-paper-50">
            {formatCurrency(demoAccount.portfolioValue)}
          </p>
          <span
            data-numeric
            className="rounded-xs bg-teal-400/12 px-2 py-1 text-[0.75rem] text-teal-300"
          >
            {formatSignedPct(change)}
          </span>
        </div>
        <p className="mt-2 text-[0.8125rem] text-ink-350">
          {demoAccount.periodLabel}
        </p>
      </div>

      {/* Trend, full-bleed to the card edge */}
      <div className="mt-5">
        <PerformanceChart
          values={series}
          className="h-32 text-paper-50"
          showGrid={false}
          label="Sample portfolio value over ninety days, rising overall."
        />
      </div>

      {/* Two figures side by side — no more fit on a phone without wrapping */}
      <div className="grid grid-cols-2 divide-x divide-paper-50/10 border-y border-paper-50/10">
        <div className="px-5 py-4">
          <p className="label-caps text-ink-350">Available</p>
          <p data-numeric className="mt-2 text-lg text-paper-50">
            {formatCurrency(demoAccount.availableBalance)}
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="label-caps text-ink-350">Invested</p>
          <p data-numeric className="mt-2 text-lg text-paper-50">
            {formatCurrency(demoAccount.investedCapital)}
          </p>
        </div>
      </div>

      {/* Allocation — ring plus the three that matter, rest summarised */}
      <div className="flex items-center gap-5 px-5 py-5">
        <div className="relative h-24 w-24 shrink-0 text-paper-50">
          <AllocationRing segments={demoAllocation} thickness={11} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span data-numeric className="font-display text-lg leading-none text-paper-50">
              6
            </span>
            <span className="mt-0.5 text-[0.625rem] uppercase tracking-[0.1em] text-ink-350">
              Markets
            </span>
          </div>
        </div>
        <ul className="min-w-0 flex-1 space-y-2 text-[0.8125rem]">
          {top.map((a) => (
            <li key={a.label} className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-xs"
                  style={{ backgroundColor: a.tone }}
                />
                <span className="truncate text-ink-200">{a.label}</span>
              </span>
              <span data-numeric className="shrink-0 text-paper-50">
                {a.pct}%
              </span>
            </li>
          ))}
          <li className="flex items-center justify-between gap-3 text-ink-350">
            <span>Other markets</span>
            <span data-numeric>{rest}%</span>
          </li>
        </ul>
      </div>

      {/* Recent movements as rows, not a table */}
      <div className="border-t border-paper-50/10 px-5 py-5">
        <h3 className="text-sm font-medium text-paper-50">Recent activity</h3>
        <ul className="mt-4 space-y-3.5">
          {demoTransactions.slice(0, 3).map((t) => (
            <li key={t.id} className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[0.875rem] text-paper-50">{t.type}</p>
                <p className="mt-0.5 truncate text-[0.75rem] text-ink-350">
                  {t.detail} &middot; {t.date}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p
                  data-numeric
                  className={cx(
                    "text-[0.875rem]",
                    t.amount >= 0 ? "text-teal-300" : "text-ink-200",
                  )}
                >
                  {t.amount >= 0 ? "+" : "−"}
                  {formatCurrency(Math.abs(t.amount))}
                </p>
                <p className="mt-0.5 text-[0.6875rem] text-ink-350">{t.status}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="border-t border-paper-50/10 bg-ink-950 px-5 py-3 text-[0.6875rem] text-ink-350">
        {DEMO_LABEL}
      </p>
    </div>
  );
}
