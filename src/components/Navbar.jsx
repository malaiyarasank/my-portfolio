import React from "react";
import { Container } from "./Layout";
import { personalInfo } from "../data/portfolioData";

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
        <a
          href="#contact"
          className="hidden rounded-full border border-cyan-400/40 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-cyan-200 shadow-sm shadow-cyan-400/25 transition hover:border-cyan-300/80 hover:bg-slate-900/80 sm:inline-flex"
        >
          Contact
        </a>
      </Container>
    </header>
  );
};

