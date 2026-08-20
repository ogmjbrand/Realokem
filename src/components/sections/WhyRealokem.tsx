import { SectionTexture } from "@/components/ui/SectionTexture";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { whyRealokem } from "@/content/site";

/**
 * Deliberately not an icon grid. The five commitments are set as an indexed
 * list with generous rules — closer to a prospectus contents page than a
 * feature matrix — with the heading pinned alongside on wide screens.
 */
export function WhyRealokem() {
  return (
    <section id="why" className="section-y relative isolate overflow-hidden bg-ink-950 text-paper-50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <SectionTexture src="/media/tex-why.jpg" opacity="opacity-[0.06]" />
        <div className="absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,var(--color-emerald-800)_0%,transparent_65%)] opacity-40 blur-[70px]" />
      </div>

      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow tone="dark">{whyRealokem.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-display-3 text-paper-50 sm:text-display-2">
                {whyRealokem.headline}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-[46ch] text-lead text-ink-300">
                {whyRealokem.body}
              </p>
            </Reveal>
          </div>

          <ol className="lg:col-span-6 lg:col-start-7">
            {whyRealokem.pillars.map((p, i) => (
              <Reveal
                as="li"
                key={p.index}
                delay={i}
                className="group border-t border-paper-50/12 py-7 first:border-t-0 first:pt-0 sm:py-8 lg:py-9"
              >
                <div className="flex gap-5 sm:gap-8">
                  <span
                    data-numeric
                    aria-hidden="true"
                    className="font-display text-lg leading-none text-emerald-300/85 transition-colors duration-300 group-hover:text-brass-400 sm:text-xl"
                  >
                    {p.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl text-paper-50 sm:text-[1.75rem]">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-[52ch] leading-relaxed text-ink-300">
                      {p.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
