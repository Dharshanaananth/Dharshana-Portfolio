"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { navLinks, siteConfig } from "@/lib/data";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  return (
    <header className="fixed top-0 z-50 w-full">
      <nav
        className="glass-strong mx-4 mt-4 flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 sm:mx-6 sm:px-4 sm:py-3 lg:mx-auto lg:max-w-7xl lg:px-6"
        aria-label="Main navigation"
      >
        <Link
          href="#home"
          className="font-display shrink-0 text-lg font-bold tracking-tight text-foreground"
        >
          <span className="text-primary">D</span>
          {siteConfig.displayName.slice(1)}
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative rounded-lg px-2.5 py-2 text-sm font-medium transition-colors lg:px-3",
                    isActive
                      ? "text-primary"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-primary"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            asChild
          >
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="default" size="sm" className="hidden md:inline-flex" asChild>
            <Link href="#contact">Contact</Link>
          </Button>
          <button
            type="button"
            className="rounded-lg p-2 text-foreground xl:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-strong mx-4 mt-2 rounded-2xl p-4 xl:hidden sm:mx-6"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 flex items-center gap-2 border-t border-glass-border pt-3">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium hover:bg-foreground/5 hover:text-primary"
                >
                  <FaGithub className="h-4 w-4" /> GitHub
                </a>
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
