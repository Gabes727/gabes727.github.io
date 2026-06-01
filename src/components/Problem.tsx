"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

const PAIN_POINTS = [
  {
    id: 1,
    quote:
      "We're spending on marketing — but no one can tell me if it's working.",
  },
  {
    id: 2,
    quote:
      "Our agencies send reports. I don't know which numbers actually matter.",
  },
  {
    id: 3,
    quote:
      "We can't afford a full-time CMO, but we need someone senior who's on our side.",
  },
];

export default function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      id="problem"
      className="py-24 px-6 lg:px-8 bg-paper border-t border-hairline"
      aria-labelledby="problem-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p className="overline mb-4">02 — The Problem</p>

        {/* Section label */}
        <h2
          id="problem-heading"
          className="font-display text-ink text-3xl md:text-4xl mb-14 leading-tight"
        >
          Sound familiar?
        </h2>

        {/* Pain point cards */}
        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {PAIN_POINTS.map((point) => (
            <motion.div
              key={point.id}
              variants={itemVariant}
              className="bg-white border border-hairline p-8 flex flex-col justify-between"
              style={{ borderRadius: 0 }}
            >
              <blockquote>
                <p
                  className="font-display italic text-ink text-xl leading-relaxed"
                  style={{ fontStyle: "italic" }}
                >
                  &ldquo;{point.quote}&rdquo;
                </p>
              </blockquote>
            </motion.div>
          ))}
        </motion.div>

        {/* Closing line */}
        <motion.p
          variants={itemVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="font-display italic text-ink-muted text-lg mt-12 max-w-3xl leading-relaxed"
        >
          If any of those landed, the problem usually isn&apos;t your budget. It&apos;s that
          no one senior is holding the whole thing to account.
        </motion.p>
      </div>
    </section>
  );
}
