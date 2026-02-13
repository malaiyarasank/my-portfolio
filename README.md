# Malaiyarasan K — Portfolio

Modern, responsive personal portfolio for **Malaiyarasan K (MCA Student | Software Developer)** built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

You can deploy the `dist` folder to:

- GitHub Pages
- Netlify
- Vercel
- Any static hosting provider

For GitHub Pages with a separate branch, you can use:

```bash
npm run build
# then push the dist/ folder to your gh-pages branch
```

## Resume & Contact Form

- **Resume:** Place your resume PDF as `public/resume.pdf`. The Hero "Download Resume" button uses the `download` attribute so the file downloads instead of opening in a new tab.
- **Contact form (EmailJS):** To send messages to your email from the form:
  1. Sign up at [EmailJS](https://www.emailjs.com/).
  2. Add an Email Service (e.g. Gmail) and set the receiving address to your email.
  3. Create an email template with variables: `from_name`, `from_email`, `message`.
  4. Copy `.env.example` to `.env` and set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from your EmailJS dashboard.

## Notes

- Sections included: Hero, About, Skills, Projects, Education, Strengths, Contact.
- Animations are implemented with **Framer Motion** (fade, slide, stagger).
- UI uses a dark theme with gradients, glassmorphism cards, and smooth hover states.

