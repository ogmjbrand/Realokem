"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowGlyph, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { deals, dealsMeta, type Deal } from "@/content/deals";
import { EASE_OUT, viewportOnce } from "@/lib/motion";
import { cx } from "@/lib/utils";

/**
 * Opportunities presented as deal records, not property cards.
 *
 * The economics lead: asset value, target IRR, equity multiple, hold. On a
 * phone those four sit in a 2×2 ledger under the name; from `md` they run as
 * a single rule beside the image. The return curve is drawn from the deal's
 * own projection rather than decoration, and the funding bar is the one
 * piece of urgency the page allows itself — it is a fact, not a countdown.
 */
export function DealTerminal() {
  return (
    <section id="opportunities" className="section-y bg-ink-950 text-paper-50">
      <div className="container-page">
        <SectionHeading
          eyebrow={dealsMeta.eyebrow}
          headline={dealsMeta.headline}
          body={dealsMeta.body}
          tone="dark"
          className="max-w-3xl"
        />

        <div className="mt-10 flex flex-col gap-px bg-paper-50/10 lg:mt-16">
          {deals.map((deal, i) => (
            <Reveal key={deal.id} delay={i}>
              <DealRecord deal={deal} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-6 max-w-[86ch] text-[0.75rem] leading-relaxed text-ink-350">
            {dealsMeta.disclosure}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function DealRecord({ deal }: { deal: Deal }) {
  const [open, setOpen] = useState(false);

  const metrics = [
    { k: "Asset value", v: deal.assetValue },
    { k: "Target IRR", v: deal.targetIrr },
    { k: "Equity multiple", v: deal.equityMultiple },
    { k: "Hold", v: `${deal.holdMonths} mo` },
  ];

  return (
    <article className="bg-ink-950">
      <div className="grid gap-6 py-8 md:grid-cols-12 md:gap-8 md:py-10">
        {/* Image: a band on a phone, a column from md */}
        <div className="relative md:col-span-4 lg:col-span-3">
          <div className="relative aspect-[16/9] overflow-hidden rounded-md md:aspect-[4/5]">
            <Image
              src={deal.image}
              alt={deal.imageAlt}
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 100vw"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent"
            />
            <span
              className={cx(
                "label-caps absolute left-3 top-3 rounded-xs px-2 py-1.5",
                deal.status === "Closing soon"
                  ? "bg-gold-400 text-ink-950"
                  : "bg-ink-950/80 text-ink-200",
              )}
            >
              {deal.status}
            </span>
          </div>
        </div>

        {/* Record */}
        <div className="min-w-0 md:col-span-8 lg:col-span-9">
          <p className="label-caps text-teal-300">
            {deal.location} &middot; {deal.country}
          </p>
          <h3 className="mt-3 font-display text-display-3 text-paper-50">
            {deal.name}
          </h3>
          <p className="mt-3 max-w-[58ch] leading-relaxed text-ink-300">
            {deal.thesis}
          </p>

          {/* Economics ledger */}
          <dl className="mt-6 grid grid-cols-2 gap-px bg-paper-50/10 sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.k} className="bg-ink-950 py-4 pr-3 sm:pr-4">
                <dt className="label-caps text-ink-350">{m.k}</dt>
                <dd
                  data-numeric
                  className="mt-2 font-display text-xl leading-none text-paper-50 sm:text-2xl"
                >
                  {m.v}
                </dd>
              </div>
            ))}
          </dl>

          {/* Funding */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="label-caps text-ink-350">Funded</span>
              <span data-numeric className="text-sm text-paper-50">
                {deal.fundedPct}%
              </span>
            </div>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-paper-50/12"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 via-orange-500 to-gold-400"
                initial={{ width: 0 }}
                whileInView={{ width: `${deal.fundedPct}%` }}
                viewport={viewportOnce}
                transition={{ duration: 1, ease: EASE_OUT }}
              />
            </div>
          </div>

          {/* Actions + projection */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href="/contact" size="md">
              Request private access
              <ArrowGlyph />
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={`curve-${deal.id}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-paper-50/25 px-5 text-sm text-paper-50 transition-colors hover:border-paper-50/55 hover:bg-paper-50/[0.07]"
            >
              {open ? "Hide projection" : "Model returns"}
            </button>
          </div>

          {open ? (
            <ReturnCurve id={`curve-${deal.id}`} deal={deal} />
          ) : null}
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */

function ReturnCurve({ id, deal }: { id: string; deal: Deal }) {
  const reduced = useReducedMotion();
  const labels = ["Year 1", "Year 2", "Year 3", "Exit"];
  const max = Math.max(...deal.curve);

  return (
    <div id={id} className="mt-6 border-t border-paper-50/12 pt-6">
      <p className="label-caps text-ink-350">
        Projected investor return &middot; per ₦1 committed
      </p>
      <div className="mt-5 flex h-32 items-end gap-2 sm:gap-3">
        {deal.curve.map((v, i) => (
          <div key={i} className="flex min-w-0 flex-1 flex-col justify-end gap-2">
            <span data-numeric className="text-center text-[0.75rem] text-paper-50">
              {v.toFixed(2)}×
            </span>
            <motion.div
              className="w-full rounded-t-xs bg-gradient-to-t from-teal-700 to-teal-400"
              style={{ transformOrigin: "bottom" }}
              initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
              animate={{ scaleY: 1, height: `${(v / max) * 100}%` }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE_OUT }}
            />
            <span className="truncate text-center text-[0.6875rem] text-ink-350">
              {labels[i]}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[0.6875rem] leading-relaxed text-ink-350">
        Projection only, derived from the target equity multiple. Not a
        forecast or a guarantee. Capital is at risk.
      </p>
    </div>
  );
}
