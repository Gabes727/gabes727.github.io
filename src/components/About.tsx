"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  return (
    <section
      id="about"
      className="py-24 px-6 lg:px-8 bg-paper border-t border-hairline"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p className="overline mb-4">07 — About</p>

        {/* Section label */}
        <h2
          id="about-heading"
          className="font-display text-ink text-3xl md:text-4xl mb-14 leading-tight"
        >
          Who you&apos;d be working with
        </h2>

        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16"
        >
          {/* Headshot placeholder */}
          <motion.div
            variants={itemVariant}
            className="md:col-span-4"
          >
            <div
              className="border border-hairline flex items-center justify-center bg-paper"
              style={{ aspectRatio: "4 / 5", borderRadius: 0 }}
              role="img"
              aria-label="Headshot placeholder — professional photo to be supplied"
            >
              <div className="text-center px-6">
                <p
                  className="font-label text-ink-muted text-xs leading-relaxed uppercase tracking-wide"
                  style={{ fontSize: "0.6875rem" }}
                >
                  [HEADSHOT PLACEHOLDER
                  <br />
                  — professional photo
                  <br />
                  to be supplied]
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            variants={itemVariant}
            className="md:col-span-8 flex flex-col justify-center gap-6"
          >
            <div>
              <h3 className="font-display text-ink text-2xl md:text-3xl leading-tight mb-1">
                Gabe [Surname TBC]
              </h3>
              <p className="font-label text-ink-muted text-xs uppercase tracking-wide">
                Founder, Counterside
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <p className="font-body text-ink-muted text-base leading-relaxed" style={{ lineHeight: 1.75 }}>
                Before Counterside, I spent several years as a senior marketing leader at the
                LEGO Group, one of the world&apos;s most recognisable consumer brands. I led teams across
                digital acquisition, brand, and performance marketing — managing multi-million pound
                budgets and a roster of agency relationships.
              </p>
              <p className="font-body text-ink-muted text-base leading-relaxed" style={{ lineHeight: 1.75 }}>
                Before that, I worked agency-side, which is where I learned how agencies manage their
                clients — and what the limitations of that model look like from the inside. That
                perspective is what Counterside is built on.
              </p>
              <p className="font-body text-ink-muted text-base leading-relaxed" style={{ lineHeight: 1.75 }}>
                I set up Counterside because I kept seeing the same dynamic: smart founders spending
                serious money on marketing, with no one in-house qualified to challenge what the
                agencies were doing. I want to fix that.
              </p>
            </div>

            {/* LinkedIn link */}
            <div>
              <a
                href="#"
                className="font-body text-sm text-accent underline underline-offset-4 hover:text-accent-hover transition-colors duration-150"
                aria-label="Connect with Gabe on LinkedIn (placeholder link)"
              >
                Connect on LinkedIn [PLACEHOLDER]
              </a>
            </div>

            {/* Disclaimer */}
            <p className="font-label text-ink-muted" style={{ fontSize: "0.7rem" }}>
              [Surname and LinkedIn URL to be confirmed]
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
