"use client";

import { motion } from "framer-motion";
import {
  Server,
  Database,
  Network,
  Cpu,
  Workflow,
  Cloud,
} from "lucide-react";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";

const floatingCards = [
  { icon: Server, label: "FastAPI", x: -120, y: -80, delay: 0 },
  { icon: Database, label: "PostgreSQL", x: 100, y: -60, delay: 0.15 },
  { icon: Network, label: "REST APIs", x: -90, y: 90, delay: 0.3 },
  { icon: Cpu, label: "Services", x: 110, y: 70, delay: 0.45 },
  { icon: Workflow, label: "Pipelines", x: 0, y: -120, delay: 0.2 },
  { icon: Cloud, label: "Deploy", x: 0, y: 110, delay: 0.35 },
];

export function HeroVisual() {
  const { x, y } = useMouseParallax(0.015);

  return (
    <div className="relative flex h-[420px] w-full items-center justify-center sm:h-[480px] lg:h-[520px]">
      <motion.div
        style={{ x, y }}
        className="relative h-full w-full max-w-lg"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute h-64 w-64 rounded-full border border-dashed border-primary/20 sm:h-80 sm:w-80"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            className="absolute h-48 w-48 rounded-full border border-dashed border-secondary/25 sm:h-60 sm:w-60"
          />
        </div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="glass-strong glow-primary absolute left-1/2 top-1/2 z-10 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl sm:h-44 sm:w-44"
        >
          <div className="mb-2 flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-2 w-2 rounded-full bg-primary"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
          <Server className="h-10 w-10 text-primary sm:h-12 sm:w-12" />
          <p className="mt-2 font-mono text-xs text-muted">API Gateway</p>
          <motion.div
            className="absolute -bottom-8 left-1/2 h-16 w-px -translate-x-1/2 bg-gradient-to-b from-primary/60 to-transparent"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        <svg
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {floatingCards.map((_, i) => (
            <motion.line
              key={i}
              x1="50%"
              y1="50%"
              x2={`${50 + (floatingCards[i].x / 8)}%`}
              y2={`${50 + (floatingCards[i].y / 6)}%`}
              stroke="url(#lineGrad)"
              strokeWidth="1"
              className="flow-line"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
            />
          ))}
        </svg>

        {floatingCards.map(({ icon: Icon, label, x: cx, y: cy, delay }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -8, 0],
            }}
            transition={{
              opacity: { delay: 0.4 + delay },
              scale: { delay: 0.4 + delay },
              y: { duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              left: `calc(50% + ${cx}px)`,
              top: `calc(50% + ${cy}px)`,
            }}
            className="glass glow-hover absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl px-3 py-2"
          >
            <Icon className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs text-foreground/90">{label}</span>
          </motion.div>
        ))}

        <motion.div
          className="absolute left-1/2 top-[18%] flex -translate-x-1/2 gap-2 font-mono text-[10px] text-primary/80"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>GET</span>
          <span className="text-muted">/api/v1/health</span>
          <span className="text-emerald-400">200</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
