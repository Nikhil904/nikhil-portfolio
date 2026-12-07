"use client";
import { Code2, Database, Layers3, Wrench } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const icons = [Code2, Layers3, Database, Wrench];

// tags pop in one after another once their card has appeared
const chip: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.3 + i * 0.045, duration: 0.45, ease },
  }),
};

export function Skills() {
  return (
    <section id="skills" className="section-wrap section-block">
      <SectionHeading
        eyebrow="MY TOOLKIT"
        title="Technologies I work with."
        copy="A practical toolkit for building responsive, maintainable and scalable applications."
      />

      <RevealGroup className="skills-grid" stagger={0.1}>
        {skills.map((group, i) => {
          const Icon = icons[i % icons.length];
          return (
            <RevealItem key={group.group}>
              <div className="skill-card glass-card">
                <div className="skill-card-top">
                  <span className="skill-number">0{i + 1}</span>
                  <span className="skill-icon">
                    <Icon size={18} />
                  </span>
                </div>
                <h3>{group.group}</h3>
                <div className="skill-tags">
                  {group.items.map((s, j) => (
                    <motion.span key={s} variants={chip} custom={j}>
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
