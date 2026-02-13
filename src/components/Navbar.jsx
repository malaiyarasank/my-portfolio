import React from "react";
import { Container } from "./Layout";
import { personalInfo } from "../data/portfolioData";

// GitHub icon (inline SVG for no extra deps)
const GitHubIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Strengths", href: "#strengths" },
  { label: "Contact", href: "#contact" }
];

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-md">
      <Container className="flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/30">
            MK
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-50">
              {personalInfo.name}
            </div>
            <div className="text-xs text-slate-400">{personalInfo.role}</div>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-400 transition hover:border-cyan-400/50 hover:text-cyan-300"
            aria-label="Open GitHub profile"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-cyan-400/40 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-cyan-200 shadow-sm shadow-cyan-400/25 transition hover:border-cyan-300/80 hover:bg-slate-900/80"
          >
            Contact
          </a>
        </div>
      </Container>
    </header>
  );
};

