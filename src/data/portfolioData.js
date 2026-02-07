// Centralized portfolio content & metadata for easy reuse

export const personalInfo = {
  name: "Malaiyarasan K",
  role: "MCA Student | Software Developer",
  headline: "Software Developer with Strong Java & Full-Stack Fundamentals",
  location: "Thanjavur, India",
  email: "malaiyarasank7@gmail.com",
  github: "https://github.com/malai-athelete",
  linkedin: "https://www.linkedin.com/in/malaiyarasank2004"
};

export const aboutSummary = `
I am an MCA student at SASTRA University with a strong foundation in Java, Data Structures & Algorithms, and core computer science concepts. I enjoy building reliable, user-centric software and understanding how things work end-to-end—from frontend interfaces to backend systems and databases.

I thrive in environments where I can solve real problems, learn from experienced engineers, and continuously level up my skills. I am particularly interested in enterprise-scale applications, clean code practices, and writing solutions that are efficient, maintainable, and easy to reason about.
`;

export const skills = [
  {
    category: "Languages",
    items: ["Java", "C++", "Python", "C"]
  },
  {
    category: "Web",
    items: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB"]
  },
  {
    category: "Core CS",
    items: ["DSA", "OOPS", "DBMS", "OS"]
  },
  {
    category: "Tools",
    items: ["Git", "VS Code", "Eclipse", "Unity 3D"]
  }
];

export const projects = [
  {
    title: "Bus Tracker Application",
    problem:
      "Commuters and students often struggle with uncertainty around bus arrival times, leading to delays, confusion, and poor travel experience.",
    techStack: ["Flutter", "Java", "MongoDB", "Google Maps API"],
    bullets: [
      "Implemented real-time GPS tracking so users can see live bus locations on a map.",
      "Built a Java-based backend for secure authentication, session handling, and live status updates.",
      "Integrated Google Maps for route visualization, stop markers, and distance estimations.",
      "Focused on performance and responsiveness to ensure smooth updates even on low-end devices."
    ],
    ctaLabel: "View on GitHub",
    href: "https://github.com/malai-athelete"
  },
  {
    title: "Earth Layers Exploration VR Simulator",
    problem:
      "Traditional 2D diagrams make it hard for students to truly visualize and remember complex Earth science concepts.",
    techStack: ["Unity 3D", "C#"],
    bullets: [
      "Designed an immersive VR experience for exploring different layers of the Earth in 3D.",
      "Created interactive hotspots and tooltips that explain each layer with visuals and micro-interactions.",
      "Built a quiz module that reinforces learning and tracks user answers and progress.",
      "Optimized performance for smooth VR rendering and reduced motion sickness."
    ],
    ctaLabel: "View Details",
    href: "https://github.com/malai-athelete"
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "SASTRA University",
    period: "2024 – Present",
    cgpa: "CGPA: 7.4"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Bishop Heber College",
    period: "2021 – 2024",
    cgpa: "CGPA: 7.4"
  }
];

export const strengths = [
  {
    title: "Problem-Solving Mindset",
    description:
      "I enjoy breaking down complex problems into smaller, clearer pieces and approaching them methodically with data structures, algorithms, and clean code."
  },
  {
    title: "Fast Learner",
    description:
      "I actively explore new tools, frameworks, and patterns, and I’m comfortable ramping up quickly in new codebases or tech stacks."
  },
  {
    title: "Team Collaboration",
    description:
      "I value clear communication, ownership, and feedback. I enjoy pair programming, code reviews, and working closely with designers and backend engineers."
  },
  {
    title: "Adaptability",
    description:
      "I am flexible with requirements, environments, and constraints, and I can adjust my approach based on feedback and business priorities."
  }
];

