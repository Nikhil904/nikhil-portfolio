"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";

const email = profile.email;
const whatsapp = `https://wa.me/91${profile.whatsapp}`;

const socialLinks = [
  {
    label: "LinkedIn",
    detail: "Let’s connect professionally",
    href: profile.linkedin,
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    detail: "Explore my code & projects",
    href: profile.github,
    Icon: Github,
  },
  {
    label: "WhatsApp",
    detail: "Send me a quick message",
    href: whatsapp,
    Icon: MessageCircle,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="section-wrap contact-section">
      <div className="contact-orb contact-orb-one" />
      <div className="contact-orb contact-orb-two" />

      <SectionHeading
        eyebrow="HAVE A PROJECT IN MIND?"
        title="Let's build something great."
        copy="Have an opportunity, a project idea, or simply want to connect? I’d love to hear from you."
      />

      <Reveal className="contact-shell" direction="scale">
        <div className="contact-topline">
          <span className="contact-label">
            <span className="contact-live-dot" /> AVAILABLE FOR NEW
            OPPORTUNITIES
          </span>
          <span className="contact-location">
            <MapPin size={14} /> Open to opportunities across India
          </span>
        </div>

        <div className="contact-main-grid">
          <div className="contact-intro">
            <motion.div
              className="contact-icon-large"
              animate={
                reduceMotion ? {} : { y: [0, -6, 0], rotate: [0, -4, 0] }
              }
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Mail size={25} />
            </motion.div>
            <span className="contact-kicker">DROP ME A LINE</span>
            <h3>
              Let’s start a <span>conversation.</span>
            </h3>
            <p>
              I’m open to full-time roles and freelance collaborations. If you
              think we could build something meaningful together, my inbox is
              always open.
            </p>
            <Magnetic strength={0.25}>
              <a
                className="contact-primary-cta"
                href={`mailto:${email}?subject=${encodeURIComponent("Let’s connect")}`}
              >
                Say hello <ArrowUpRight size={18} />
              </a>
            </Magnetic>
          </div>

          <div className="contact-details" data-spotlight>
            <span className="contact-label">PREFERRED CONTACT</span>
            <div className="contact-email-row">
              <div className="contact-email-copy">
                <span>Email me at</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <motion.button
                className={`contact-copy-button${copied ? " is-copied" : ""}`}
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                whileTap={reduceMotion ? undefined : { scale: 0.94 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    className="copy-swap"
                    initial={{ opacity: 0, y: 8, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.85 }}
                    transition={{ duration: 0.22 }}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>

            <div className="contact-divider" />
            <span className="contact-label">FIND ME ONLINE</span>
            <motion.div
              className="contact-social-list"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: reduceMotion ? 0 : 0.1 },
                },
              }}
            >
              {socialLinks.map(({ label, detail, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-link"
                  variants={{
                    hidden: reduceMotion ? {} : { opacity: 0, x: 16 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reduceMotion ? undefined : { x: 5 }}
                >
                  <span className="contact-social-icon">
                    <Icon size={18} />
                  </span>
                  <span className="contact-social-copy">
                    <strong>{label}</strong>
                    <small>{detail}</small>
                  </span>
                  <ArrowUpRight className="contact-social-arrow" size={17} />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="contact-bottomline">
          <span>
            <Sparkles size={14} /> Open to full-time opportunities & freelance
            projects
          </span>
          <a href="#home">
            Back to top <ArrowDownRight size={14} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
