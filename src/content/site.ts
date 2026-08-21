/**
 * Single source of truth for every word and figure on the Realokem site.
 *
 * CREDIBILITY CONTRACT
 * --------------------
 * Realokem is a financial platform, so nothing here may be invented.
 * Any value that only Realokem can verify — contact details, commercial
 * terms, licences, testimonials, performance figures — is typed as
 * `Placeholder` (i.e. `null`) and renders as a visibly marked slot in the UI.
 * If you are filling this file in, replace `null` with a verified value.
 * See PLACEHOLDERS.md at the repository root for the full checklist.
 */

export type Placeholder<T> = T | null;

export const site = {
  name: "Realokem",
  /** Registered entity name — only Realokem can confirm this. */
  legalName: null as Placeholder<string>,
  tagline: "Build your financial future with Realokem",
  description:
    "Realokem is an investment platform that gives individuals structured access to global markets, with transparent information, portfolio tools and responsive support.",
  url: "https://www.realokem.com",
  locale: "en",
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                  */
/* -------------------------------------------------------------------------- */

export const primaryNav = [
  { label: "Opportunities", href: "/#opportunities" },
  { label: "Model returns", href: "/#model" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Plans", href: "/#plans" },
  { label: "Trust", href: "/#trust" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
] as const;

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "Global markets, one platform",
  headlineLead: "Build your financial",
  headlineAccent: "future",
  headlineTail: "with Realokem",
  body:
    "Realokem gives you a single, considered place to put capital to work across global markets — with clear information on every opportunity, tools to track what you hold, and people to talk to when it matters.",
  primaryCta: { label: "Start investing", href: "/get-started" },
  secondaryCta: { label: "Explore opportunities", href: "/#investments" },
  note: "Investing involves risk, including possible loss of capital.",
} as const;

/* -------------------------------------------------------------------------- */
/* Trust bar — capability statements only. No metrics, no certifications.      */
/* -------------------------------------------------------------------------- */

export const trustBar = [
  {
    title: "Secure platform",
    detail: "Encrypted connections and protected account access.",
  },
  {
    title: "Transparent operations",
    detail: "Terms, costs and risks stated before you commit.",
  },
  {
    title: "Professional support",
    detail: "Real people for account and platform questions.",
  },
  {
    title: "Flexible options",
    detail: "Choose the markets and horizon that suit you.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* About                                                                       */
/* -------------------------------------------------------------------------- */

export const about = {
  eyebrow: "About Realokem",
  headline: "A deliberate approach to putting capital to work.",
  intro:
    "Realokem exists because access to global markets is still harder than it should be — split across brokers, opaque in its costs, and written in language most people were never taught.",
  paragraphs: [
    "We build one platform where opportunities are presented plainly: what the market is, how it behaves, what it can cost you, and what it asks of your time horizon. No pressure, no jargon for its own sake.",
    "We serve individuals building long-term positions and those who want a clearer view of what they already hold. The same information, tools and support are available whatever the size of the account.",
  ],
  pillars: [
    {
      title: "Clarity first",
      body: "Every opportunity carries its context — market behaviour, horizon and risk — before any call to action.",
    },
    {
      title: "Structured, not speculative",
      body: "Defined products with stated terms, rather than open-ended promises about outcomes.",
    },
    {
      title: "Built for the long view",
      body: "Tools that reward patience and review, designed for portfolios measured in years.",
    },
  ],
  cta: { label: "Learn more about Realokem", href: "/about" },
} as const;

/* -------------------------------------------------------------------------- */
/* Investment opportunities                                                    */
/* -------------------------------------------------------------------------- */

export type Opportunity = {
  id: string;
  name: string;
  icon:
    | "forex"
    | "crypto"
    | "equities"
    | "commodities"
    | "realEstate"
    | "energy"
    | "agriculture";
  summary: string;
  context: string;
  horizon: string;
  volatility: "Lower" | "Moderate" | "Higher";
  /** Card header image. Decorative — the card never depends on it to read. */
  image: string;
  imageAlt: string;
};

export const opportunities: Opportunity[] = [
  {
    id: "forex",
    name: "Foreign exchange",
    icon: "forex",
    summary:
      "Currency pairs traded across the world's most liquid market, open around the clock on weekdays.",
    context:
      "Prices respond quickly to interest-rate decisions and economic data. Positions can move sharply in short periods.",
    horizon: "Short to medium",
    volatility: "Higher",
    image: "/media/market-forex.jpg",
    imageAlt:
      "Candlestick price bars and stacked coins on a dark blue ground.",
  },
  {
    id: "crypto",
    name: "Digital assets",
    icon: "crypto",
    summary:
      "Exposure to established cryptocurrencies and the infrastructure being built around them.",
    context:
      "An emerging asset class with wide price swings and an evolving regulatory picture across jurisdictions.",
    horizon: "Medium to long",
    volatility: "Higher",
    image: "/media/market-crypto.jpg",
    imageAlt:
      "A globe encircled by gold coins against a dark ground.",
  },
  {
    id: "equities",
    name: "Equities",
    icon: "equities",
    summary:
      "Shares in listed companies across developed and emerging markets, held for growth over time.",
    context:
      "Returns follow company performance and market sentiment. Values fall as well as rise.",
    horizon: "Long",
    volatility: "Moderate",
    image: "/media/market-equities.jpg",
    imageAlt:
      "A laptop showing a price chart, photographed over the shoulder.",
  },
  {
    id: "commodities",
    name: "Commodities",
    icon: "commodities",
    summary:
      "Metals, energy and soft commodities that behave differently from financial assets.",
    context:
      "Driven by physical supply and demand, weather and geopolitics — often uncorrelated with equity markets.",
    horizon: "Medium",
    volatility: "Moderate",
    image: "/media/market-commodities.jpg",
    imageAlt:
      "Stacked coins beside abstract market icons on a dark ground.",
  },
  {
    id: "real-estate",
    name: "Real estate",
    icon: "realEstate",
    summary:
      "Property-backed positions oriented toward income and capital preservation over long periods.",
    context:
      "Less liquid than listed markets. Sensitive to interest rates and local economic conditions.",
    horizon: "Long",
    volatility: "Lower",
    image: "/media/market-real-estate.jpg",
    imageAlt:
      "A hand reaching toward a ring of property and security icons.",
  },
  {
    id: "energy",
    name: "Energy",
    icon: "energy",
    summary:
      "Conventional and renewable energy exposure as global generation capacity is rebuilt.",
    context:
      "Long capital cycles and policy dependence. Sentiment can shift faster than the underlying assets.",
    horizon: "Medium to long",
    volatility: "Moderate",
    image: "/media/market-energy.jpg",
    imageAlt:
      "An upward arrow arcing over an illuminated city skyline.",
  },
  {
    id: "agriculture",
    name: "Agriculture",
    icon: "agriculture",
    summary:
      "Agricultural production and supply-chain exposure tied to food demand that does not pause with markets.",
    context:
      "Seasonal by nature. Yields and prices are affected by weather, input costs and trade policy.",
    horizon: "Medium to long",
    volatility: "Moderate",
    image: "/media/market-agriculture.jpg",
    imageAlt:
      "Seedlings growing from stacked coins at sunrise.",
  },
];

export const opportunitiesMeta = {
  eyebrow: "Investment opportunities",
  headline: "Markets worth understanding before you enter them.",
  body:
    "Each market below carries its own behaviour, horizon and risk. Availability of individual markets is confirmed by Realokem when your account is opened.",
  disclosure:
    "Market descriptions are general information, not investment advice or a recommendation to buy or sell any asset.",
} as const;

/* -------------------------------------------------------------------------- */
/* Why Realokem                                                                */
/* -------------------------------------------------------------------------- */

export const whyRealokem = {
  eyebrow: "Why Realokem",
  headline: "Built on the things that are easy to promise and hard to do.",
  body:
    "Five commitments that shape how the platform is designed and how we work with the people who use it.",
  pillars: [
    {
      index: "01",
      title: "Security",
      body:
        "Client accounts and information are protected with encryption in transit, protected authentication and access controls appropriate to a financial platform.",
    },
    {
      index: "02",
      title: "Transparency",
      body:
        "Costs, terms, conditions and risks are stated in plain language, in the same place you make the decision — not buried in a footnote.",
    },
    {
      index: "03",
      title: "Professional approach",
      body:
        "Structured investment products with defined parameters, so you know what you are entering and on what basis it can be exited.",
    },
    {
      index: "04",
      title: "Accessibility",
      body:
        "An interface that makes positions, activity and allocation legible at a glance, on a phone as readily as on a desk.",
    },
    {
      index: "05",
      title: "Support",
      body:
        "Responsive assistance from people who can answer account and platform questions directly.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* How it works                                                                */
/* -------------------------------------------------------------------------- */

export const howItWorks = {
  eyebrow: "How it works",
  headline: "Four steps from account to portfolio.",
  steps: [
    {
      index: "01",
      title: "Create your account",
      body:
        "Register securely and complete the verification your account requires before it is activated.",
    },
    {
      index: "02",
      title: "Fund your account",
      body:
        "Choose from the funding methods available to you. Cleared funds appear in your available balance.",
    },
    {
      index: "03",
      title: "Choose your investment",
      body:
        "Review the markets and plans on offer, and select according to your goals, horizon and tolerance for risk.",
    },
    {
      index: "04",
      title: "Monitor your portfolio",
      body:
        "Track value, allocation and account activity in one place, and adjust as your circumstances change.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Investment plans — all commercial terms are Realokem's to confirm.          */
/* -------------------------------------------------------------------------- */

export type Plan = {
  id: string;
  name: string;
  positioning: string;
  featured?: boolean;
  /** Commercial terms. `null` renders as a marked placeholder slot. */
  minimum: Placeholder<string>;
  maximum: Placeholder<string>;
  duration: Placeholder<string>;
  expectedReturn: Placeholder<string>;
  fees: Placeholder<string>;
  conditions: string[];
};

export const plans: Plan[] = [
  {
    id: "foundation",
    name: "Foundation",
    positioning: "A first structured position, kept deliberately simple.",
    minimum: null,
    maximum: null,
    duration: null,
    expectedReturn: null,
    fees: null,
    conditions: [
      "Single market selection",
      "Standard portfolio reporting",
      "Email support",
    ],
  },
  {
    id: "core",
    name: "Core",
    positioning: "Diversified allocation for a portfolio being built in earnest.",
    featured: true,
    minimum: null,
    maximum: null,
    duration: null,
    expectedReturn: null,
    fees: null,
    conditions: [
      "Multi-market allocation",
      "Full portfolio analytics",
      "Priority support",
      "Allocation review on request",
    ],
  },
  {
    id: "private",
    name: "Private",
    positioning: "Larger commitments with terms agreed directly.",
    minimum: null,
    maximum: null,
    duration: null,
    expectedReturn: null,
    fees: null,
    conditions: [
      "Custom allocation across all markets",
      "Named point of contact",
      "Terms agreed case by case",
    ],
  },
];

export const plansMeta = {
  eyebrow: "Investment plans",
  headline: "Defined terms, stated before you commit.",
  body:
    "Plan structures are set out below. The commercial figures are configured by Realokem and shown here as marked placeholders until they are confirmed.",
  riskNotice:
    "Investment involves risk. Past performance does not guarantee future results. The value of an investment can fall as well as rise, and you may get back less than you invested.",
} as const;

/* -------------------------------------------------------------------------- */
/* Security                                                                    */
/* -------------------------------------------------------------------------- */

export const security = {
  eyebrow: "Security & trust",
  headline: "Protecting accounts is a design requirement, not a feature.",
  body:
    "The practices below describe how the Realokem platform is built. Any regulatory registration or independent certification is published only once Realokem can evidence it.",
  topics: [
    {
      title: "Account security",
      body: "Protected sign-in with support for additional authentication factors on your account.",
    },
    {
      title: "Data protection",
      body: "Client data is encrypted in transit and access is limited to what a task requires.",
    },
    {
      title: "Transaction integrity",
      body: "Funding and withdrawal instructions are confirmed and recorded against your account.",
    },
    {
      title: "Privacy",
      body: "Personal information is handled according to the published privacy policy.",
    },
    {
      title: "Monitoring",
      body: "Account and platform activity is monitored so unusual behaviour can be investigated.",
    },
    {
      title: "Session control",
      body: "You can review account activity and end sessions from your dashboard.",
    },
  ],
  /** Populate only with registrations Realokem can evidence. */
  regulatory: null as Placeholder<{ authority: string; reference: string }>,
  links: [
    { label: "Privacy policy", href: "/legal/privacy" },
    { label: "Terms & conditions", href: "/legal/terms" },
    { label: "Risk disclosure", href: "/legal/risk-disclosure" },
    { label: "Compliance", href: "/legal/compliance" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Testimonials — placeholders until Realokem supplies real, consented quotes. */
/* -------------------------------------------------------------------------- */

export type Testimonial = {
  id: string;
  quote: Placeholder<string>;
  name: Placeholder<string>;
  location: Placeholder<string>;
  context: string;
  /**
   * Stand-in portrait. NOT a Realokem client — the card says so on its face.
   * Replace alongside `quote` and `name` when real, consented material lands.
   */
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: null,
    name: null,
    location: null,
    context: "Long-term portfolio",
    avatar: "/media/avatar-3.jpg",
  },
  {
    id: "t2",
    quote: null,
    name: null,
    location: null,
    context: "First-time investor",
    avatar: "/media/avatar-2.jpg",
  },
  {
    id: "t3",
    quote: null,
    name: null,
    location: null,
    context: "Multi-market allocation",
    avatar: "/media/avatar-1.jpg",
  },
];

export const testimonialsMeta = {
  eyebrow: "Client voices",
  headline: "Reserved for the people who actually use Realokem.",
  body:
    "We will not write testimonials on our clients' behalf. These slots are held for genuine, consented quotes supplied by Realokem clients.",
} as const;

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

export const faq = {
  eyebrow: "Questions",
  headline: "What people ask before they open an account.",
  items: [
    {
      q: "What is Realokem?",
      a: "Realokem is an investment platform. It gives individuals structured access to a range of global markets, presents the terms and risks of each opportunity clearly, and provides tools to fund an account, allocate capital and monitor a portfolio in one place.",
    },
    {
      q: "How do I create an account?",
      a: "Registration starts from any 'Get started' link on this site. You provide your details, confirm your email address and complete the identity verification your account requires. Your account is activated once verification is complete.",
    },
    {
      q: "How do I fund my account?",
      a: "Funding methods available to you are shown in your dashboard once your account is active. Funds are credited to your available balance when they clear, and every funding instruction is recorded against your account.",
    },
    {
      q: "What investment options are available?",
      a: "The markets described on this page — foreign exchange, digital assets, equities, commodities, real estate, energy and agriculture — together with the plan structures set out in the plans section. The markets and plans available to your specific account are confirmed by Realokem when it is opened.",
    },
    {
      q: "How do withdrawals work?",
      a: "Withdrawals are requested from your dashboard against your available balance. Any notice period or condition attached to a particular plan is stated in that plan's terms before you commit to it, and processing times are confirmed by Realokem.",
    },
    {
      q: "Are there fees?",
      a: "Any fee that applies to a plan or transaction is stated in that plan's terms and in the terms and conditions before you proceed. Realokem confirms the current fee schedule; nothing is charged that has not been disclosed to you in advance.",
    },
    {
      q: "How is my account protected?",
      a: "Access is protected by encrypted connections and authentication controls, with support for additional factors on your account. Client data is encrypted in transit, access is limited to what a task requires, and account activity is monitored so unusual behaviour can be investigated.",
    },
    {
      q: "What are the risks?",
      a: "All investment carries risk, including the possible loss of some or all of the capital you invest. Values fall as well as rise, past performance does not guarantee future results, and some markets are considerably more volatile or less liquid than others. The risk disclosure sets this out in full and is worth reading before you invest.",
    },
    {
      q: "How can I contact support?",
      a: "Through the contact page on this site, or from within your dashboard once your account is active. Realokem's published contact details and support hours appear in the footer of every page.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Final CTA                                                                   */
/* -------------------------------------------------------------------------- */

export const finalCta = {
  headline: "Your financial journey starts here.",
  body:
    "Open a Realokem account, review the opportunities available to you, and invest on terms you have read and understood.",
  primary: { label: "Create your account", href: "/get-started" },
  secondary: { label: "Contact Realokem", href: "/contact" },
} as const;

/* -------------------------------------------------------------------------- */
/* Contact & footer — every field below is Realokem's to supply.               */
/* -------------------------------------------------------------------------- */

export const contact = {
  email: null as Placeholder<string>,
  phone: null as Placeholder<string>,
  address: null as Placeholder<string[]>,
  hours: null as Placeholder<string>,
  social: [
    { label: "LinkedIn", href: null as Placeholder<string> },
    { label: "X", href: null as Placeholder<string> },
    { label: "Instagram", href: null as Placeholder<string> },
  ],
} as const;

export const footerNav = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Investment opportunities", href: "/#investments" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Dashboard", href: "/#dashboard" },
      { label: "Investment plans", href: "/#plans" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms & conditions", href: "/legal/terms" },
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Risk disclosure", href: "/legal/risk-disclosure" },
      { label: "Compliance", href: "/legal/compliance" },
    ],
  },
] as const;

export const legalNotice =
  "Investment involves risk, including the possible loss of capital. Past performance does not guarantee future results. Nothing on this website constitutes investment advice or a recommendation to buy or sell any asset. Consider your objectives and circumstances, and seek independent advice where appropriate.";
