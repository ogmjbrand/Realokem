"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { BrandRule } from "@/components/brand/BrandRule";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { PerformanceChart } from "@/components/ui/charts";
import { hero } from "@/content/site";
import { DEMO_LABEL, demoPortfolioSeries, demoTicker } from "@/content/demo";
import { EASE_OUT } from "@/lib/motion";
import { cx, formatSignedPct } from "@/lib/utils";

const series = demoPortfolioSeries.map((d) => d.value);

export function Hero() {
  const reduced = useReducedMotion();

  const enter = (i: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: 0.08 * i, ease: EASE_OUT },
        };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-ink-950 text-paper-50"
    >
      {/* Field, back to front: footage, scrims that protect the headline,
          the engineering grid, one low teal wash, a hairline horizon.
          The scrims are not decoration — the footage has bright highlights
          and white text has to clear 4.5:1 over every frame of it. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <BackgroundVideo
          src="/media/hero-background.mp4"
          poster="/media/hero-background-poster.jpg"
          className="absolute inset-0 opacity-60 lg:opacity-80"
        />

        {/* Vertical veil: seats the footage into the section top and bottom. */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/94 via-ink-950/72 to-ink-950/94 lg:from-ink-950/88 lg:via-ink-950/58 lg:to-ink-950/88" />
        {/* Horizontal veil: opaque under the copy on the left, clearing to the
            right so the footage is actually visible next to the panel. */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/72 to-ink-950/28 lg:via-ink-950/62 lg:to-ink-950/12" />

        <div className="grid-field absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-[-18%] h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--color-teal-700)_0%,transparent_62%)] opacity-30 blur-[60px] lg:left-[68%] lg:w-[58rem]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-paper-50/14 to-transparent" />
      </div>

      <div className="container-page pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-28 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-16 xl:gap-20">
          {/* ------------------------------------------------ Copy */}
          <div className="min-w-0 max-w-2xl">
            <motion.p
              {...enter(0)}
              className="label-caps inline-flex items-center gap-2.5 rounded-xs border border-paper-50/15 bg-paper-50/[0.04] px-3 py-2 text-ink-200"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-teal-300"
              />
              {hero.eyebrow}
            </motion.p>

            <motion.h1
              {...enter(1)}
              className="mt-7 font-display text-display-1 text-paper-50"
            >
              {hero.headlineLead}{" "}
              <span className="relative whitespace-nowrap italic text-gold-400">
                {hero.headlineAccent}
                <BrandRule
                  tone="dark"
                  height="h-[3px]"
                  className="absolute inset-x-0 -bottom-2 w-full"
                />
              </span>{" "}
              {hero.headlineTail}
            </motion.h1>

            <motion.p
              {...enter(2)}
              className="mt-7 max-w-[54ch] text-lead text-ink-300"
            >
              {hero.body}
            </motion.p>

            <motion.div
              {...enter(3)}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink href={hero.primaryCta.href} size="lg" className="sm:w-auto">
                {hero.primaryCta.label}
                <ArrowGlyph />
              </ButtonLink>
              <ButtonLink
                href={hero.secondaryCta.href}
                size="lg"
                variant="onDark"
                className="sm:w-auto"
              >
                {hero.secondaryCta.label}
              </ButtonLink>
            </motion.div>

            <motion.p {...enter(4)} className="mt-7 text-[0.8125rem] text-ink-350">
              {hero.note}
            </motion.p>
          </div>

          {/* ------------------------------------------------ Visual */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 26 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: EASE_OUT }}
            className="relative min-w-0"
          >
            <HeroPanel />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function HeroPanel() {
  const latest = demoPortfolioSeries.at(-1)!.value;
  const first = demoPortfolioSeries[0].value;
  const changePct = ((latest - first) / first) * 100;

  return (
    <div className="relative">
      {/* Primary panel */}
      <div className="relative overflow-hidden rounded-lg border border-paper-50/12 bg-ink-900/85 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm">
        <div className="flex items-center justify-between gap-3 border-b border-paper-50/10 px-5 py-4">
          <div className="min-w-0">
            <p className="label-caps text-ink-350">Portfolio value</p>
            <p
              data-numeric
              className="mt-2 font-display text-3xl leading-none text-paper-50 sm:text-4xl"
            >
              $148,920
              <span className="text-ink-350">.40</span>
            </p>
          </div>
          <span
            data-numeric
            className="shrink-0 rounded-xs border border-teal-400/30 bg-teal-400/10 px-2 py-1 text-xs text-teal-300"
          >
            {formatSignedPct(changePct)}
          </span>
        </div>

        <div className="px-1 pt-4">
          <PerformanceChart
            values={series}
            className="h-36 text-paper-50 sm:h-44"
            label="Sample portfolio value over the last ninety days, rising overall with weekly variation."
          />
        </div>

        <div className="grid grid-cols-3 divide-x divide-paper-50/10 border-t border-paper-50/10">
          {[
            { k: "Available", v: "$12,640" },
            { k: "Invested", v: "$136,280" },
            { k: "Positions", v: "6" },
          ].map((s) => (
            <div key={s.k} className="px-4 py-4">
              <p className="label-caps text-ink-350">{s.k}</p>
              <p data-numeric className="mt-2 text-sm text-paper-50">
                {s.v}
              </p>
            </div>
          ))}
        </div>

        <p className="border-t border-paper-50/10 px-5 py-2.5 text-[0.6875rem] text-ink-350">
          {DEMO_LABEL}
        </p>
      </div>

      {/* Market strip: full-bleed and self-scrolling, so it reads as a live
          tape rather than a card that happens to be cut off at the edge. */}
      <div className="relative mt-3 overflow-hidden rounded-md border border-paper-50/10 bg-ink-900/60 py-2.5 backdrop-blur-sm">
        <div
          className={cx(
            "flex w-max gap-6 px-4",
            "motion-safe:animate-[ticker_38s_linear_infinite]",
          )}
        >
          {[0, 1].map((pass) => (
            <div key={pass} aria-hidden={pass === 1} className="flex gap-6">
              {demoTicker.map((t) => (
                <div key={`${pass}-${t.symbol}`} className="flex shrink-0 items-baseline gap-2">
                  <span className="text-[0.6875rem] uppercase tracking-[0.08em] text-ink-350">
                    {t.symbol}
                  </span>
                  <span data-numeric className="text-xs text-paper-50">
                    {t.value}
                  </span>
                  <span
                    data-numeric
                    className={
                      t.change >= 0
                        ? "text-[0.6875rem] text-teal-300"
                        : "text-[0.6875rem] text-[color:var(--color-signal-down)]"
                    }
                  >
                    {formatSignedPct(t.change)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
        {/* Edge fades so the tape dissolves instead of being chopped */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink-950 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink-950 to-transparent" />
      </div>
    </div>
  );
}
