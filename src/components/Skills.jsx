import React from "react";
import { motion } from "framer-motion";
import { Section } from "./Layout";
import { skills } from "../data/portfolioData";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }
  }
};

export const Skills = () => {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical skills"
      kicker="Balanced across programming languages, web technologies, databases, and core CS subjects."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={container}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((group) => (
          <motion.div
            key={group.category}
            variants={item}
            className="glass-panel flex flex-col rounded-2xl p-5 sm:p-6"
          >
            <h3 className="mb-3 text-sm font-semibold text-slate-50">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span key={skill} className="tag-pill">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

