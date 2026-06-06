"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { projects, siteConfig } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export function Projects() {
  return (
    <section id="projects" className="section-padding relative scroll-mt-24">
      <div className="section-container">
        <SectionHeading
          title="Featured Projects"
          subtitle="Production-minded builds across IoT, health tech, and backend engineering."
          variant="fade-up"
        />

        <div className="mt-16 grid auto-rows-fr gap-4 lg:grid-cols-4">
          {projects.map((project, i) => (
            <FadeIn
              key={project.id}
              delay={i * 0.1}
              variant={i % 2 === 0 ? "slide-left" : "slide-right"}
              className={project.span}
            >
              <motion.article
                whileHover={{ y: -6 }}
                className="glass glow-hover group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl p-6 lg:p-8"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-50" />

                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-primary">
                      {project.featured ? "Featured" : "Lab"}
                    </span>
                    <h3 className="font-display mt-2 text-xl font-bold sm:text-2xl">
                      {project.title}
                    </h3>
                  </div>
                  <Layers className="h-8 w-8 shrink-0 text-primary/40 group-hover:text-primary transition-colors" />
                </div>

                <p className="relative mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="relative mt-4 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-xs text-foreground/80"
                    >
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-glass-border bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="relative mt-6 flex flex-wrap gap-2 border-t border-glass-border pt-4">
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </Button>
                  <Button variant="secondary" size="sm" asChild>
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaLinkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
