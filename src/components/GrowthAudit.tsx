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

const WHAT_I_LOOK_AT = [
  "Agency performance vs. KPIs — what was promised, what was delivered, and what was quietly redefined.",
  "Budget allocation — where the money is actually going, including hidden fees, mark-ups, and media waste.",
  "Attribution and reporting — whether the metrics being reported map to business outcomes or just activity.",
  "Agency contracts and incentive structures — what your contracts incentivise and whether it aligns with your growth.",
  "Strategic coherence — whether your marketing investments tell a consistent story, or a collection of unconnected tactics.",
];

const WHAT_YOU_GET = [
  "A written audit report — board-ready, no jargon, structured for decisions.",
  "A clear verdict on each agency and channel: continue, renegotiate, or exit.",
  "Specific recommendations on budget reallocation and quick wins.",
  "A live readout session with you and your team to walk through the findings.",
  "30 days of follow-up access — so the recommendations don't gather dust.",
];

export default function GrowthAudit() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      id="audit"
      className="py-24 px-6 lg:px-8 bg-paper border-t border-hairline"
      aria-labelledby="audit-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p className="overline mb-4">04 — The Growth Audit</p>

        {/* Section label */}
        <h2
          id="audit-heading"
          className="font-display text-ink text-3xl md:text-4xl mb-6 leading-tight"
        >
          Start here: The Growth Audit
        </h2>

        {/* Intro */}
        <p className="font-body text-ink-muted text-base leading-relaxed max-w-2xl mb-14" style={{ lineHeight: 1.75 }}>
          The Growth Audit is a structured deep-dive into how your marketing money is being spent
          and what it&apos;s actually delivering. Most clients find things they didn&apos;t know to look for.
          Some of it is uncomfortable. All of it is useful.
        </p>

        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          {/* What I look at */}
          <motion.div variants={itemVariant}>
            <h3 className="font-display text-ink text-xl mb-6 leading-snug">
              What I look at
            </h3>
            <ul className="flex flex-col gap-4" role="list">
              {WHAT_I_LOOK_AT.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-4 font-body text-ink-muted text-sm leading-relaxed pl-4 border-l border-hairline"
                  style={{ lineHeight: 1.7 }}
                >
                  <span
                    className="font-label text-accent text-xs mt-[3px] shrink-0"
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* What you get */}
          <motion.div variants={itemVariant}>
            <h3 className="font-display text-ink text-xl mb-6 leading-snug">
              What you get
            </h3>
            <div
              className="bg-white border border-hairline p-8"
              style={{ borderRadius: 0 }}
            >
              <ul className="flex flex-col gap-4" role="list">
                {WHAT_YOU_GET.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-3 font-body text-ink text-sm leading-relaxed"
                    style={{ lineHeight: 1.7 }}
                  >
                    <span
                      className="text-accent shrink-0 mt-[2px]"
                      aria-hidden="true"
                    >
                      →
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Pricing */}
              <div className="mt-8 pt-6 border-t border-hairline">
                <p className="font-display text-ink text-lg">
                  Fixed fee — from £X,XXX
                </p>
                <p className="font-label text-ink-muted text-xs mt-1 uppercase tracking-wide">
                  [PRICE PLACEHOLDER — pricing TBC]
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a href={BOOKING_URL} className="btn-primary">
                Book a Growth Audit
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
