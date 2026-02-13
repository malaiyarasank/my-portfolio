import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Section } from "./Layout";
import { personalInfo } from "../data/portfolioData";

// Environment Variables
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Initialize EmailJS once
if (PUBLIC_KEY) {
  emailjs.init(PUBLIC_KEY);
}

// Animation
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 }
  }
};

// Email Validation
const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [statusMessage, setStatusMessage] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validate Form
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("error");
      setStatusMessage("EmailJS is not configured correctly.");
      return;
    }

    if (!validate()) return;

    setStatus("sending");
    setStatusMessage("");

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        message: formData.message
      });

      setStatus("success");
      setStatusMessage("Message sent successfully! 🚀");

      setFormData({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      setStatusMessage("Failed to send message. Please try again.");
    }
  };

  const inputStyle =
    "w-full rounded-lg border bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:ring-2";

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's connect"
      kicker="Open to internships and full-time opportunities."
    >
      <div className="grid gap-8 lg:grid-cols-2">

        {/* Direct Links */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-2xl bg-slate-950/60 p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-white">
            Direct Links
          </h3>

          <div className="space-y-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="block rounded-lg border border-slate-700 px-4 py-2 text-slate-300 hover:border-cyan-400"
            >
              Email: {personalInfo.email}
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-slate-700 px-4 py-2 text-slate-300 hover:border-cyan-400"
            >
              GitHub ↗
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-slate-700 px-4 py-2 text-slate-300 hover:border-cyan-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-2xl bg-slate-950/60 p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-white">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className={`${inputStyle} ${errors.name ? "border-red-500" : "border-slate-700"}`}
                disabled={status === "sending"}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className={`${inputStyle} ${errors.email ? "border-red-500" : "border-slate-700"}`}
                disabled={status === "sending"}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className={`${inputStyle} ${errors.message ? "border-red-500" : "border-slate-700"}`}
                disabled={status === "sending"}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Status Message */}
            {statusMessage && (
              <p
                className={`text-sm ${
                  status === "success"
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {statusMessage}
              </p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-full bg-cyan-500 px-4 py-2 font-semibold text-black transition hover:bg-cyan-400 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
};
