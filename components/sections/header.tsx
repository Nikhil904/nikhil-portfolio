'use client';
import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
const ids = nav.map((n) => n.href.slice(1));
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Header() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('home');

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Shrink + blur after scrolling, hide on scroll down, reveal on scroll up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (reduce || open) {
      setHidden(false);
      return;
    }
    if (y > prev + 4) setHidden(y > 480);
    else if (y < prev - 4) setHidden(false);
  });

  // Highlight the section currently in view
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock page scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden />

      <motion.header
        className="nav-shell"
        initial={reduce ? false : { y: -80, opacity: 0 }}
        animate={{ y: hidden ? -96 : 0, opacity: 1 }}
        transition={{ duration: 0.55, ease }}
      >
        <motion.div
          className={`nav-bar${scrolled ? ' is-scrolled' : ''}`}
          animate={{ maxWidth: scrolled ? 1040 : 1280 }}
          transition={{ duration: 0.6, ease }}
        >
          <a href="#home" className="brand" aria-label="Nikhil Jain home">
            <span className="brand-mark">NJ</span>
            <span>
              Nikhil Jain<span className="brand-period">.</span>
            </span>
          </a>

          <nav className="nav-menu" aria-label="Primary">
            {nav.map((n) => {
              const id = n.href.slice(1);
              const isActive = active === id;
              return (
                <a key={n.href} href={n.href} className={`nav-link${isActive ? ' is-active' : ''}`}>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{n.label}</span>
                </a>
              );
            })}
          </nav>

          <a className="nav-cta nav-cta-desktop" href="#contact">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>

          <button
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                className="nav-mobile"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.28, ease }}
              >
                {nav.map((n, i) => (
                  <motion.a
                    key={n.href}
                    href={n.href}
                    className={active === n.href.slice(1) ? 'is-active' : undefined}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.35, ease }}
                  >
                    {n.label}
                  </motion.a>
                ))}
                <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
                  Let&apos;s talk <ArrowUpRight size={15} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.header>

      {/* keeps the page layout the same now that the header floats */}
      <div className="header-spacer" aria-hidden />
    </>
  );
}