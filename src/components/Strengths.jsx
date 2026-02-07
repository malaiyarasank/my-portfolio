import React from "react";
import { motion } from "framer-motion";
import { Section } from "./Layout";
import { strengths } from "../data/portfolioData";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }
  }
};

export const Strengths = () => {
  return (
    <Section
      id="strengths"
      eyebrow="Strengths"
      title="How I work"
      kicker="What I bring to a team beyond just languages and frameworks."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={container}
        className="grid gap-5 md:grid-cols-2"
      >
        {strengths.map((strength) => (
          <motion.div
            key={strength.title}
            variants={item}
            className="glass-panel rounded-2xl p-5 sm:p-6"
          >
            <h3 className="mb-1.5 text-sm font-semibold text-slate-50">
              {strength.title}
            </h3>
            <p className="text-xs text-slate-300">{strength.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

