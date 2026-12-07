"use client";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section-wrap section-block">
      <SectionHeading
        eyebrow="A LITTLE ABOUT ME"
        title="Engineering meets experience."
        copy="I care about the details behind great digital products — from the first interaction to the last pixel."
      />

      <div className="about-grid">
        <Reveal className="reveal-item" direction="left" distance={36}>
          <div className="about-main glass-card">
            <motion.div
              variants={stagger}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.span className="card-index" variants={item}>
                01 / ABOUT
              </motion.span>
              <motion.h3 variants={item}>
                Turning complex ideas into <em>simple experiences.</em>
              </motion.h3>
              <motion.p variants={item}>{profile.summary}</motion.p>
              <motion.p variants={item}>
                I enjoy collaborating with teams, learning emerging technologies
                and continuously improving the quality of the products I help
                build.
              </motion.p>
              <motion.a className="text-link" href="#contact" variants={item}>
                Let&apos;s build something <ArrowUpRight size={16} />
              </motion.a>
            </motion.div>
          </div>
        </Reveal>

        <div className="stats-column">
          <Reveal className="reveal-item" direction="right" delay={0.08}>
            <div className="stat-card glass-card">
              <span className="stat-number">
                <CountUp to={5} pad={2} suffix={<span>+</span>} />
              </span>
              <span className="stat-label">Years of experience</span>
            </div>
          </Reveal>

          <Reveal className="reveal-item" direction="right" delay={0.16}>
            <div className="stat-card glass-card">
              <span className="stat-number">
                React<span>.</span>
              </span>
              <span className="stat-label">Core specialization</span>
            </div>
          </Reveal>

          <Reveal className="reveal-item reveal-span" delay={0.24}>
            <div className="stat-card glass-card stat-card-accent">
              <motion.span
                style={{ display: "inline-flex" }}
                animate={
                  reduce ? {} : { rotate: [0, 16, -10, 0], scale: [1, 1.18, 1] }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles size={19} />
              </motion.span>
              <span className="stat-label">
                Curious by nature.
                <br />
                Focused on impact.
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
