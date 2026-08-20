"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { SectionTexture } from "@/components/ui/SectionTexture";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howItWorks } from "@/content/site";
import { cx } from "@/lib/utils";

/**
 * The sequence is pinned: on wide screens a sticky panel on the left holds the
 * current step — its numeral, a progress rail and a plate that redraws as you
 * move — while the four steps scroll past on the right and take focus in turn.
 *
 * Nothing is scroll-jacked. The pin is plain `position: sticky` and the active
 * step comes from an IntersectionObserver, so the page scrolls at its normal
 * speed, keyboard and find-in-page still work, and the whole thing degrades to
 * an ordinary ordered list on small screens and under reduced motion.
 */
export function HowItWorks() {
  const steps = howItWorks.steps;
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        /* Whichever step is closest to the middle of the viewport wins. */
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        const idx = nodes.indexOf(visible[0].target as HTMLLIElement);
        if (idx >= 0) setActive(idx);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.5, 1] },
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const current = steps[active];
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <section id="how-it-works" className="grain section-y bg-paper-50">
      <div className="container-page">
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          headline={howItWorks.headline}
          className="max-w-3xl"
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* ---------------------------------------- Pinned panel (lg only) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative flex min-h-[24rem] flex-col justify-center overflow-hidden rounded-lg border border-ink-900/12 bg-ink-950 p-8 text-paper-50">
                <SectionTexture
                  src="/media/tex-howitworks.jpg"
                  opacity="opacity-[0.09]"
                />
                <div
                  aria-hidden="true"
                  className="grid-field pointer-events-none absolute inset-0 opacity-40"
                />

                <div className="relative">
                  <p className="label-caps text-emerald-300">
                    Step {current.index} of{" "}
                    {String(steps.length).padStart(2, "0")}
                  </p>

                  <motion.p
                    key={`num-${active}`}
                    data-numeric
                    aria-hidden="true"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 font-display text-[5.5rem] leading-none text-paper-50"
                  >
                    {current.index}
                  </motion.p>

                  <motion.h3
                    key={`title-${active}`}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mt-6 font-display text-3xl text-paper-50"
                  >
                    {current.title}
                  </motion.h3>

                  <motion.p
                    key={`body-${active}`}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mt-4 max-w-[38ch] leading-relaxed text-ink-300"
                  >
                    {current.body}
                  </motion.p>

                  {/* Progress rail */}
                  <div className="mt-10">
                    <div
                      aria-hidden="true"
                      className="h-px w-full overflow-hidden bg-paper-50/15"
                    >
                      <motion.div
                        className="h-full bg-emerald-300"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                    <ol className="mt-4 flex gap-6">
                      {steps.map((s, i) => (
                        <li
                          key={s.index}
                          aria-hidden="true"
                          className={cx(
                            "font-mono text-[0.6875rem] transition-colors duration-300",
                            i === active ? "text-emerald-300" : "text-ink-400",
                          )}
                        >
                          {s.index}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------------------------------------- The steps themselves */}
          <ol className="relative lg:col-span-6 lg:col-start-7">
            {/* Connecting rule, mobile only — the pinned panel carries it on lg */}
            <span
              aria-hidden="true"
              className="absolute left-[15px] top-2 h-[calc(100%-3rem)] w-px bg-ink-900/12 lg:hidden"
            />

            {steps.map((step, i) => (
              <li
                key={step.index}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={cx(
                  "relative pb-10 pl-12 last:pb-0",
                  "lg:pb-0 lg:pl-0 lg:py-14 lg:border-t lg:border-ink-900/10 lg:first:border-t-0 lg:first:pt-0",
                  "lg:transition-opacity lg:duration-500",
                  i === active ? "lg:opacity-100" : "lg:opacity-45",
                )}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 bg-paper-50 lg:hidden"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-600" />
                </span>

                <span
                  data-numeric
                  className={cx(
                    "label-caps transition-colors duration-300",
                    i === active ? "text-emerald-700" : "text-ink-400",
                  )}
                  aria-hidden="true"
                >
                  Step {step.index}
                </span>
                <h3 className="mt-3 font-display text-2xl text-ink-900 sm:text-[1.75rem]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[42ch] leading-relaxed text-ink-500">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={2}>
          <div className="mt-12 flex flex-col gap-4 border-t border-ink-900/10 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
            <p className="max-w-[54ch] text-[0.9375rem] text-ink-500">
              Verification requirements and available funding methods are
              confirmed by Realokem during registration.
            </p>
            <ButtonLink href="/get-started" className="shrink-0">
              Create your account
              <ArrowGlyph />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
