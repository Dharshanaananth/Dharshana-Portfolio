"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { heroRotatingTitles } from "@/lib/data";

const VISIBLE_MS = 2600;
const TRANSITION = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

export function HeroRotatingText() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % heroRotatingTitles.length);
    }, VISIBLE_MS);

    return () => clearInterval(id);
  }, [reduceMotion]);

  const title = heroRotatingTitles[index];

  if (reduceMotion) {
    return (
      <p className="font-display mt-5 text-xl font-semibold tracking-tight text-primary sm:text-2xl md:text-3xl hero-rotating-text">
        {heroRotatingTitles[0]}
      </p>
    );
  }

  return (
    <div
      className="relative mt-5 h-11 overflow-hidden sm:h-12 md:h-14"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={TRANSITION}
          className="font-display absolute inset-x-0 top-0 text-xl font-semibold tracking-tight text-primary sm:text-2xl md:text-3xl hero-rotating-text"
        >
          {title}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
