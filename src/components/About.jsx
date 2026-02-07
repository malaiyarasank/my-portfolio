import React from "react";
import { motion } from "framer-motion";
import { Section } from "./Layout";
import { aboutSummary } from "../data/portfolioData";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export const About = () => {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A bit about me"
      kicker="MCA student with strong fundamentals, a problem-solving mindset, and a drive to contribute to real-world products."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeIn}
        className="glass-panel rounded-3xl p-6 sm:p-8"
      >
        <div className="prose prose-invert max-w-none text-sm leading-relaxed text-slate-200 prose-p:mb-3">
          {aboutSummary.split("\n").map((paragraph, idx) =>
            paragraph.trim() ? (
              <p key={idx} className="text-sm leading-relaxed text-slate-200">
                {paragraph.trim()}
              </p>
            ) : null
          )}
        </div>
      </motion.div>
    </Section>
  );
};

