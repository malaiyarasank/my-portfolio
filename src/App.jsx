import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Strengths } from "./components/Strengths";
import { Contact } from "./components/Contact";
import { Container } from "./components/Layout";
import { personalInfo } from "./data/portfolioData";

// Root application layout
// Uses a gradient background with glassmorphism cards for a premium, focused UI
const App = () => {
  return (
    <div className="min-h-screen page-gradient">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Strengths />
        <Contact />
      </main>
      <footer className="border-t border-slate-800/70 bg-slate-950/80 py-5 text-xs text-slate-500">
        <Container className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <p className="text-[11px] text-slate-500">
            Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </Container>
      </footer>
    </div>
  );
};

export default App;

