'use client';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function Background() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // far-away layers drift down slower than the page scrolls, which gives depth
  const yOne = useTransform(scrollY, [0, 4000], [0, 900]);
  const yTwo = useTransform(scrollY, [0, 4000], [0, 1400]);
  const yThree = useTransform(scrollY, [0, 4000], [0, 500]);
  const yGrid = useTransform(scrollY, [0, 4000], [0, 240]);
  const layer = (y: typeof yOne) => (reduce ? undefined : { y });

  return (
    <div className="background-effects" aria-hidden="true">
      <motion.div className="parallax-layer" style={layer(yOne)}>
        <div className="ambient ambient-one" />
      </motion.div>
      <motion.div className="parallax-layer" style={layer(yTwo)}>
        <div className="ambient ambient-two" />
      </motion.div>
      <motion.div className="parallax-layer" style={layer(yThree)}>
        <div className="ambient ambient-three" />
        <div className="ambient ambient-four" />
      </motion.div>

      <motion.div className="parallax-layer" style={layer(yGrid)}>
        <div className="grid-overlay" />
      </motion.div>

      {!reduce &&
        Array.from({ length: 22 }, (_, i) => (
          <motion.i
            key={i}
            className="particle"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: 2 + (i % 3),
              height: 2 + (i % 3),
            }}
            animate={{ y: [0, -28, 0], opacity: [0.1, 0.65, 0.1], scale: [0.7, 1, 0.7] }}
            transition={{
              duration: 5 + (i % 5),
              repeat: Infinity,
              delay: i * 0.23,
              ease: 'easeInOut',
            }}
          />
        ))}
    </div>
  );
}