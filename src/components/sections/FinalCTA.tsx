import { SectionTexture } from "@/components/ui/SectionTexture";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { finalCta, legalNotice } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-paper-50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <SectionTexture src="/media/cta-backdrop.jpg" opacity="opacity-[0.10]" />
        <div className="grid-field absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[64rem] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,var(--color-emerald-800)_0%,transparent_64%)] opacity-45 blur-[80px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-400/35 to-transparent" />
      </div>

      <div className="container-page section-y">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="font-display text-display-2 text-paper-50">
              {finalCta.headline}
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mx-auto mt-6 max-w-[52ch] text-lead text-ink-300">
              {finalCta.body}
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={finalCta.primary.href} size="lg">
                {finalCta.primary.label}
                <ArrowGlyph />
              </ButtonLink>
              <ButtonLink href={finalCta.secondary.href} size="lg" variant="onDark">
                {finalCta.secondary.label}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={3}>
            <p className="mx-auto mt-10 max-w-[70ch] text-[0.75rem] leading-relaxed text-ink-350">
              {legalNotice}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
