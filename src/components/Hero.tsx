"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "#";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center pt-32 pb-24 px-6 lg:px-8 bg-paper"
      aria-label="Hero"
    >
      {/* Vertical rhythm rule */}
      <div className="absolute left-6 lg:left-8 top-1/4 bottom-1/4 w-px bg-hairline hidden lg:block" aria-hidden="true" />

      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          variants={containerVariant}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8"
        >
          {/* Overline */}
          <motion.p
            variants={itemVariant}
            className="overline"
          >
            01 — Independent Marketing Oversight
          </motion.p>

          {/* H1 */}
          <motion.h1
            variants={itemVariant}
            className="font-display text-ink leading-[1.1] tracking-tight"
            style={{
              fontSize: "clamp(2.75rem, 6vw, 4.5rem)",
              fontStyle: "normal",
            }}
          >
            I&apos;ve been the agency.
            <br />
            Now I work for you.
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={itemVariant}
            className="font-body text-ink-muted max-w-2xl"
            style={{ fontSize: "1.0625rem", lineHeight: 1.65 }}
          >
            Most growing businesses aren&apos;t run by a marketing strategy — they&apos;re run by their agencies.
            I&apos;m the senior independent operator who sits on your side of the table: I audit the spend,
            hold the agencies to account, and tell you the truth about what&apos;s working.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariant}
            className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 pt-2"
          >
            <a
              href={BOOKING_URL}
              className="btn-primary"
            >
              Book a Growth Audit
            </a>
            <a
              href="#audit"
              className="font-body text-ink-muted hover:text-accent underline underline-offset-4 decoration-hairline hover:decoration-accent transition-colors duration-150 self-center text-sm"
            >
              See what&apos;s in the audit ↓
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
