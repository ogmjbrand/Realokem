import type { Metadata } from "next";
import { CapitalHero } from "@/components/sections/CapitalHero";
import { FundingAndReferral } from "@/components/sections/FundingAndReferral";
import { InvestmentPlans } from "@/components/sections/InvestmentPlans";
import { DealTerminal } from "@/components/sections/DealTerminal";
import { ReturnCalculator } from "@/components/sections/ReturnCalculator";
import { TrustWall } from "@/components/sections/TrustWall";
import { TrustBar } from "@/components/sections/TrustBar";
import { About } from "@/components/sections/About";
import { WhyRealokem } from "@/components/sections/WhyRealokem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { Performance } from "@/components/sections/Performance";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { faq, site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.name} — Invest across global markets`,
  description: site.description,
  alternates: { canonical: "/" },
};

/**
 * Structured data is limited to what the site actually states: the
 * organisation and the published FAQ. No ratings, no founding date, no
 * address and no claims that cannot be evidenced.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}#organization`,
      name: site.name,
      url: site.url,
      description: site.description,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}#organization` },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}#faq`,
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, author-controlled content — no user input reaches this string.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CapitalHero />
      <TrustBar />
      <DealTerminal />
      <ReturnCalculator />
      <About />
      <HowItWorks />
      <InvestmentPlans />
      <DashboardPreview />
      <FundingAndReferral />
      <TrustWall />
      <Performance />
      <WhyRealokem />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
