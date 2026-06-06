"use client";

import { GraduationCap, Award } from "lucide-react";
import {
  aboutParagraphs,
  certifications,
  education,
  siteConfig,
} from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          title="About"
          subtitle={`${siteConfig.primaryRole} — backend engineering, product development, and innovation.`}
          variant="slide-right"
        />

        <div className="mt-14 max-w-3xl space-y-6">
          {aboutParagraphs.map((paragraph, i) => (
            <FadeIn
              key={i}
              delay={i * 0.08}
              variant={i % 2 === 0 ? "fade-up" : "fade-in"}
            >
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <FadeIn variant="slide-left">
            <div className="glass glow-hover h-full rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h3 className="font-display text-lg font-semibold">Education</h3>
              </div>
              <p className="mt-4 font-medium text-foreground">
                {education.institution}
              </p>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
              <p className="mt-2 text-sm text-primary">
                {education.period} · CGPA {education.cgpa}
              </p>
            </div>
          </FadeIn>

          <FadeIn variant="slide-right" delay={0.1}>
            <div className="glass glow-hover h-full rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="font-display text-lg font-semibold">
                  Certifications
                </h3>
              </div>
              <ul className="mt-4 space-y-2">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex gap-2 text-sm leading-relaxed text-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
