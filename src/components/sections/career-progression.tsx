"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { careerProgression } from "@/lib/data";
import { FadeIn } from "@/components/shared/fade-in";

export function CareerProgression() {
  return (
    <FadeIn variant="fade-in" className="mb-16">
      <h3 className="font-display text-center text-xl font-bold sm:text-2xl">
        <span className="gradient-text">Career Progression</span>
      </h3>
      <p className="mx-auto mt-2 max-w-lg text-center text-sm text-muted">
        Product Developer → Backend Developer → Lead Backend Developer &
        Innovations
      </p>

      <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-0">
        {careerProgression.map((step, i) => (
          <div key={step.role} className="flex w-full flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className={`glass glow-hover w-full rounded-2xl p-5 text-center sm:p-6 ${
                "current" in step && step.current ? "ring-1 ring-primary/40" : ""
              }`}
            >
              {"current" in step && step.current && (
                <span className="mb-2 inline-block rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  Current
                </span>
              )}
              <p className="font-display text-lg font-bold text-foreground">
                {step.role}
              </p>
              <p className="mt-1 text-sm text-primary">{step.company}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                {step.summary}
              </p>
            </motion.div>

            {i < careerProgression.length - 1 && (
              <div className="flex flex-col items-center py-3 text-primary/70">
                <ArrowDown className="h-5 w-5 animate-pulse" aria-hidden />
              </div>
            )}
          </div>
        ))}
      </div>
    </FadeIn>
  );
}
