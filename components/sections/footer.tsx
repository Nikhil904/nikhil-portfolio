'use client';
import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Floating button that appears after scrolling; the ring fills with page progress. */
function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 600));

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, scale: 0.6, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 12 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
          <svg className="ring" viewBox="0 0 48 48" aria-hidden>
            <circle className="ring-track" cx="24" cy="24" r="22" />
            <motion.circle className="ring-bar" cx="24" cy="24" r="22" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  const reduce = useReducedMotion();

  return (
    <>
      <motion.footer
        className="site-footer"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease }}
      >
        <a href="#home" className="brand">
          <span className="brand-mark">NJ</span>
          <span>
            Nikhil Jain<span className="brand-period">.</span>
          </span>
        </a>
        <span>Designed &amp; built with care using Next.js.</span>
        <a href="#home" className="back-top">
          Back to top <span className="back-top-arrow">↑</span>
        </a>
        <span className="copyright">© {new Date().getFullYear()} Nikhil Jain</span>
      </motion.footer>
      <BackToTop />
    </>
  );
}