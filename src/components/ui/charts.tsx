"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";
import { cx } from "@/lib/utils";
import { EASE_OUT, viewportOnce } from "@/lib/motion";

/* ==========================================================================
   Charts are drawn by hand in SVG rather than pulled from a charting library:
   it keeps the bundle small, the marks consistent with the rest of the design
   system, and the responsive behaviour exact. Every chart uses
   preserveAspectRatio="none" with non-scaling strokes, so it fills whatever
   width it is given without distorting line weights, and carries a text
   alternative for assistive technology.
   ========================================================================== */

function toPath(values: number[], width: number, height: number, pad = 8) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const stepX = width / (values.length - 1 || 1);
  const y = (v: number) => pad + (1 - (v - min) / span) * (height - pad * 2);

  return values
    .map((v, i) => `${i === 0 ? "M" : "L"}${(i * stepX).toFixed(2)},${y(v).toFixed(2)}`)
    .join(" ");
}

/* -------------------------------------------------------------------------- */

export function PerformanceChart({
  values,
  className,
  tone = "emerald",
  showGrid = true,
  label,
}: {
  values: number[];
  className?: string;
  tone?: "emerald" | "brass";
  showGrid?: boolean;
  label: string;
}) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const W = 600;
  const H = 200;
  const line = toPath(values, W, H);
  const area = `${line} L${W},${H} L0,${H} Z`;
  const stroke =
    tone === "emerald" ? "var(--color-emerald-400)" : "var(--color-brass-400)";

  return (
    <div className={cx("relative w-full", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="h-full w-full"
        role="img"
        aria-label={label}
      >
        <defs>
          <linearGradient id={`fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.26" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>

        {showGrid
          ? [0.25, 0.5, 0.75].map((t) => (
              <line
                key={t}
                x1="0"
                x2={W}
                y1={H * t}
                y2={H * t}
                stroke="currentColor"
                strokeOpacity="0.1"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))
          : null}

        <motion.path
          d={area}
          fill={`url(#fill-${uid})`}
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE_OUT }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.15, ease: EASE_OUT }}
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

export function Sparkline({
  values,
  positive = true,
  className,
}: {
  values: number[];
  positive?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const W = 120;
  const H = 32;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={cx("h-8 w-full", className)}
      aria-hidden="true"
    >
      <motion.path
        d={toPath(values, W, H, 4)}
        fill="none"
        stroke={positive ? "var(--color-signal-up)" : "var(--color-signal-down)"}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

export function AllocationRing({
  segments,
  className,
  thickness = 13,
}: {
  segments: { label: string; pct: number; tone: string }[];
  className?: string;
  thickness?: number;
}) {
  const reduced = useReducedMotion();
  const R = 52;
  const C = 2 * Math.PI * R;

  /* Running start angle per segment, resolved before render. */
  const offsets = segments.reduce<number[]>((acc, s, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + segments[i - 1].pct);
    return acc;
  }, []);

  return (
    <svg
      viewBox="0 0 130 130"
      className={cx("h-full w-full", className)}
      role="img"
      aria-label={`Portfolio allocation: ${segments
        .map((s) => `${s.label} ${s.pct} percent`)
        .join(", ")}`}
    >
      <circle
        cx="65"
        cy="65"
        r={R}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.09"
        strokeWidth={thickness}
      />
      {segments.map((s, i) => {
        const len = (s.pct / 100) * C;
        const dash = `${Math.max(len - 2.5, 0)} ${C - Math.max(len - 2.5, 0)}`;
        const rotation = (offsets[i] / 100) * 360 - 90;
        return (
          <motion.circle
            key={s.label}
            cx="65"
            cy="65"
            r={R}
            fill="none"
            stroke={s.tone}
            strokeWidth={thickness}
            strokeDasharray={dash}
            strokeLinecap="butt"
            transform={`rotate(${rotation} 65 65)`}
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.45, delay: 0.12 + i * 0.08, ease: EASE_OUT }}
          />
        );
      })}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

export function ActivityBars({
  data,
  className,
  label,
}: {
  data: { month: string; contributed: number; growth: number }[];
  className?: string;
  label: string;
}) {
  const reduced = useReducedMotion();
  const max = Math.max(...data.map((d) => d.contributed + d.growth));

  return (
    <div
      className={cx("flex h-full w-full flex-col", className)}
      role="img"
      aria-label={label}
    >
      {/* The track carries the definite height, so each bar's percentage
          height has something to resolve against. */}
      <div className="flex min-h-0 flex-1 items-stretch gap-[3px] sm:gap-1.5">
        {data.map((d, i) => {
          const total = ((d.contributed + d.growth) / max) * 100;
          const growthShare = (d.growth / (d.contributed + d.growth)) * 100;
          return (
            <div key={`${d.month}-${i}`} className="relative min-w-0 flex-1">
              <motion.div
                className="absolute inset-x-0 bottom-0 flex flex-col justify-end overflow-hidden rounded-xs"
                style={{ height: `${total}%`, transformOrigin: "bottom" }}
                initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 0.5, delay: i * 0.035, ease: EASE_OUT }}
              >
                <div
                  className="w-full shrink-0 bg-emerald-300/85"
                  style={{ height: `${growthShare}%` }}
                />
                <div className="w-full flex-1 bg-emerald-700" />
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex shrink-0 gap-[3px] sm:gap-1.5">
        {data.map((d, i) => (
          <span
            key={`${d.month}-label-${i}`}
            aria-hidden="true"
            className="min-w-0 flex-1 text-center text-[0.6875rem] text-ink-400"
          >
            {d.month}
          </span>
        ))}
      </div>
    </div>
  );
}
