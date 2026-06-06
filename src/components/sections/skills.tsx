"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import { SkillIcon } from "@/lib/skill-icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: index * 0.05,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-1/2 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[130px]" />
        <div className="absolute right-1/4 top-1/4 h-[300px] w-[400px] rounded-full bg-secondary/10 blur-[110px]" />
      </div>

      <div className="section-container relative">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and capabilities behind scalable backend architecture and product innovation."
          variant="slide-left"
        />

        <div className="mt-14 space-y-12 sm:mt-16">
          {skillCategories.map((group, groupIndex) => (
            <FadeIn key={group.category} delay={groupIndex * 0.08}>
              <div>
                <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {group.category}
                </h3>

                <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,240px))] gap-3 sm:gap-4">
                  {group.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      custom={skillIndex + groupIndex * 4}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-40px" }}
                      variants={cardVariants}
                      whileHover={{ y: -4 }}
                      className="skill-card group"
                    >
                      <div className="skill-card-icon">
                        <SkillIcon icon={skill.icon} />
                      </div>
                      <span className="skill-card-name">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
