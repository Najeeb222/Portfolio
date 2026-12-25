"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

/** A number that counts up from zero when it comes on the screen. */
const Count = ({ to }: { to: number }) => {
  const number = useRef<HTMLSpanElement>(null);
  const seen = useInView(number, { once: true });

  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = animate(0, to, {
      duration: 1.4,
      delay: 0.25,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (now) => number.current && (number.current.textContent = String(Math.round(now))),
    });
    return () => run.complete();
  }, [seen, to]);

  return <span ref={number}>{to}</span>;
};

export default Count;
