/**
 * Legal pages.
 *
 * These documents are structural drafts, not legal advice, and every page
 * carries a banner saying so. The headings and clause structure are complete
 * so Realokem's counsel can review and complete them; nothing here asserts a
 * licence, jurisdiction, guarantee or regulatory status that has not been
 * verified.
 */

export type LegalSection = { heading: string; paragraphs: string[] };

export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  sections: LegalSection[];
};

const COUNSEL_NOTE =
  "This document is a structural draft prepared for review. It must be completed and approved by Realokem's legal counsel, and the jurisdiction, governing law and any regulatory disclosures inserted, before the site goes live.";

export const legalNoteForCounsel = COUNSEL_NOTE;

export const legalDocs: Record<string, LegalDoc> = {
  terms: {
    slug: "terms",
    title: "Terms & conditions",
    description:
      "The terms governing use of the Realokem website and platform, the relationship between Realokem and account holders, and the basis on which investments are made.",
    summary:
      "These terms set out how the Realokem platform may be used, what Realokem undertakes to do, and what is expected of account holders.",
    sections: [
      {
        heading: "1. About these terms",
        paragraphs: [
          "These terms govern access to and use of the Realokem website and the Realokem investment platform. By opening an account or using the platform, you agree to be bound by them.",
          "Realokem's registered entity name, place of incorporation, registered address and governing jurisdiction are to be inserted here by Realokem before publication.",
        ],
      },
      {
        heading: "2. Eligibility and account opening",
        paragraphs: [
          "You must be of legal age in your jurisdiction and legally permitted to enter into an investment agreement in order to open an account.",
          "Accounts are activated only after identity verification is complete. Realokem may decline an application, or suspend an account, where verification cannot be completed or where it is required to do so by applicable law.",
          "You are responsible for the accuracy of the information you provide and for keeping it current.",
        ],
      },
      {
        heading: "3. Your account",
        paragraphs: [
          "You are responsible for keeping your credentials confidential and for activity carried out under your account. Notify Realokem promptly if you believe your account has been accessed without your authorisation.",
          "Realokem will never ask you to disclose your password. Requests to do so should be reported rather than answered.",
        ],
      },
      {
        heading: "4. Funding, allocation and withdrawal",
        paragraphs: [
          "Available funding and withdrawal methods, processing times, any minimum or maximum amounts, and any applicable notice periods are set out on the platform and confirmed by Realokem.",
          "Funds are credited to your available balance when cleared. Allocation to an investment is made on your instruction and on the terms shown for that investment at the time you commit.",
        ],
      },
      {
        heading: "5. Investment terms and risk",
        paragraphs: [
          "Each investment plan carries its own minimum, duration, fees and conditions, which are shown before you commit and form part of the agreement between you and Realokem.",
          "Investment involves risk, including the possible loss of some or all of the capital invested. Past performance does not guarantee future results. Realokem does not guarantee any return, and nothing on the platform should be read as such a guarantee.",
          "Nothing on the platform constitutes investment, tax or legal advice, or a personal recommendation.",
        ],
      },
      {
        heading: "6. Fees and costs",
        paragraphs: [
          "Any fee that applies to a plan, transaction or account is disclosed before it is incurred. The current fee schedule is published by Realokem and forms part of these terms.",
        ],
      },
      {
        heading: "7. Availability and changes to the service",
        paragraphs: [
          "Realokem aims to keep the platform available, but access may be interrupted for maintenance, or by events outside its reasonable control.",
          "Realokem may change the platform, the markets offered, or these terms. Material changes will be notified to account holders, and the date of the current version is shown on this page.",
        ],
      },
      {
        heading: "8. Liability",
        paragraphs: [
          "The limitations and exclusions of liability applying to this agreement are to be drafted by Realokem's legal counsel in line with the governing jurisdiction, and inserted here.",
        ],
      },
      {
        heading: "9. Termination",
        paragraphs: [
          "You may close your account subject to the terms of any investment still running. Realokem may suspend or close an account where these terms are breached or where required by law.",
        ],
      },
      {
        heading: "10. Governing law and disputes",
        paragraphs: [
          "The governing law, jurisdiction and dispute-resolution route applicable to this agreement are to be inserted by Realokem's legal counsel.",
        ],
      },
      {
        heading: "11. Contact",
        paragraphs: [
          "Questions about these terms should be sent to the contact address published in the footer of this site.",
        ],
      },
    ],
  },

  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    description:
      "How Realokem collects, uses, stores and protects personal information, and the rights available to individuals over their data.",
    summary:
      "This policy explains what personal information Realokem collects, why it is collected, how long it is kept and what rights you have over it.",
    sections: [
      {
        heading: "1. Who is responsible for your data",
        paragraphs: [
          "The data controller for information collected through this site and the Realokem platform is to be identified here, together with its registered address and the contact point for privacy enquiries.",
        ],
      },
      {
        heading: "2. Information we collect",
        paragraphs: [
          "Information you provide: name, contact details, country of residence and the identity documentation required to verify an account.",
          "Information generated by your use of the platform: account activity, funding and withdrawal instructions, investment allocations, and technical data such as device and browser information.",
        ],
      },
      {
        heading: "3. Why we use it",
        paragraphs: [
          "To open and administer your account, to verify identity as required by applicable law, to process funding and withdrawal instructions, to provide portfolio information, to communicate with you about your account, and to detect and investigate unusual activity.",
          "The lawful bases relied on for each purpose are to be confirmed by Realokem's legal counsel and set out here.",
        ],
      },
      {
        heading: "4. Sharing",
        paragraphs: [
          "Personal information is shared only with service providers acting on Realokem's instructions, and where disclosure is required by law or by a competent authority. Realokem does not sell personal information.",
          "The categories of processor used, and any transfer of data outside your jurisdiction together with the safeguards applied, are to be listed here.",
        ],
      },
      {
        heading: "5. Retention",
        paragraphs: [
          "Information is kept for as long as your account is open and thereafter for the period required by applicable financial-services and anti-money-laundering legislation. The specific retention periods are to be confirmed by Realokem.",
        ],
      },
      {
        heading: "6. Security",
        paragraphs: [
          "Client data is encrypted in transit, access is limited to what a task requires, and account activity is monitored so that unusual behaviour can be investigated. No system can be guaranteed entirely secure, and you should protect your own credentials accordingly.",
        ],
      },
      {
        heading: "7. Your rights",
        paragraphs: [
          "Depending on your jurisdiction you may have rights of access, correction, deletion, restriction, portability and objection, and a right to complain to a supervisory authority. The applicable rights and the route for exercising them are to be completed by Realokem's counsel.",
        ],
      },
      {
        heading: "8. Cookies",
        paragraphs: [
          "This website uses only the cookies necessary to operate it. If analytics or marketing cookies are introduced, this section will describe them and the consent mechanism used.",
        ],
      },
      {
        heading: "9. Changes and contact",
        paragraphs: [
          "Material changes to this policy will be notified to account holders. Privacy enquiries should be sent to the contact address published in the footer of this site.",
        ],
      },
    ],
  },

  "risk-disclosure": {
    slug: "risk-disclosure",
    title: "Risk disclosure",
    description:
      "The risks of investing through Realokem, including the possible loss of capital, market volatility, liquidity and the limits of past performance.",
    summary:
      "Read this before investing. It describes the risks that apply to every investment made through Realokem, and the specific risks attached to particular markets.",
    sections: [
      {
        heading: "1. Capital is at risk",
        paragraphs: [
          "All investment carries risk. The value of an investment can fall as well as rise, and you may get back less than you invested — in some circumstances, nothing at all. Only invest capital you can afford to lose.",
        ],
      },
      {
        heading: "2. Past performance is not a guide",
        paragraphs: [
          "Past performance does not guarantee future results. Historical figures, sample portfolios and illustrative charts shown anywhere on this site are demonstrations of the interface and must not be read as an indication of what any account will achieve.",
        ],
      },
      {
        heading: "3. No guaranteed returns",
        paragraphs: [
          "Realokem does not guarantee any return, income or profit on any investment. Any figure describing a return is either a documented characteristic of a specific product, stated as such in that product's terms, or it is not a figure Realokem stands behind.",
        ],
      },
      {
        heading: "4. Market risk",
        paragraphs: [
          "Prices are affected by economic conditions, interest rates, currency movements, policy decisions, geopolitical events and market sentiment. These can move sharply and without warning.",
        ],
      },
      {
        heading: "5. Volatility and market-specific risk",
        paragraphs: [
          "Foreign exchange and digital assets can move substantially over short periods. Digital assets in particular are an emerging asset class subject to an evolving regulatory picture across jurisdictions.",
          "Commodities and agriculture are exposed to physical supply, weather and trade policy. Energy carries long capital cycles and policy dependence. Real estate is less liquid than listed markets and is sensitive to interest rates and local conditions.",
        ],
      },
      {
        heading: "6. Liquidity risk",
        paragraphs: [
          "Some investments cannot be exited immediately. Where a plan carries a fixed duration or a notice period, that condition is stated in its terms and should be considered before you commit.",
        ],
      },
      {
        heading: "7. Currency risk",
        paragraphs: [
          "Where an investment is denominated in a currency other than your own, movements in the exchange rate will affect its value independently of the underlying asset.",
        ],
      },
      {
        heading: "8. Concentration",
        paragraphs: [
          "Holding a large proportion of a portfolio in a single market increases exposure to that market's behaviour. Diversification reduces, but does not remove, risk.",
        ],
      },
      {
        heading: "9. No advice",
        paragraphs: [
          "Nothing on this platform constitutes investment, tax or legal advice, or a personal recommendation. Consider your own objectives, circumstances and horizon, and seek independent advice where appropriate.",
        ],
      },
    ],
  },

  compliance: {
    slug: "compliance",
    title: "Compliance",
    description:
      "Realokem's approach to regulatory compliance, identity verification, anti-money-laundering obligations and complaints.",
    summary:
      "This page describes how Realokem approaches its compliance obligations. Specific registrations are published only where they can be evidenced.",
    sections: [
      {
        heading: "1. Regulatory status",
        paragraphs: [
          "Realokem publishes a licence, registration or authorisation only where it holds documentation that can be independently verified. Where this page shows no registration, none has yet been supplied for publication — it should not be inferred that one exists.",
          "Once confirmed, the supervising authority, the reference number and the scope of the permission will be stated here and in the footer of every page.",
        ],
      },
      {
        heading: "2. Identity verification",
        paragraphs: [
          "Accounts are activated only after identity verification is complete. Realokem may request additional documentation at any time where required by applicable law, and may restrict an account until it is provided.",
        ],
      },
      {
        heading: "3. Anti-money-laundering and sanctions",
        paragraphs: [
          "Realokem operates policies designed to prevent the platform being used for money laundering, terrorist financing or sanctions evasion, including customer due diligence, ongoing monitoring and the reporting of suspicious activity where the law requires it.",
          "The specific legislative framework applying to Realokem is to be inserted once the governing jurisdiction is confirmed.",
        ],
      },
      {
        heading: "4. Conflicts of interest",
        paragraphs: [
          "Realokem's policy for identifying, preventing and disclosing conflicts of interest is to be completed by its compliance function and summarised here.",
        ],
      },
      {
        heading: "5. Client communications",
        paragraphs: [
          "Marketing and platform communications are intended to be fair, clear and not misleading. Where a statement cannot be evidenced, it is not made. Any figure describing performance is labelled with its source and its basis.",
        ],
      },
      {
        heading: "6. Complaints",
        paragraphs: [
          "Complaints should be sent to the contact address published in the footer of this site. Realokem's complaints procedure, its response times and any external route of escalation available to clients are to be set out here.",
        ],
      },
    ],
  },
};

export const legalOrder = ["terms", "privacy", "risk-disclosure", "compliance"] as const;
