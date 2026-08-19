"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/site";
import { cx } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="grain section-y bg-paper-50">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={faq.eyebrow} headline={faq.headline} />
            <Reveal delay={3}>
              <div className="mt-8 rounded-lg border border-ink-900/12 bg-paper-100 p-6">
                <h3 className="text-[0.9375rem] font-medium text-ink-900">
                  Still have a question?
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-500">
                  Support can answer account, funding and platform questions
                  directly.
                </p>
                <ButtonLink
                  href="/contact"
                  variant="secondary"
                  className="mt-5 w-full sm:w-auto"
                >
                  Contact Realokem
                  <ArrowGlyph />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="border-t border-ink-900/12">
              {faq.items.map((item, i) => {
                const isOpen = open === i;
                const btnId = `${baseId}-q-${i}`;
                const panelId = `${baseId}-a-${i}`;

                return (
                  <div key={item.q} className="border-b border-ink-900/12">
                    <dt>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="group flex w-full items-start justify-between gap-5 py-5 text-left sm:py-6"
                      >
                        <span
                          className={cx(
                            "text-[1.0625rem] leading-snug transition-colors duration-200 sm:text-lg",
                            isOpen
                              ? "text-ink-900"
                              : "text-ink-700 group-hover:text-ink-900",
                          )}
                        >
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cx(
                            "relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                            isOpen
                              ? "border-emerald-600 bg-emerald-600 text-paper-50"
                              : "border-ink-900/20 text-ink-500 group-hover:border-ink-900/40",
                          )}
                        >
                          <span className="absolute h-px w-2.5 bg-current" />
                          <span
                            className={cx(
                              "absolute h-2.5 w-px bg-current transition-transform duration-300 ease-out",
                              isOpen && "scale-y-0",
                            )}
                          />
                        </span>
                      </button>
                    </dt>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.dd
                          id={panelId}
                          aria-labelledby={btnId}
                          key="panel"
                          initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={
                            reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }
                          }
                          exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[62ch] pb-6 pr-10 leading-relaxed text-ink-500">
                            {item.a}
                          </p>
                        </motion.dd>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
