"use client";

import { motion } from "motion/react";
import {
  Layout,
  Server,
  Palette,
  Sparkles,
  Database,
  Wrench,
  CloudCog,
  type LucideIcon,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const iconMap: Record<string, LucideIcon> = {
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  "Deployment": CloudCog,
  "UI/UX": Palette,
  Tools: Wrench,
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 bg-transparent relative z-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col mb-12 sm:mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs font-mono text-accent tracking-widest uppercase">
                TECHNICAL PROFICIENCY
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Skills & Expertise
            </h2>
          </div>
          <p className="text-muted max-w-md text-sm leading-relaxed">
            Kumpulan keahlian teknis dalam pemrograman web Laravel, UI/UX design, basis data, dan alat pengembang.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((cat, idx) => {
            const Icon = iconMap[cat.category] || Sparkles;
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel p-8 rounded-3xl border border-border/40 hover:border-accent/30 transition-all group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-foreground/5 text-accent group-hover:rotate-12 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{cat.category}</h3>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {cat.skills.map((skill: { name: string; level: number }) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3 text-sm font-mono text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-accent "
                      />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
