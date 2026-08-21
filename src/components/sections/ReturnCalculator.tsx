"use client";

import { useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { BrandRule } from "@/components/brand/BrandRule";
import { Reveal } from "@/components/ui/Reveal";
import { calculator } from "@/content/deals";
import { EASE_OUT } from "@/lib/motion";

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/**
 * Compounds a commitment at the selected annual rate over the hold period.
 * Deliberately simple and stated as such: no fee drag, no drawdown schedule,
 * no exit assumptions. It is an illustration of compounding, and the copy
 * beside it says exactly that rather than implying a modelled forecast.
 */
function project(amount: number, months: number, ratePct: number) {
  const years = months / 12;
  return amount * Math.pow(1 + ratePct / 100, years);
}

export function ReturnCalculator() {
  const { defaults, bounds } = calculator;
  const [amount, setAmount] = useState<number>(defaults.amount);
  const [months, setMonths] = useState<number>(defaults.months);
  const [rate, setRate] = useState<number>(defaults.rate);
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  const result = useMemo(() => project(amount, months, rate), [amount, months, rate]);
  const gain = result - amount;

  return (
    <section id="model" className="section-y bg-ink-950 text-paper-50">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Inputs */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label-caps flex items-center gap-3 text-gold-400">
                <BrandRule tone="dark" className="w-9" />
                {calculator.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-display-2 text-paper-50">
                {calculator.headline}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 max-w-[46ch] text-lead text-ink-300">
                {calculator.body}
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-9 space-y-8">
                <Field
                  id={`${uid}-amount`}
                  label="Commitment"
                  display={naira.format(amount)}
                  value={amount}
                  onChange={setAmount}
                  {...bounds.amount}
                />
                <Field
                  id={`${uid}-months`}
                  label="Hold period"
                  display={`${months} months`}
                  value={months}
                  onChange={setMonths}
                  {...bounds.months}
                />
                <Field
                  id={`${uid}-rate`}
                  label="Target annual return"
                  display={`${rate.toFixed(1)}%`}
                  value={rate}
                  onChange={setRate}
                  {...bounds.rate}
                />
              </div>
            </Reveal>
          </div>

          {/* Result */}
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={2}>
              <div className="rounded-lg border border-paper-50/12 bg-ink-900 p-6 sm:p-8">
                <p className="label-caps text-ink-350">Estimated projected value</p>
                <motion.p
                  key={reduced ? "static" : Math.round(result)}
                  data-numeric
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="mt-4 font-display text-[2.25rem] leading-none text-paper-50 sm:text-5xl"
                >
                  {naira.format(Math.round(result))}
                </motion.p>

                <dl className="mt-8 grid grid-cols-2 gap-px bg-paper-50/10">
                  <div className="bg-ink-900 py-4 pr-4">
                    <dt className="label-caps text-ink-350">Committed</dt>
                    <dd data-numeric className="mt-2 text-lg text-paper-50">
                      {naira.format(amount)}
                    </dd>
                  </div>
                  <div className="bg-ink-900 py-4 pl-4">
                    <dt className="label-caps text-ink-350">Projected gain</dt>
                    <dd data-numeric className="mt-2 text-lg text-teal-300">
                      +{naira.format(Math.round(gain))}
                    </dd>
                  </div>
                </dl>

                <ButtonLink href="/get-started" size="lg" className="mt-8 w-full">
                  Build my portfolio
                  <ArrowGlyph />
                </ButtonLink>

                <p className="mt-6 text-[0.6875rem] leading-relaxed text-ink-350">
                  {calculator.disclaimer}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function Field({
  id,
  label,
  display,
  value,
  onChange,
  min,
  max,
  step,
}: {
  id: string;
  label: string;
  display: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <label htmlFor={id} className="label-caps text-ink-350">
          {label}
        </label>
        <output
          htmlFor={id}
          data-numeric
          className="font-display text-xl text-paper-50"
        >
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4 h-11 w-full cursor-pointer appearance-none bg-transparent
          [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-paper-50/15
          [&::-webkit-slider-thumb]:mt-[-0.55rem] [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-ink-950 [&::-webkit-slider-thumb]:bg-gold-400
          [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-paper-50/15
          [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-ink-950 [&::-moz-range-thumb]:bg-gold-400"
      />
    </div>
  );
}
