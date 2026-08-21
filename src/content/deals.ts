/**
 * Realokem's investment content: structured real-asset opportunities.
 *
 * FIGURES SUPPLIED BY REALOKEM — NOT VERIFIED BY THIS BUILD.
 * Everything numeric in this file came from the client brief. It is rendered
 * as supplied, with projections labelled as targets and carrying the
 * disclaimer required beside them. Before launch these must be checked
 * against the underlying deal documents; see PLACEHOLDERS.md.
 */

import type { Placeholder } from "./site";

export const positioning = {
  eyebrow: "Global markets · Structured access",
  headline: ["Capital.", "Markets.", "Long-term value."],
  body: "Structured access to global markets for investors building wealth on terms they have read and understood.",
  primaryCta: { label: "Explore opportunities", href: "/#opportunities" },
  secondaryCta: { label: "Request private access", href: "/contact" },
} as const;

/** Headline platform figures. Client-supplied; verify before launch. */
export type PlatformStat = { value: string; label: string; asterisk?: boolean };

export const platformStats: PlatformStat[] = [
  { value: "$48.2M+", label: "Capital deployed" },
  { value: "126", label: "Positions" },
  { value: "18", label: "Markets" },
  { value: "14.8%", label: "Average target yield", asterisk: true },
];

export type Deal = {
  id: string;
  name: string;
  location: string;
  country: string;
  status: "Open" | "Closing soon" | "Fully funded";
  assetValue: string;
  targetIrr: string;
  equityMultiple: string;
  holdMonths: number;
  fundedPct: number;
  thesis: string;
  /** Projected investor return by year, indexed from committed capital = 1.0 */
  curve: number[];
  image: string;
  imageAlt: string;
};

export const deals: Deal[] = [
  {
    id: "global-equities",
    name: "Global Equity Mandate",
    location: "Developed & emerging markets",
    country: "Multi-market",
    status: "Open",
    assetValue: "$24.0M",
    targetIrr: "12.4%",
    equityMultiple: "1.6×",
    holdMonths: 36,
    fundedPct: 72,
    thesis:
      "Listed equity across developed and emerging markets, held for growth over a full cycle rather than traded on sentiment.",
    curve: [1, 1.13, 1.35, 1.6],
    image: "/media/market-equities.jpg",
    imageAlt: "A price chart on a trading screen.",
  },
  {
    id: "real-assets",
    name: "Real Assets Mandate",
    location: "Income-producing property & infrastructure",
    country: "Multi-market",
    status: "Open",
    assetValue: "$31.0M",
    targetIrr: "10.8%",
    equityMultiple: "1.5×",
    holdMonths: 48,
    fundedPct: 41,
    thesis:
      "Property and infrastructure held through dedicated structures, oriented toward income and capital preservation.",
    curve: [1, 1.11, 1.29, 1.5],
    image: "/media/market-real-estate.jpg",
    imageAlt: "A commercial development against an evening skyline.",
  },
  {
    id: "commodities-energy",
    name: "Commodities & Energy",
    location: "Metals, energy and agricultural production",
    country: "Multi-market",
    status: "Closing soon",
    assetValue: "$18.4M",
    targetIrr: "13.9%",
    equityMultiple: "1.8×",
    holdMonths: 42,
    fundedPct: 88,
    thesis:
      "Exposure driven by physical supply and demand rather than financial-market sentiment, with a long capital cycle.",
    curve: [1, 1.16, 1.44, 1.8],
    image: "/media/market-energy.jpg",
    imageAlt: "An industrial energy facility illuminated at night.",
  },
];

export const dealsMeta = {
  eyebrow: "Investment opportunities",
  headline: "Structured access to global markets.",
  body: "Each mandate is presented with the economics that decide it — size, target return, hold period and how much of the allocation remains.",
  disclosure:
    "Target IRR, equity multiple and yield are projections, not guarantees. Projections are estimates based on assumptions that may not be realised. Capital is at risk and you may get back less than you invest.",
} as const;

/* -------------------------------------------------------------------------- */
/* Calculator                                                                 */
/* -------------------------------------------------------------------------- */

export const calculator = {
  eyebrow: "Model returns",
  headline: "What could your capital become?",
  body: "Move the inputs to see how a commitment compounds over a hold period at a given target rate.",
  defaults: { amount: 25_000, months: 36, rate: 12.5 },
  bounds: {
    amount: { min: 1_000, max: 500_000, step: 1_000 },
    months: { min: 12, max: 84, step: 6 },
    rate: { min: 5, max: 25, step: 0.5 },
  },
  disclaimer:
    "Illustration only. Figures are compounded projections at the rate you select and are not a forecast, an offer, or a guarantee of return. Actual results vary with asset performance, timing, fees and market conditions. Capital is at risk.",
} as const;

/* -------------------------------------------------------------------------- */
/* Trust wall                                                                 */
/* -------------------------------------------------------------------------- */

export const trustWall = {
  eyebrow: "Trust & compliance",
  headline: "Capital deserves transparency.",
  body: "The things investors are entitled to check before committing — held in the open, not buried in a footer.",
  pillars: [
    {
      index: "01",
      title: "Legal structure",
      body: "Each mandate is held through a dedicated structure with an appointed administrator. That structure, and your position within it, is set out before you commit.",
      detail: "Structure · Administrator",
    },
    {
      index: "02",
      title: "Asset verification",
      body: "Title documentation, survey and planning consents are assembled and made available for review as part of the diligence pack.",
      detail: "Title · Survey · Consents",
    },
    {
      index: "03",
      title: "Financial reporting",
      body: "Quarterly reporting on asset performance, drawdown, distributions and any variance against the original model.",
      detail: "Quarterly",
    },
    {
      index: "04",
      title: "Investor protection",
      body: "Risk disclosures are stated plainly and in full before commitment, including the circumstances in which capital can be lost.",
      detail: "Full disclosure",
    },
    {
      index: "05",
      title: "Track record",
      body: "Historical performance is published once Realokem can evidence it against completed and exited assets.",
      detail: "To be published",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Deal room                                                                  */
/* -------------------------------------------------------------------------- */

export const dealRoom = {
  eyebrow: "Private deal room",
  headline: "Diligence, assembled.",
  body: "Verified investors receive the full document set for a mandate in one place, versioned and dated.",
  documents: [
    "Investment memorandum",
    "Financial model",
    "Legal structure",
    "Title documentation",
    "Market analysis",
    "Development timeline",
    "Risk disclosure",
  ],
  note: "Access is granted after investor verification. Documents are confidential and issued under the terms of the platform.",
} as const;

/* -------------------------------------------------------------------------- */
/* Funding                                                                    */
/* -------------------------------------------------------------------------- */

export const funding = {
  eyebrow: "Funding & withdrawals",
  headline: "Move capital on terms you can see.",
  body: "Available methods, limits and processing times are confirmed by Realokem when your account is opened. Nothing is charged that has not been disclosed to you first.",
  methods: [
    { name: "Bank transfer", detail: "Domestic and international wire" },
    { name: "Card", detail: "Where supported in your jurisdiction" },
    { name: "Digital assets", detail: "Where supported in your jurisdiction" },
  ],
  /** Processing windows are Realokem's to confirm. */
  processing: null as Placeholder<string>,
  note: "Funding methods available to you appear in your dashboard once your account is active.",
} as const;

/* -------------------------------------------------------------------------- */
/* Referral programme                                                         */
/* -------------------------------------------------------------------------- */

export const referral = {
  eyebrow: "Introductions",
  headline: "Introduce an investor.",
  body: "Realokem operates an introduction programme for existing clients. Terms, eligibility and any payable rate are set out in the programme agreement before you take part.",
  /** Commercial terms of the programme — Realokem's to confirm. */
  rate: null as Placeholder<string>,
  steps: [
    "Request your introduction link from the dashboard",
    "Your introduction registers and completes verification",
    "Any entitlement is credited under the programme terms",
  ],
  note: "No payment is made for introductions that do not complete verification. The programme is not an offer of investment advice.",
} as const;
