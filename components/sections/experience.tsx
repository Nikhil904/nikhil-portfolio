'use client';
import { useRef } from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { experience } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/ui/reveal';

export function Experience() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // the glowing line draws itself down the timeline as you scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <section id="experience" className="section-wrap section-block">
      <SectionHeading
        eyebrow="THE JOURNEY"
        title="Where I've grown."
        copy="A career shaped by building products, solving problems and learning with every release."
      />

      <div className="timeline" ref={ref}>
        <motion.span className="timeline-progress" style={{ scaleY }} aria-hidden />

        {experience.map((job, i) => (
          <Reveal key={job.company} direction="right" distance={34} delay={i * 0.06}>
            <div className="timeline-item">
              <motion.div
                className="timeline-marker"
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
              >
                <BriefcaseBusiness size={15} />
              </motion.div>

              <div className="timeline-card glass-card">
                <div className="timeline-top">
                  <div>
                    <span className="timeline-index">0{i + 1} / EXPERIENCE</span>
                    <h3>{job.company}</h3>
                    <span className="timeline-role">{job.role}</span>
                  </div>
                  <span className="timeline-period">{job.period}</span>
                </div>
                <p>{job.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}