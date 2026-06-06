"use client";

import { motion } from "framer-motion";
import type { ScrollVariant } from "@/components/shared/fade-in";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
  variant?: ScrollVariant;
}

const offsets = {
  "fade-up": { y: 24 },
  "fade-in": {},
  "slide-left": { x: 32 },
  "slide-right": { x: -32 },
};

export function SectionHeading({
  title,
  subtitle,
  badge,
  align = "left",
  variant = "fade-up",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[variant] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={align === "center" ? "text-center" : ""}
    >
      {badge && (
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
          {badge}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] ${align === "center" ? "mx-auto" : ""}`}
      >
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base text-muted sm:text-lg ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
