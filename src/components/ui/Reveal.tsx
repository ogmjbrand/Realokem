"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Stagger index — multiplied by 60ms. Keep sequences short. */
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "header";
};

/**
 * Scroll-reveal wrapper. Collapses to a static element when the visitor
 * prefers reduced motion, so nothing depends on animation to become visible.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.55, ease: EASE_OUT, delay: delay * 0.06 }}
    >
      {children}
    </MotionTag>
  );
}
