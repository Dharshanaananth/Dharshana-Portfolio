"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/sections/hero-visual";
import { HeroRotatingText } from "@/components/sections/hero-rotating-text";

const social = [
  { href: siteConfig.github, icon: FaGithub, label: "GitHub", external: true },
  {
    href: siteConfig.linkedin,
    icon: FaLinkedin,
    label: "LinkedIn",
    external: true,
  },
  {
    href: `mailto:${siteConfig.email}`,
    icon: FaEnvelope,
    label: "Email",
    external: false,
  },
] as const;

function scrollToProjects(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-12 lg:min-h-screen lg:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full blur-[120px] animate-pulse-glow"
        style={{ background: "var(--hero-blob-1)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-1/4 h-80 w-80 rounded-full blur-[100px] animate-pulse-glow"
        style={{ background: "var(--hero-blob-2)", animationDelay: "2s" }}
        aria-hidden
      />

      <div className="section-container relative z-10 w-full">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
              {siteConfig.primaryRole}
            </p>

            <h1 className="font-display mt-4 text-6xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              {siteConfig.displayName}
            </h1>

            <HeroRotatingText />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-lg text-base leading-relaxed text-foreground/75 sm:text-lg sm:leading-relaxed"
            >
              {siteConfig.heroSummary}
            </motion.p>

            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button size="lg" asChild>
                <a href="#projects" onClick={scrollToProjects}>
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a
                  href={siteConfig.resumeUrl}
                  download={siteConfig.resumeFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {social.map(({ href, icon: Icon, label, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={label}
                  className="glass glow-hover rounded-xl p-3 text-muted transition-colors hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="hidden sm:block"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
