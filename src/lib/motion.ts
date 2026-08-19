import type { Variants } from "framer-motion";

/**
 * Motion is used to direct attention, never to perform.
 * Distances stay small, durations stay under half a second, and every
 * variant degrades to a plain fade when the OS asks for reduced motion
 * (framer-motion's `useReducedMotion` handles that at the component level,
 * and globals.css neutralises CSS transitions as a second line of defence).
 */

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: EASE_OUT } },
};

export function stagger(staggerChildren = 0.07, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren, delayChildren } },
  };
}

/** Shared viewport config: fire once, slightly before the element is centred. */
export const viewportOnce = { once: true, margin: "0px 0px -12% 0px" } as const;
