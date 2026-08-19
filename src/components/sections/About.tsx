import Image from "next/image";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { about } from "@/content/site";

/**
 * Told as a two-column editorial spread rather than a wall of text: a stated
 * position on the left, three supporting pillars stacked on a ruled column to
 * the right. On mobile the two columns become one uninterrupted reading order.
 */
export function About() {
  return (
    <section id="about" className="grain section-y bg-paper-50">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Statement */}
          <div className="lg:col-span-6 xl:col-span-5">
            <Reveal>
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-display-3 text-ink-900 sm:text-display-2">
                {about.headline}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lead text-ink-700">{about.intro}</p>
            </Reveal>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={3 + i}>
                <p className="mt-5 max-w-[56ch] leading-relaxed text-ink-500">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={5}>
              <ButtonLink href={about.cta.href} variant="secondary" className="mt-9">
                {about.cta.label}
                <ArrowGlyph />
              </ButtonLink>
            </Reveal>
          </div>

          {/* Visual, then pillars hung off a single vertical rule */}
          <div className="lg:col-span-6 lg:col-start-8 xl:col-span-5 xl:col-start-8">
            <Reveal>
              <figure className="relative mb-10 overflow-hidden rounded-lg border border-ink-900/12 bg-ink-950">
                <Image
                  src="/media/about-growth.jpg"
                  alt="A rising bar chart and upward arrow rendered in gold against a dark ground."
                  width={1200}
                  height={960}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="h-auto w-full"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent"
                />
              </figure>
            </Reveal>

            <ol className="relative border-l border-ink-900/12 pl-6 sm:pl-8">
              {about.pillars.map((pillar, i) => (
                <Reveal
                  as="li"
                  key={pillar.title}
                  delay={i + 1}
                  className="relative pb-10 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-2 h-px w-4 bg-emerald-600/50 sm:-left-8 sm:w-6"
                  />
                  <span className="label-caps text-emerald-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 max-w-[46ch] leading-relaxed text-ink-500">
                    {pillar.body}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
