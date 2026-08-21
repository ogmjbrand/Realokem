/**
 * Realokem's investment content: structured real-asset opportunities.
 *
 * FIGURES SUPPLIED BY REALOKEM — NOT VERIFIED BY THIS BUILD.
 * Everything numeric in this file came from the client brief. It is rendered
 * as supplied, with projections labelled as targets and carrying the
 * disclaimer required beside them. Before launch these must be checked
 * against the underlying deal documents; see PLACEHOLDERS.md.
 */

export const positioning = {
  eyebrow: "Private capital · Real assets",
  headline: ["Property.", "Capital.", "Long-term value."],
  body: "Curated real estate opportunities for investors building wealth beyond traditional markets.",
  primaryCta: { label: "Explore opportunities", href: "/#opportunities" },
  secondaryCta: { label: "Request private access", href: "/contact" },
} as const;

/** Headline platform figures. Client-supplied; verify before launch. */
export type PlatformStat = { value: string; label: string; asterisk?: boolean };

export const platformStats: PlatformStat[] = [
  { value: "₦48.2B+", label: "Capital deployed" },
  { value: "126", label: "Assets" },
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
    id: "lekki-waterfront",
    name: "Lekki Waterfront Development",
    location: "Lekki Phase 1, Lagos",
    country: "Nigeria",
    status: "Open",
    assetValue: "₦2.4B",
    targetIrr: "18.7%",
    equityMultiple: "2.1×",
    holdMonths: 36,
    fundedPct: 72,
    thesis:
      "Fourteen private residences and two penthouse collections on a waterfront parcel twelve minutes from Victoria Island.",
    curve: [1, 1.24, 1.58, 2.1],
    image: "/media/market-real-estate.jpg",
    imageAlt: "A waterfront residential development at dusk.",
  },
  {
    id: "abuja-commercial",
    name: "Abuja Commercial Hub",
    location: "Central Business District, Abuja",
    country: "Nigeria",
    status: "Open",
    assetValue: "₦3.1B",
    targetIrr: "17.8%",
    equityMultiple: "1.9×",
    holdMonths: 48,
    fundedPct: 41,
    thesis:
      "Grade-A office and retail floorplates let on long leases to corporate and institutional tenants.",
    curve: [1, 1.19, 1.46, 1.9],
    image: "/media/market-commodities.jpg",
    imageAlt: "A commercial tower against an evening skyline.",
  },
  {
    id: "project-atlas",
    name: "Project Atlas",
    location: "Ikoyi, Lagos",
    country: "Nigeria",
    status: "Closing soon",
    assetValue: "₦6.8B",
    targetIrr: "19.4%",
    equityMultiple: "2.4×",
    holdMonths: 42,
    fundedPct: 88,
    thesis:
      "A mixed-use development held through a dedicated SPV, with phased delivery across forty-two months.",
    curve: [1, 1.28, 1.72, 2.4],
    image: "/media/market-energy.jpg",
    imageAlt: "A large mixed-use development under construction at night.",
  },
];

export const dealsMeta = {
  eyebrow: "Investment opportunities",
  headline: "Structured access to real assets.",
  body: "Each opportunity is presented with the economics that decide it — asset value, target return, hold period and how much of the round remains.",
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
  defaults: { amount: 5_000_000, months: 36, rate: 14.5 },
  bounds: {
    amount: { min: 500_000, max: 100_000_000, step: 500_000 },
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
      body: "Each opportunity is held through a dedicated SPV with an appointed trustee. The structure, and your position within it, is set out before you commit.",
      detail: "SPV · Trustee",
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
  body: "Verified investors receive the full document set for an opportunity in one place, versioned and dated.",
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
