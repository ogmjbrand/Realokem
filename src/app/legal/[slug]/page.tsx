import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { legalDocs, legalNoteForCounsel, legalOrder } from "@/content/legal";
import { cx } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const doc = legalDocs[slug];
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

export default async function LegalPage({ params }: Params) {
  const { slug } = await params;
  const doc = legalDocs[slug];
  if (!doc) notFound();

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={doc.title}
        lead={doc.summary}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: doc.title, href: `/legal/${doc.slug}` },
        ]}
      />

      <section className="grain section-y bg-paper-50">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Contents */}
            <nav
              aria-label="Legal documents"
              className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start"
            >
              <h2 className="label-caps text-ink-400">Documents</h2>
              <ul className="mt-4 space-y-1">
                {legalOrder.map((s) => {
                  const active = s === doc.slug;
                  return (
                    <li key={s}>
                      <Link
                        href={`/legal/${s}`}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "flex min-h-10 items-center border-l-2 pl-3 text-[0.875rem] transition-colors",
                          active
                            ? "border-emerald-600 font-medium text-ink-900"
                            : "border-ink-900/12 text-ink-500 hover:border-ink-900/35 hover:text-ink-900",
                        )}
                      >
                        {legalDocs[s].title}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <h2 className="label-caps mt-10 text-ink-400">On this page</h2>
              <ul className="mt-4 space-y-1">
                {doc.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a
                      href={`#clause-${i + 1}`}
                      className="flex min-h-9 items-center text-[0.8125rem] leading-snug text-ink-500 transition-colors hover:text-ink-900"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Document */}
            <article className="lg:col-span-8 lg:col-start-5">
              <Reveal>
                <div className="rounded-lg border border-brass-500/35 bg-brass-500/[0.07] p-5 sm:p-6">
                  <h2 className="text-[0.9375rem] font-medium text-ink-900">
                    Draft for legal review
                  </h2>
                  <PlaceholderNote className="mt-2.5">
                    {legalNoteForCounsel}
                  </PlaceholderNote>
                </div>
              </Reveal>

              <div className="mt-10 space-y-10">
                {doc.sections.map((section, i) => (
                  <Reveal key={section.heading} delay={Math.min(i, 3)}>
                    <section
                      id={`clause-${i + 1}`}
                      className="scroll-mt-28 border-t border-ink-900/10 pt-8 first:border-0 first:pt-0"
                    >
                      <h2 className="font-display text-2xl text-ink-900">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((p, j) => (
                        <p
                          key={j}
                          className="mt-4 max-w-[68ch] leading-relaxed text-ink-500"
                        >
                          {p}
                        </p>
                      ))}
                    </section>
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <div className="mt-12 flex flex-col gap-3 border-t border-ink-900/10 pt-8 text-[0.8125rem] text-ink-400 sm:flex-row sm:items-center sm:justify-between">
                  <p>
                    Version and effective date to be set by Realokem on
                    publication.
                  </p>
                  <Link
                    href="/contact"
                    className="text-emerald-700 underline underline-offset-4"
                  >
                    Questions about this document
                  </Link>
                </div>
              </Reveal>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
