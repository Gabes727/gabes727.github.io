"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

const FOR_YOU = [
  "You're spending real money through agencies and want to know if it's working.",
  "There's no senior marketer in-house — just a team executing what the agencies recommend.",
  "You want straight answers, not a polished sales deck.",
  "You're growing and your marketing infrastructure needs to keep up.",
];

const NOT_FOR_YOU = [
  "You want someone to run campaigns day-to-day.",
  "You're looking for the cheapest option.",
  "You'd rather not know what the audit finds.",
];

export default function WhoItsFor() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      id="fit"
      className="py-24 px-6 lg:px-8 bg-paper border-t border-hairline"
      aria-labelledby="fit-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p className="overline mb-4">06 — Fit</p>

        {/* Section label */}
        <h2
          id="fit-heading"
          className="font-display text-ink text-3xl md:text-4xl mb-14 leading-tight"
        >
          Let&apos;s be honest about fit
        </h2>

        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {/* For you */}
          <motion.div variants={itemVariant}>
            <h3 className="font-display text-ink text-xl mb-6 leading-snug">
              This is for you if:
            </h3>
            <ul className="flex flex-col gap-4" role="list">
              {FOR_YOU.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 font-body text-ink-muted text-sm leading-relaxed"
                  style={{ lineHeight: 1.7 }}
                >
                  <span
                    className="text-accent font-label text-sm shrink-0 mt-[2px]"
                    aria-label="Yes:"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Not for you */}
          <motion.div
            variants={itemVariant}
            className="md:pl-10 md:border-l md:border-hairline"
          >
            <h3 className="font-display text-ink-muted text-xl mb-6 leading-snug">
              This isn&apos;t for you if:
            </h3>
            <ul className="flex flex-col gap-4" role="list">
              {NOT_FOR_YOU.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 font-body text-ink-muted text-sm leading-relaxed"
                  style={{ lineHeight: 1.7, opacity: 0.75 }}
                >
                  <span
                    className="font-label text-ink-muted text-sm shrink-0 mt-[2px]"
                    aria-label="No:"
                  >
                    ✗
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
