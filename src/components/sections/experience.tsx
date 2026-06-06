"use client";

import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { CareerProgression } from "@/components/sections/career-progression";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none" />
      <div className="section-container relative">
        <SectionHeading
          title="Experience"
          subtitle="Professional growth at Icity Technologies — from product engineering to backend leadership."
          variant="fade-up"
        />

        <CareerProgression />

        <div className="relative mx-auto max-w-3xl">
          <div
            className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-primary/20 sm:left-6"
            aria-hidden
          />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <FadeIn
                key={`${job.role}-${job.period}`}
                delay={i * 0.1}
                variant={i % 2 === 0 ? "slide-left" : "slide-right"}
              >
                <div className="relative flex gap-6 sm:gap-8">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background sm:h-12 sm:w-12">
                    <Briefcase className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                  </div>

                  <div className="glass glow-hover flex-1 rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold sm:text-xl">
                          {job.role}
                        </h3>
                        <p className="mt-1 font-medium text-primary">
                          {job.company}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          job.current
                            ? "bg-primary/15 text-primary"
                            : "bg-card text-muted border border-glass-border"
                        }`}
                      >
                        {job.period}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {job.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex gap-2 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
