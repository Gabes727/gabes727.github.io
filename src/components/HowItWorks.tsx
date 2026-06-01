"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

const STEPS = [
  {
    number: "01",
    title: "Intro call",
    time: "20 min",
    description:
      "We check it's a fit. No pitch.",
  },
  {
    number: "02",
    title: "The audit",
    time: "1–2 weeks",
    description:
      "I dig into your spend, agencies, and data — and write it up.",
  },
  {
    number: "03",
    title: "The readout",
    time: "2–3 hours",
    description:
      "I walk you and your team through the findings and the plan. You decide what's next.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      id="how"
      className="py-24 px-6 lg:px-8 bg-paper border-t border-hairline"
      aria-labelledby="how-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p className="overline mb-4">05 — How It Works</p>

        {/* Section label */}
        <h2
          id="how-heading"
          className="font-display text-ink text-3xl md:text-4xl mb-16 leading-tight"
        >
          How it works
        </h2>

        {/* Steps */}
        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-0"
        >
          {/* Connecting hairline (desktop only) */}
          <div
            className="absolute hidden md:block top-8 left-[16.67%] right-[16.67%] h-px bg-hairline"
            aria-hidden="true"
          />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              variants={itemVariant}
              className={[
                "relative flex flex-col p-8",
                "border-b border-hairline md:border-b-0",
                i < STEPS.length - 1 ? "md:border-r md:border-hairline" : "",
              ].join(" ")}
            >
              {/* Number — large mono */}
              <span
                className="font-label text-accent font-normal mb-5 block"
                style={{ fontSize: "2.5rem", lineHeight: 1 }}
                aria-hidden="true"
              >
                {step.number}
              </span>

              {/* Title */}
              <h3 className="font-display text-ink text-xl mb-1 leading-snug">
                {step.title}
              </h3>

              {/* Time label */}
              <p className="overline text-ink-muted mb-4" style={{ fontSize: "0.7rem" }}>
                {step.time}
              </p>

              {/* Description */}
              <p className="font-body text-ink-muted text-sm leading-relaxed" style={{ lineHeight: 1.7 }}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
