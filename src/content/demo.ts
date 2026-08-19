/**
 * DEMONSTRATION DATA ONLY.
 *
 * Everything in this file exists to show how the Realokem interface behaves.
 * None of it describes a real account, a real client, or Realokem's own
 * performance. Every surface that renders this data is labelled
 * "Demonstration interface — sample data" in the UI.
 */

export const DEMO_LABEL = "Demonstration interface — sample data";

export const demoAccount = {
  holderInitials: "AR",
  holderName: "Sample account",
  currency: "USD",
  portfolioValue: 148_920.4,
  availableBalance: 12_640.0,
  investedCapital: 136_280.4,
  activeInvestments: 6,
  periodChangePct: 4.82,
  periodLabel: "Last 90 days",
} as const;

/** 90 days of portfolio value, sampled weekly. Synthetic, not a track record. */
export const demoPortfolioSeries: { label: string; value: number }[] = [
  { label: "Wk 1", value: 129_400 },
  { label: "Wk 2", value: 131_050 },
  { label: "Wk 3", value: 130_120 },
  { label: "Wk 4", value: 133_780 },
  { label: "Wk 5", value: 136_240 },
  { label: "Wk 6", value: 134_900 },
  { label: "Wk 7", value: 138_610 },
  { label: "Wk 8", value: 141_330 },
  { label: "Wk 9", value: 140_050 },
  { label: "Wk 10", value: 143_720 },
  { label: "Wk 11", value: 146_180 },
  { label: "Wk 12", value: 145_240 },
  { label: "Wk 13", value: 148_920 },
];

export const demoAllocation = [
  { label: "Equities", pct: 32, tone: "var(--color-emerald-400)" },
  { label: "Real estate", pct: 22, tone: "var(--color-emerald-600)" },
  { label: "Commodities", pct: 16, tone: "var(--color-emerald-200)" },
  { label: "Digital assets", pct: 14, tone: "var(--color-brass-400)" },
  { label: "Energy", pct: 10, tone: "var(--color-ink-400)" },
  { label: "Foreign exchange", pct: 6, tone: "var(--color-ink-600)" },
];

export const demoPositions = [
  { market: "Equities", plan: "Core", value: 47_654, changePct: 6.1 },
  { market: "Real estate", plan: "Core", value: 32_762, changePct: 2.4 },
  { market: "Commodities", plan: "Foundation", value: 21_805, changePct: -1.3 },
  { market: "Digital assets", plan: "Core", value: 19_079, changePct: 9.7 },
  { market: "Energy", plan: "Foundation", value: 13_628, changePct: 3.2 },
  { market: "Foreign exchange", plan: "Foundation", value: 8_177, changePct: -0.6 },
];

export const demoTransactions = [
  { id: "TX-4821", type: "Deposit", detail: "Bank transfer", amount: 15_000, status: "Completed", date: "12 Mar" },
  { id: "TX-4817", type: "Allocation", detail: "Equities — Core", amount: -12_000, status: "Completed", date: "12 Mar" },
  { id: "TX-4805", type: "Withdrawal", detail: "To linked account", amount: -3_200, status: "Processing", date: "09 Mar" },
  { id: "TX-4792", type: "Allocation", detail: "Digital assets — Core", amount: -5_000, status: "Completed", date: "04 Mar" },
  { id: "TX-4780", type: "Deposit", detail: "Bank transfer", amount: 8_500, status: "Completed", date: "01 Mar" },
];

/** Twelve months of contribution vs. growth, for the analytics section. */
export const demoActivity = [
  { month: "A", contributed: 42, growth: 12 },
  { month: "M", contributed: 36, growth: 18 },
  { month: "J", contributed: 48, growth: 9 },
  { month: "J", contributed: 30, growth: 24 },
  { month: "A", contributed: 52, growth: 21 },
  { month: "S", contributed: 44, growth: 15 },
  { month: "O", contributed: 38, growth: 28 },
  { month: "N", contributed: 56, growth: 22 },
  { month: "D", contributed: 47, growth: 31 },
  { month: "J", contributed: 61, growth: 26 },
  { month: "F", contributed: 53, growth: 34 },
  { month: "M", contributed: 68, growth: 29 },
];

export const demoInsights = [
  {
    label: "Diversification",
    body: "Capital is spread across six markets, with no single position above one third of the portfolio.",
  },
  {
    label: "Liquidity",
    body: "Available balance covers upcoming allocations without unwinding an existing position.",
  },
  {
    label: "Horizon",
    body: "Two thirds of the portfolio sits in long-horizon markets, consistent with the stated objective.",
  },
];

/** Hero ticker — illustrative market rows, not live quotes. */
export const demoTicker = [
  { symbol: "EUR / USD", value: "1.0842", change: 0.21 },
  { symbol: "Gold", value: "2,318.40", change: 0.64 },
  { symbol: "Brent", value: "84.12", change: -0.38 },
  { symbol: "BTC / USD", value: "63,910", change: 1.47 },
  { symbol: "S&P 500", value: "5,204.3", change: 0.33 },
  { symbol: "Wheat", value: "612.75", change: -0.52 },
];
