"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Global pointer effects (mounted once in layout.tsx):
 *  1. A soft violet glow that trails the cursor behind the page content.
 *  2. A spotlight inside every `.glass-card` that follows the cursor
 *     (sets --mx / --my, the CSS does the rest), so existing cards upgrade
 *     without touching their component files.
 * Both are skipped on touch devices.
 */
export function Interactions() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 140, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 140, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const target = e.target as HTMLElement | null;
        const card = target?.closest?.(
          ".glass-card, [data-spotlight]",
        ) as HTMLElement | null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden className="cursor-glow" style={{ x: sx, y: sy }} />
  );
}
