"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export type ScrollVariant = "fade-up" | "fade-in" | "slide-left" | "slide-right";

interface FadeInProps extends HTMLMotionProps<"div"> {
  delay?: number;
  variant?: ScrollVariant;
  /** @deprecated use variant */
  direction?: ScrollVariant;
}

const variantOffsets: Record<ScrollVariant, { x?: number; y?: number }> = {
  "fade-up": { y: 28 },
  "fade-in": {},
  "slide-left": { x: 40 },
  "slide-right": { x: -40 },
};

export function FadeIn({
  children,
  className,
  delay = 0,
  variant,
  direction,
  ...props
}: FadeInProps) {
  const v = variant ?? direction ?? "fade-up";
  return (
    <motion.div
      initial={{ opacity: 0, ...variantOffsets[v] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
