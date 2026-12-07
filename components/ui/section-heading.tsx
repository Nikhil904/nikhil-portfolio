'use client';
import { motion, useReducedMotion } from 'framer-motion';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  const reduce = useReducedMotion();
  const words = title.split(' ');

  return (
    <motion.div
      className="section-heading"
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      <motion.span
        className="eyebrow"
        variants={{
          hidden: { opacity: 0, x: -14 },
          show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
        }}
      >
        <span className="eyebrow-dot" />
        {eyebrow}
      </motion.span>

      <h2 aria-label={title}>
        {words.map((w, i) => (
          <span key={i}>
            <span className="mask-word" aria-hidden>
              <motion.span
                className="mask-inner"
                variants={{
                  hidden: { y: '115%' },
                  show: { y: 0, transition: { duration: 0.85, ease } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </h2>

      {copy && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
          }}
        >
          {copy}
        </motion.p>
      )}
    </motion.div>
  );
}