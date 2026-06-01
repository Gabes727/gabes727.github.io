// Testimonials hidden until first audits complete — remove {false &&} wrapper to enable
// In src/app/page.tsx, change:  {false && <Testimonials />}  to  <Testimonials />

"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

const TESTIMONIALS = [
  {
    quote:
      "Counterside found £40k of wasted spend in the first two weeks. The ROI was immediate.",
    name: "Client Name [PLACEHOLDER]",
    company: "Company [PLACEHOLDER]",
  },
  {
    quote:
      "For the first time, I actually understood what my agencies were doing with our budget — and what they weren't.",
    name: "Client Name [PLACEHOLDER]",
    company: "Company [PLACEHOLDER]",
  },
  {
    quote:
      "The readout was the most useful two hours I've spent on marketing in three years.",
    name: "Client Name [PLACEHOLDER]",
    company: "Company [PLACEHOLDER]",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      className="py-24 px-6 lg:px-8 bg-paper border-t border-hairline"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p className="overline mb-4">Client Feedback</p>

        {/* Section heading */}
        <h2
          id="testimonials-heading"
          className="font-display text-ink text-3xl md:text-4xl mb-14 leading-tight"
        >
          What clients say
        </h2>

        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              variants={itemVariant}
              className="border border-hairline p-8 flex flex-col justify-between bg-white"
              style={{ borderRadius: 0 }}
            >
              <blockquote className="mb-6">
                <p className="font-display italic text-ink text-lg leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>
              <footer>
                <p className="font-body text-ink text-sm font-medium">{t.name}</p>
                <p className="font-label text-ink-muted text-xs uppercase tracking-wide mt-1">
                  {t.company}
                </p>
              </footer>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
