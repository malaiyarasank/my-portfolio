import React from "react";
import { motion } from "framer-motion";
import { Section } from "./Layout";
import { personalInfo } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }
  }
};

export const Contact = () => {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s connect"
      kicker="Open to internships and full-time software developer roles in both service and product-based companies."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="glass-panel rounded-2xl p-6 sm:p-7"
        >
          <h3 className="mb-4 text-sm font-semibold text-slate-50">
            Direct links
          </h3>
          <div className="space-y-3 text-sm">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center justify-between rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-900/90"
            >
              <span>Email</span>
              <span className="text-xs text-slate-400">
                {personalInfo.email}
              </span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-900/90"
            >
              <span>GitHub</span>
              <span className="text-xs text-slate-400">
                @malai-athelete ↗
              </span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-900/90"
            >
              <span>LinkedIn</span>
              <span className="text-xs text-slate-400">
                /in/malaiyarasank2004 ↗
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="glass-panel rounded-2xl p-6 sm:p-7"
          aria-label="Contact form"
        >
          <h3 className="mb-4 text-sm font-semibold text-slate-50">
            Quick message (UI only)
          </h3>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              // Prevent default submission since this is a UI-only form
              e.preventDefault();
            }}
          >
            <div className="space-y-1.5">
              <label
                htmlFor="name"
                className="block text-xs font-medium text-slate-300"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="w-full rounded-xl border border-slate-700/70 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 shadow-sm shadow-slate-950/50 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/70"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="w-full rounded-xl border border-slate-700/70 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 shadow-sm shadow-slate-950/50 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/70"
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="message"
                className="block text-xs font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full resize-none rounded-xl border border-slate-700/70 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 shadow-sm shadow-slate-950/50 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/70"
                placeholder="Tell me a bit about the opportunity or how I can help."
              />
            </div>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Send (UI only)
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
};


