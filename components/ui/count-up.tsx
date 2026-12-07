"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Counts up when scrolled into view.
 *   <CountUp to={5} pad={2} suffix={<span>+</span>} />   → 00 … 05+
 */
export function CountUp({
  to,
  duration = 1.6,
  pad = 0,
  suffix,
}: {
  to: number;
  duration?: number;
  pad?: number;
  suffix?: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setVal,
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className="count-up">
      {String(Math.round(val)).padStart(pad, "0")}
      {suffix}
    </span>
  );
}
