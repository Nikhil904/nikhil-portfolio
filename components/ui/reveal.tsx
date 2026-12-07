'use client';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Direction = 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';

function offset(direction: Direction, distance: number) {
  switch (direction) {
    case 'down':
      return { y: -distance };
    case 'left':
      return { x: distance };
    case 'right':
      return { x: -distance };
    case 'scale':
      return { scale: 0.94 };
    case 'none':
      return {};
    default:
      return { y: distance };
  }
}

/** Single element reveal. Same API as before, plus `direction` and `distance`. */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 26,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  distance?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, filter: 'blur(5px)', ...offset(direction, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered reveal for grids and lists.
 *
 *   <RevealGroup className="skills-grid">
 *     {items.map(i => <RevealItem key={i.id}><div className="skill-card glass-card">…</div></RevealItem>)}
 *   </RevealGroup>
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`reveal-item${className ? ` ${className}` : ''}`}
      variants={{
        hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
        show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease } },
      }}
    >
      {children}
    </motion.div>
  );
}