"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

export default function Wedge() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      id="wedge"
      className="py-24 px-6 lg:px-8"
      style={{ backgroundColor: "var(--pine)", color: "var(--paper-on-pine)" }}
      aria-labelledby="wedge-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p
          className="overline mb-4"
          style={{ color: "color-mix(in srgb, var(--paper-on-pine) 55%, transparent)" }}
        >
          03 — Why Me
        </p>

        {/* Grid layout: label col + body col */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-16">
          {/* Section heading col */}
          <motion.div
            ref={ref}
            variants={containerVariant}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-4"
          >
            <motion.h2
              id="wedge-heading"
              variants={itemVariant}
              className="font-display text-3xl md:text-4xl leading-tight mb-8"
              style={{ color: "var(--paper-on-pine)" }}
            >
              Both sides of the table
            </motion.h2>

            {/* Hairline rule */}
            <motion.hr
              variants={itemVariant}
              className="border-none border-t mt-0 mb-0 w-12"
              style={{ borderTopWidth: "1px", borderTopColor: "color-mix(in srgb, var(--paper-on-pine) 30%, transparent)" }}
              aria-hidden="true"
            />
          </motion.div>

          {/* Body copy col */}
          <motion.div
            variants={containerVariant}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-8 flex flex-col gap-6"
          >
            <motion.p
              variants={itemVariant}
              className="font-body text-base leading-relaxed"
              style={{ color: "var(--paper-on-pine)", lineHeight: 1.75 }}
            >
              I spent years building and running marketing at agencies. I know how agency teams think,
              how they structure their reporting, and — more importantly — what they leave out of it.
              I&apos;ve written the decks that made mediocre results look like a success story. I&apos;m not
              proud of that. But it means I know exactly what to look for.
            </motion.p>

            <motion.p
              variants={itemVariant}
              className="font-body text-base leading-relaxed"
              style={{ color: "var(--paper-on-pine)", lineHeight: 1.75 }}
            >
              When I left agency-side, I started working directly with founders and marketing directors
              at growing businesses. What I found, almost without exception: the client was being
              managed, not served. The agencies were optimising for their own metrics — retention,
              upsell, the smoothest renewal conversation — not for your growth.
            </motion.p>

            <motion.p
              variants={itemVariant}
              className="font-body text-base leading-relaxed"
              style={{ color: "var(--paper-on-pine)", lineHeight: 1.75 }}
            >
              I built Counterside to fix that. I work on retainer directly for you, with no agency
              affiliation and no conflict of interest. My job is to read the situation clearly and
              tell you the truth.
            </motion.p>

            {/* Pull-quote — intentional grid-break */}
            <motion.div
              variants={itemVariant}
              className="mt-4 lg:ml-0 lg:-mr-8 pl-6 border-l-2"
              style={{ borderLeftColor: "var(--accent)" }}
            >
              <p
                className="font-display italic leading-tight"
                style={{
                  fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                  color: "var(--paper-on-pine)",
                }}
              >
                Both sides.
              </p>
              <p
                className="font-label text-xs mt-2 uppercase tracking-widest"
                style={{ color: "color-mix(in srgb, var(--paper-on-pine) 55%, transparent)" }}
              >
                That&apos;s the difference.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
