"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { BrandRule } from "@/components/brand/BrandRule";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { platformStats, positioning } from "@/content/deals";
import { EASE_OUT } from "@/lib/motion";

/**
 * The opening statement, composed for a phone and enhanced upward.
 *
 * Three stacked words carry it — set large enough to dominate a 320px screen
 * without a supporting graphic, because on a phone there is no room for a
 * headline and a hero visual to share attention. The footage is a field
 * behind them, not a companion image. The stat row is the proof, and it
 * reads as a ruled ledger rather than four cards.
 */
export function CapitalHero() {
  const reduced = useReducedMotion();
  const enter = (i: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay: 0.07 * i, ease: EASE_OUT },
        };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-ink-950 text-paper-50 lg:min-h-screen"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <BackgroundVideo
          src="/media/hero-background.mp4"
          poster="/media/hero-background-poster.jpg"
          className="absolute inset-0 opacity-55 lg:opacity-70"
        />
        {/* The copy sits low, so the veil is heaviest at the bottom. */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/82 to-ink-950/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-transparent to-transparent lg:from-ink-950/70" />
      </div>

      <div className="container-page pb-10 pt-28 sm:pb-14 lg:pb-16 lg:pt-40">
        <motion.p
          {...enter(0)}
          className="label-caps flex items-center gap-3 text-gold-400"
        >
          <BrandRule tone="dark" className="w-9" />
          {positioning.eyebrow}
        </motion.p>

        <h1 className="mt-7 font-display text-display-1 lg:max-w-[16ch]">
          {positioning.headline.map((line, i) => (
            <motion.span key={line} {...enter(1 + i)} className="block">
              {i === 2 ? (
                <span className="italic text-gold-400">{line}</span>
              ) : (
                line
              )}
            </motion.span>
          ))}
        </h1>

        <motion.p
          {...enter(4)}
          className="mt-6 max-w-[46ch] text-lead text-ink-200"
        >
          {positioning.body}
        </motion.p>

        <motion.div
          {...enter(5)}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <ButtonLink href={positioning.primaryCta.href} size="lg">
            {positioning.primaryCta.label}
            <ArrowGlyph />
          </ButtonLink>
          <ButtonLink
            href={positioning.secondaryCta.href}
            size="lg"
            variant="onDark"
          >
            {positioning.secondaryCta.label}
          </ButtonLink>
        </motion.div>
      </div>

      {/* The ledger. Two columns on a phone, four in a single rule once there
          is width — never four cards. */}
      <motion.dl
        {...enter(6)}
        className="container-page grid grid-cols-2 gap-px border-t border-paper-50/12 bg-paper-50/10 sm:grid-cols-4"
      >
        {platformStats.map((s) => (
          <div key={s.label} className="bg-ink-950 px-1 py-5 sm:px-2 sm:py-6">
            <dt className="label-caps text-ink-350">
              {s.label}
              {s.asterisk ? <span aria-hidden="true"> *</span> : null}
            </dt>
            <dd
              data-numeric
              className="mt-2.5 font-display text-2xl leading-none text-paper-50 sm:text-3xl"
            >
              {s.value}
            </dd>
          </div>
        ))}
      </motion.dl>

      <p className="container-page border-t border-paper-50/12 bg-ink-950 py-3 text-[0.6875rem] leading-relaxed text-ink-350">
        <span aria-hidden="true">* </span>
        Target yield is a projection, not a guarantee. Capital is at risk.
        Figures supplied by Realokem and pending independent verification.
      </p>
    </section>
  );
}
