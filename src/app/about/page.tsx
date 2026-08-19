import type { Metadata } from "next";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, site, whyRealokem } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Realokem is an investment platform built on clear information, defined terms and access to global markets. Read what the company does and how it approaches investing.",
  alternates: { canonical: "/about" },
};

const approach = [
  {
    title: "Information before persuasion",
    body: "Every opportunity is presented with its behaviour, horizon and risk stated alongside it. If a market is volatile, the page says so in the same breath as it describes the upside.",
  },
  {
    title: "Terms that are fixed in writing",
    body: "Minimums, durations, fees and conditions are set out before a commitment is made, and they do not change after the fact.",
  },
  {
    title: "One view of everything you hold",
    body: "Positions, allocation, funding and activity live on one screen, so a portfolio can be reviewed properly rather than pieced together.",
  },
  {
    title: "Support from people",
    body: "Account and platform questions reach someone who can answer them, and who will say plainly when something is outside what we can advise on.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Realokem"
        title="A deliberate approach to putting capital to work."
        lead={about.intro}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      {/* Position */}
      <section className="grain section-y bg-paper-50">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-display text-display-3 text-ink-900">
                What {site.name} does
              </h2>
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i}>
                  <p className="mt-5 max-w-[62ch] text-lead text-ink-500">{p}</p>
                </Reveal>
              ))}
              <Reveal delay={2}>
                <p className="mt-5 max-w-[62ch] text-lead text-ink-500">
                  We do not promise outcomes. Markets do what markets do, and a
                  platform that says otherwise is telling you something it
                  cannot know. What we can control is the quality of the
                  information you make decisions with, and the clarity of the
                  terms you make them under.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal>
                <div className="rounded-lg border border-ink-900/12 bg-paper-100 p-6">
                  <h3 className="label-caps text-emerald-700">Company details</h3>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="text-ink-400">Registered entity</dt>
                      <dd className="mt-1 text-ink-900">
                        {site.legalName ?? "To be supplied by Realokem"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-400">Founded</dt>
                      <dd className="mt-1 text-ink-900">
                        To be supplied by Realokem
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-400">Regulatory status</dt>
                      <dd className="mt-1 text-ink-900">
                        To be supplied by Realokem
                      </dd>
                    </div>
                  </dl>
                  <PlaceholderNote className="mt-6">
                    Company facts are published only once Realokem supplies
                    documentation that can be checked independently.
                  </PlaceholderNote>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section-y bg-paper-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our approach"
            headline="Four commitments that shape the product."
            className="max-w-3xl"
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink-900/12 bg-ink-900/12 sm:grid-cols-2">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i % 2} className="bg-paper-50 p-6 sm:p-8">
                <h3 className="font-display text-2xl text-ink-900">{a.title}</h3>
                <p className="mt-3 max-w-[46ch] leading-relaxed text-ink-500">
                  {a.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision */}
      <section className="section-y relative isolate overflow-hidden bg-ink-950 text-paper-50">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="grid-field absolute inset-0 opacity-50" />
        </div>
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Long-term vision"
                headline="Access, without the asterisks."
                tone="dark"
              />
              <Reveal delay={3}>
                <ButtonLink href="/get-started" className="mt-9">
                  Open an account
                  <ArrowGlyph />
                </ButtonLink>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="text-lead text-ink-300">
                  The long-term aim is straightforward: make participating in
                  global markets a normal, comprehensible thing to do, on terms
                  that survive being read closely.
                </p>
              </Reveal>
              <ol className="mt-10">
                {whyRealokem.pillars.slice(0, 3).map((p, i) => (
                  <Reveal
                    as="li"
                    key={p.index}
                    delay={i}
                    className="border-t border-paper-50/12 py-6 first:border-t-0 first:pt-0"
                  >
                    <h3 className="font-display text-xl text-paper-50">{p.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-300">
                      {p.body}
                    </p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
