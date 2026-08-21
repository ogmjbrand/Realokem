import Link from "next/link";
import { Placeholder, PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dealRoom, trustWall } from "@/content/deals";
import { security } from "@/content/site";

/**
 * The section that answers "why should I hand you money", given its own
 * field rather than a line in the footer.
 *
 * Set as an indexed ledger, not a grid of icon cards: on a phone each entry
 * is a full-width row with its own rule, which reads as a document rather
 * than a feature list.
 */
export function TrustWall() {
  return (
    <section id="trust" className="section-y bg-paper-50">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={trustWall.eyebrow}
              headline={trustWall.headline}
              body={trustWall.body}
            />

            <Reveal delay={3}>
              <div className="mt-8 rounded-lg border border-ink-900/12 bg-paper-100 p-5">
                <h3 className="label-caps text-ink-400">Regulatory status</h3>
                {security.regulatory ? (
                  <p className="mt-3 text-sm text-ink-900">
                    {security.regulatory.authority} &middot;{" "}
                    <span data-numeric>{security.regulatory.reference}</span>
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    <Placeholder label="Authority & reference number" />
                    <PlaceholderNote>
                      No licence or registration is displayed until Realokem
                      supplies documentation that can be checked independently.
                    </PlaceholderNote>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={4}>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                {security.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-sm text-teal-700 underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <ol className="lg:col-span-6 lg:col-start-7">
            {trustWall.pillars.map((p, i) => (
              <Reveal
                as="li"
                key={p.index}
                delay={i}
                className="border-t border-ink-900/12 py-6 first:border-t-0 first:pt-0 sm:py-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    data-numeric
                    aria-hidden="true"
                    className="font-mono text-[0.6875rem] text-ink-400"
                  >
                    {p.index}
                  </span>
                  <span className="label-caps text-teal-700">{p.detail}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-ink-900 sm:text-[1.75rem]">
                  {p.title}
                </h3>
                <p className="mt-2.5 max-w-[52ch] leading-relaxed text-ink-500">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Deal room */}
        <Reveal>
          <div className="mt-14 border-t border-ink-900/12 pt-10 lg:mt-20">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="label-caps text-teal-700">{dealRoom.eyebrow}</p>
                <h3 className="mt-4 font-display text-display-3 text-ink-900">
                  {dealRoom.headline}
                </h3>
                <p className="mt-4 max-w-[46ch] leading-relaxed text-ink-500">
                  {dealRoom.body}
                </p>
                <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-400">
                  {dealRoom.note}
                </p>
              </div>

              <ul className="grid gap-px self-start bg-ink-900/12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
                {dealRoom.documents.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-3 bg-paper-50 px-4 py-4 text-[0.9375rem] text-ink-700"
                  >
                    <DocGlyph />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DocGlyph() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-ink-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    >
      <path d="M3.5 1.5h6L12.5 4.5v10h-9v-13Z" strokeLinejoin="miter" />
      <path d="M9.5 1.5v3h3" />
    </svg>
  );
}
