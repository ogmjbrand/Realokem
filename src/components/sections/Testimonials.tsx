import Image from "next/image";
import { Placeholder, PlaceholderNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials, testimonialsMeta } from "@/content/site";

/**
 * Held open on purpose. Writing plausible-sounding client quotes for a
 * financial platform would be a fabrication, so the section ships as three
 * clearly marked empty slots waiting for real, consented material.
 */
export function Testimonials() {
  return (
    <section id="testimonials" className="section-y bg-paper-100">
      <div className="container-page">
        <SectionHeading
          eyebrow={testimonialsMeta.eyebrow}
          headline={testimonialsMeta.headline}
          body={testimonialsMeta.body}
          className="max-w-3xl"
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              as="li"
              key={t.id}
              delay={i}
              className="flex h-full flex-col rounded-lg border border-dashed border-ink-900/20 bg-paper-50 p-5 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <QuoteGlyph />
                <span className="label-caps rounded-xs border border-gold-500/35 bg-gold-500/[0.08] px-2 py-1.5 text-gold-700">
                  Awaiting client quote
                </span>
              </div>

              <blockquote className="mt-6 flex-1">
                {t.quote ? (
                  <p className="text-lead text-ink-700">&ldquo;{t.quote}&rdquo;</p>
                ) : (
                  <p className="text-[0.9375rem] leading-relaxed text-ink-400">
                    This slot is reserved for a verified testimonial from a
                    Realokem client who has agreed to be quoted.
                  </p>
                )}
              </blockquote>

              <footer className="mt-7 flex items-center gap-3 border-t border-ink-900/10 pt-5">
                <Image
                  src={t.avatar}
                  alt=""
                  aria-hidden="true"
                  width={160}
                  height={160}
                  sizes="48px"
                  className="h-12 w-12 shrink-0 rounded-full border border-dashed border-ink-900/25 object-cover grayscale"
                />
                <div className="min-w-0">
                  {t.name ? (
                    <p className="text-sm font-medium text-ink-900">{t.name}</p>
                  ) : (
                    <Placeholder label="Client name" />
                  )}
                  <p className="mt-1.5 text-[0.75rem] text-ink-400">
                    {t.location ?? "Location"} &middot; {t.context}
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-ink-400">
                    Stand-in portrait &mdash; not a Realokem client.
                  </p>
                </div>
              </footer>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <PlaceholderNote className="mt-8 max-w-[76ch]">
            Testimonials are published only with the client&rsquo;s written
            consent, attributed accurately, and never edited to imply a return
            that was not achieved.
          </PlaceholderNote>
        </Reveal>
      </div>
    </section>
  );
}

function QuoteGlyph() {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className="h-5 w-7 text-ink-900/15"
      fill="currentColor"
    >
      <path d="M0 20V10.4C0 4.9 3.4 1 8.7 0l1 2.4C6.6 3.6 5 5.6 5 8.2h4.4V20H0Zm17.6 0V10.4C17.6 4.9 21 1 26.3 0l1 2.4c-3.1 1.2-4.7 3.2-4.7 5.8H27V20h-9.4Z" />
    </svg>
  );
}
