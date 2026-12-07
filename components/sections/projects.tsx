'use client';
import { ArrowUpRight } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { projects } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/section-heading';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const chip: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.35 + i * 0.05, duration: 0.45, ease },
  }),
};

export function Projects() {
  return (
    <section id="projects" className="section-wrap section-block">
      <SectionHeading
        eyebrow="SELECTED WORK"
        title="A few things I've helped build."
        copy="A snapshot of product work and problem spaces I have contributed to. Some details are intentionally high-level."
      />

      <RevealGroup className="projects-list" stagger={0.14}>
        {projects.map((p, i) => (
          <RevealItem key={p.number}>
            <article className={`project-card glass-card project-card-${i + 1}`}>
              <div className="project-number">{p.number}</div>
              <div className="project-content">
                <div className="project-type">{p.type}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-stack">
                  {p.stack.map((t, j) => (
                    <motion.span key={t} variants={chip} custom={j}>
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
              <div className="project-arrow">
                <ArrowUpRight size={21} />
              </div>
              <div className={`project-shape shape-${i + 1}`} />
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}