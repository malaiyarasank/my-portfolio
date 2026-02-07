import React from "react";
import { motion } from "framer-motion";
import { Section } from "./Layout";
import { education } from "../data/portfolioData";

const item = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }
  }
};

export const Education = () => {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Academic timeline"
      kicker="Formal education that built my foundation in computer science and software development."
    >
      <div className="relative">
        <div className="absolute left-[10px] top-0 h-full w-px bg-gradient-to-b from-cyan-400/70 via-slate-700/60 to-transparent sm:left-4" />
        <div className="space-y-6">
          {education.map((itemData, index) => (
            <motion.div
              key={itemData.degree}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={item}
              className="relative pl-10 sm:pl-14"
            >
              <div className="absolute left-0 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-950 sm:left-[-2px]">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow shadow-cyan-400/60" />
              </div>
              <div className="glass-panel rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-50">
                    {itemData.degree}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                    {itemData.period}
                  </p>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  {itemData.institution}
                </p>
                <p className="mt-2 text-xs font-medium text-emerald-300">
                  {itemData.cgpa}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

