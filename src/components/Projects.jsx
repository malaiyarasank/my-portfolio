import React from "react";
import { motion } from "framer-motion";
import { Section } from "./Layout";
import { projects } from "../data/portfolioData";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 }
  }
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }
  }
};

const ProjectCard = ({ project }) => {
  return (
    <motion.article
      variants={cardVariant}
      className="group glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1.5 hover:border-cyan-400/40 hover:shadow-cyan-500/25 sm:p-7"
    >
      <div className="space-y-3">
        <h3 className="text-base font-semibold text-slate-50">
          {project.title}
        </h3>
        <p className="text-xs text-slate-400">{project.problem}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="tag-pill border-slate-700/80 bg-slate-900/70 text-[11px]"
            >
              {tech}
            </span>
          ))}
        </div>
        <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
          {project.bullets.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 flex items-center justify-between text-xs">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-cyan-300 transition group-hover:text-cyan-200"
          aria-label={`${project.ctaLabel} for ${project.title}`}
        >
          {project.ctaLabel}
          <span className="transition-transform group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </div>
    </motion.article>
  );
};

export const Projects = () => {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      kicker="A snapshot of how I apply my fundamentals to real, user-facing solutions."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="grid gap-6 md:grid-cols-2"
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </motion.div>
    </Section>
  );
};

