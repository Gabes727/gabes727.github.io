"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion, useInView, AnimatePresence } from "framer-motion";
import {
  fadeUpVariant,
  staggerContainerVariant,
  instantVariant,
  instantContainerVariant,
} from "@/lib/animations";

const FAQS = [
  {
    question: "How much does the Growth Audit cost?",
    answer:
      "The audit is a fixed fee, starting from £X,XXX depending on the complexity of your agency mix and the number of channels we're reviewing. You'll know the exact number before we start — there are no variable costs or overruns. [PRICE PLACEHOLDER — pricing TBC]",
  },
  {
    question: "How long does the audit take?",
    answer:
      "From kick-off to readout, the typical audit takes [X] weeks. That includes the intake phase (access, briefing, background materials), the analysis, the written report, and the readout session. [TURNAROUND PLACEHOLDER — exact timelines TBC based on scope]",
  },
  {
    question: "Do I need to give you access to sensitive data?",
    answer:
      "I'll need access to your agency contracts, reporting dashboards, and ideally your ad account data (read-only is fine). I work under a mutual NDA as standard. Everything shared stays confidential and is never used for any purpose outside the engagement.",
  },
  {
    question: "Will this be disruptive to my agency relationships?",
    answer:
      "The audit doesn't require me to contact your agencies directly unless you want me to. Most clients prefer to conduct the audit independently first, and then decide how to use the findings in their agency conversations. I can help you prepare for those conversations if it comes to it.",
  },
  {
    question: "What happens after the audit?",
    answer:
      "You get 30 days of follow-up access included — so if questions come up as you implement the recommendations, I'm available. Beyond that, some clients choose to retain me on an ongoing basis to provide independent oversight of their agencies on a monthly or quarterly cadence. That's entirely optional and priced separately.",
  },
];

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="border-b border-hairline">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-expanded={isOpen}
        id={`faq-btn-${index}`}
        aria-controls={`faq-panel-${index}`}
      >
        <span className="font-display text-ink text-base md:text-lg leading-snug pr-4">
          {question}
        </span>
        <span
          className="shrink-0 font-label text-ink-muted text-lg leading-none mt-[2px]"
          aria-hidden="true"
          style={{
            transform: isOpen ? "rotate(45deg)" : "rotate(0)",
            transition: prefersReducedMotion ? "none" : "transform 200ms ease",
            display: "inline-block",
          }}
        >
          +
        </span>
      </button>

      <div
        id={`faq-panel-${index}`}
        role="region"
        aria-labelledby={`faq-btn-${index}`}
        style={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: prefersReducedMotion ? "none" : "grid-template-rows 250ms ease",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <p className="font-body text-ink-muted text-sm leading-relaxed pb-6" style={{ lineHeight: 1.75 }}>
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariant = prefersReducedMotion
    ? instantContainerVariant
    : staggerContainerVariant;

  const itemVariant = prefersReducedMotion ? instantVariant : fadeUpVariant;

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="py-24 px-6 lg:px-8 bg-paper border-t border-hairline"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Overline */}
        <p className="overline mb-4">08 — FAQ</p>

        {/* Section label */}
        <h2
          id="faq-heading"
          className="font-display text-ink text-3xl md:text-4xl mb-14 leading-tight"
        >
          Questions you&apos;re probably asking
        </h2>

        <motion.div
          ref={ref}
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-3xl"
        >
          <motion.div variants={itemVariant} className="border-t border-hairline">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                index={i}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => handleToggle(i)}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
