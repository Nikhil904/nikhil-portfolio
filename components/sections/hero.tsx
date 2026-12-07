'use client';
import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Cpu, Layers3, Sparkles, Zap } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Magnetic } from '@/components/ui/magnetic';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const NAME = ['Nikhil', 'Jain'];

const codeLines = [
  <>
    <b className="syntax-purple">const</b> <b className="syntax-blue">developer</b> = {'{'}
  </>,
  <>
    &nbsp; name: <b className="syntax-green">&quot;Nikhil Jain&quot;</b>,
  </>,
  <>
    &nbsp; role: <b className="syntax-green">&quot;Frontend Engineer&quot;</b>,
  </>,
  <>
    &nbsp; experience: <b className="syntax-orange">5+</b>,
  </>,
  <>&nbsp; focus: [</>,
  <>
    &nbsp;&nbsp; <b className="syntax-green">&quot;React.js&quot;</b>,{' '}
    <b className="syntax-green">&quot;Next.js&quot;</b>,
  </>,
  <>
    &nbsp;&nbsp; <b className="syntax-green">&quot;UI Engineering&quot;</b>
  </>,
  <>&nbsp; ],</>,
  <>
    &nbsp; mindset: <b className="syntax-green">&quot;Build with purpose&quot;</b>
  </>,
  <>
    {'}'};<span className="typing-cursor" />
  </>,
];

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Scroll: hero copy drifts up and fades as you leave the section
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Pointer: 3D tilt + depth parallax on the visual
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 90, damping: 18 });
  const spy = useSpring(py, { stiffness: 90, damping: 18 });
  const rotY = useTransform(spx, [-0.5, 0.5], [-17, -1]); // rests at -9deg
  const rotX = useTransform(spy, [-0.5, 0.5], [9, -1]); // rests at 4deg
  const bubbleX = useTransform(spx, [-0.5, 0.5], [-16, 16]);
  const floatX = useTransform(spx, [-0.5, 0.5], [18, -18]);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  const fade = (delay: number, y = 18) => ({
    initial: reduce ? (false as const) : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section id="home" ref={ref} className="hero section-wrap">
      <motion.div className="hero-copy" style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
        <motion.div {...fade(0.1, 12)}>
          <span className="availability">
            <span className="pulse-dot" /> Open to exciting opportunities
          </span>
        </motion.div>

        <motion.p
          className="hero-kicker"
          initial={reduce ? false : { opacity: 0, letterSpacing: '8px' }}
          animate={{ opacity: 1, letterSpacing: '3px' }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
        >
          HELLO, I&apos;M
        </motion.p>

        <h1 aria-label="Nikhil Jain">
          {NAME.map((word, i) => (
            <span key={word}>
              <span className="mask-word" aria-hidden>
                <motion.span
                  className="mask-inner"
                  initial={reduce ? false : { y: '112%', rotate: 3 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1, delay: 0.35 + i * 0.12, ease }}
                >
                  {word}
                </motion.span>
              </span>
              {i < NAME.length - 1 ? ' ' : null}
            </span>
          ))}
          <motion.span
            className="hero-spark"
            initial={reduce ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 12 }}
          >
            ✳
          </motion.span>
        </h1>

        <motion.div className="role-line" {...fade(0.6, 10)}>
          <motion.span
            className="role-dash"
            style={{ transformOrigin: 'left' }}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
          />
          Frontend Developer <span className="role-plus">/</span> React.js{' '}
          <span className="role-plus">/</span> Next.js
        </motion.div>

        <motion.p className="hero-description" {...fade(0.7)}>
          {profile.headline} With <strong>{profile.experience}</strong> of experience, I bring ideas
          to life through thoughtful engineering and polished interfaces.
        </motion.p>

        <motion.div className="hero-actions" {...fade(0.8)}>
          <Magnetic>
            <a className="button button-primary" href={profile.resumePath} download>
              Download Resume <ArrowDown size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a className="button button-ghost" href="#projects">
              Explore projects <ArrowUpRight size={16} />
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          className="hero-meta"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <span>
            <Code2 size={15} /> React · Next.js · TypeScript
          </span>
          <span>
            <span className="meta-separator" /> Based in {profile.location}
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-art"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        initial={reduce ? false : { opacity: 0, scale: 0.88, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.3, ease }}
      >
        <div className="hero-art-halo" />
        <div className="hero-orbit orbit-a" />
        <div className="hero-orbit orbit-b" />

        <motion.div
          className="tech-float float-react"
          style={{ x: floatX }}
          animate={reduce ? {} : { y: [0, -12, 0], rotate: [0, 7, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Code2 />
        </motion.div>
        <motion.div
          className="tech-float float-cpu"
          style={{ x: floatX }}
          animate={reduce ? {} : { y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Cpu />
        </motion.div>
        <motion.div
          className="tech-float float-layers"
          style={{ x: floatX }}
          animate={reduce ? {} : { y: [0, -9, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Layers3 />
        </motion.div>

        <motion.div className="dev-console" style={reduce ? undefined : { rotateY: rotY, rotateX: rotX }}>
          <div className="console-top">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>nikhil@developer: ~/portfolio</span>
            <span className="console-live">
              <i /> LIVE
            </span>
          </div>

          <div className="console-body">
            <aside>
              {codeLines.map((_, i) => (
                <span key={i}>{String(i + 1).padStart(2, '0')}</span>
              ))}
            </aside>
            <motion.div
              className="console-code"
              initial={reduce ? false : 'hidden'}
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } } }}
            >
              {codeLines.map((line, i) => (
                <motion.p
                  key={i}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
                  }}
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>
          </div>

          <div className="console-bottom">
            <span>
              <Zap size={13} /> Performance-minded
            </span>
            <span>● All systems operational</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-bubble bubble-one"
          style={{ x: bubbleX }}
          animate={reduce ? {} : { y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles size={15} />
          <span>
            <b>Thoughtful UI</b>
            <small>Details matter</small>
          </span>
        </motion.div>
        <motion.div
          className="hero-bubble bubble-two"
          style={{ x: bubbleX }}
          animate={reduce ? {} : { y: [0, 9, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="bubble-check">✓</span>
          <span>
            <b>Clean architecture</b>
            <small>Built to scale</small>
          </span>
        </motion.div>
      </motion.div>

      <a href="#about" className="scroll-cue">
        <span className="scroll-line" /> Scroll to explore
      </a>
    </section>
  );
}