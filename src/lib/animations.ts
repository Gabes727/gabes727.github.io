import { Variants } from "framer-motion";

/**
 * Fade-up reveal variant for Framer Motion.
 * Items slide up 16px and fade in with an ease-out-expo curve.
 */
export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Stagger container variant — staggers children by 70ms.
 */
export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

/**
 * Instant variants for users who prefer reduced motion.
 * Pass these in place of fadeUpVariant / staggerContainerVariant.
 */
export const instantVariant: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
};

export const instantContainerVariant: Variants = {
  hidden: {},
  visible: {},
};
