"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "#";

export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      className="py-24 px-6 lg:px-8"
      style={{ backgroundColor: "var(--pine)" }}
      aria-labelledby="cta-heading"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col gap-8"
        >
          {/* Label */}
          <motion.p
            variants={itemVariant}
            className="overline"
            style={{ color: "color-mix(in srgb, var(--paper-on-pine) 55%, transparent)" }}
          >
            Get started
          </motion.p>

          {/* Heading */}
          <motion.h2
            id="cta-heading"
            variants={itemVariant}
            className="font-display leading-tight"
            style={{
              color: "var(--paper-on-pine)",
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
            }}
          >
            Let&apos;s find out where your money&apos;s really going.
          </motion.h2>

          {/* Body */}
          <motion.p
            variants={itemVariant}
            className="font-body text-base max-w-xl"
            style={{ color: "color-mix(in srgb, var(--paper-on-pine) 75%, transparent)", lineHeight: 1.7 }}
          >
            A fixed-fee audit, a board-ready report, and a straight answer.
            Start with a 20-minute call.
          </motion.p>

          {/* CTA */}
          <motion.div variants={itemVariant}>
            <a
              href={BOOKING_URL}
              className="btn-primary"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--paper)",
              }}
            >
              Book a Growth Audit
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
