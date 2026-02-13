import React from "react";
import { motion } from "framer-motion";
import { Container } from "./Layout";
import { personalInfo } from "../data/portfolioData";

const heroParent = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 0.61, 0.36, 1],
      staggerChildren: 0.08
    }
  }
};

const heroChild = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
};

export const Hero = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950"
      aria-label="Introduction"
    >
      <div className="pointer-events-none absolute -left-40 top-[-12rem] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" />
      <Container className="relative flex min-h-[70vh] flex-col justify-center py-16 sm:py-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroParent}
          className="max-w-3xl space-y-6"
        >
          <motion.p
            variants={heroChild}
            className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-300 shadow-sm shadow-slate-900/80"
          >
            MCA Student · Software Developer · Java & Full-Stack
          </motion.p>
          <motion.h1
            variants={heroChild}
            className="text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl md:text-5xl"
          >
            {personalInfo.headline}
          </motion.h1>
          <motion.p
            variants={heroChild}
            className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]"
          >
            I’m {personalInfo.name}, an MCA student from Thanjavur with strong
            fundamentals in Java, DSA, DBMS, and modern web technologies. I
            enjoy building reliable, user-focused software and learning how
            large-scale systems are designed and maintained.
          </motion.p>
          <motion.p
            variants={heroChild}
            className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-[15px]"
          >
            I’m looking for opportunities in engineering teams where I can
            contribute to real-world products, write clean code, and grow under
            the guidance of experienced mentors.
          </motion.p>
          <motion.div
            variants={heroChild}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            {/* Resume link: download attribute forces file download instead of opening in tab */}
            <a
              href="/resume.pdf"
              download="Malaiyarasan_K_Resume.pdf"
              className="btn-ghost rounded-full transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-lg"
              aria-label="Download resume of Malaiyarasan K"
            >
              Download Resume
            </a>
          </motion.div>
          <motion.div
            variants={heroChild}
            className="flex flex-wrap gap-4 pt-4 text-xs text-slate-400"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available for internships & full-time roles
            </span>
            <span>Based in {personalInfo.location}</span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

