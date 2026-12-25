"use client";

import { motion } from "motion/react";
import {
  Code2,
  Cpu,
  Layers,
  Award,
  BrainCircuit,
  Wand2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const cardSurface =
  "glass-card border-border/60 transition-colors hover:border-accent/40";

export default function BentoGrid() {
  const { bento } = portfolioData;

  return (
    <section id="bento" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 bg-transparent relative z-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col mb-12 sm:mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs font-mono text-accent tracking-widest uppercase">
                {bento.badge}
              </span>
            </div>
          </div>
          <p className="text-foreground/85 max-w-2xl text-sm sm:text-base leading-relaxed">
            {bento.description}
          </p>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Card 1: Selected Projects / Core Stack (Large 2x2) */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`md:col-span-2 lg:col-span-2 p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between min-h-[320px] ${cardSurface}`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <Code2 className="w-8 h-8 text-accent" />
                <span className="text-xs font-mono text-muted uppercase">{bento.frontendCard.badge}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                {bento.frontendCard.title}
              </h3>
              <p className="text-foreground/85 text-sm leading-relaxed max-w-md">
                {bento.frontendCard.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {bento.frontendCard.tags.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full text-xs font-mono bg-foreground/5 border border-border/40 text-muted group-hover:border-accent/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: AI Workflow */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between ${cardSurface}`}
          >
            <div className="flex items-center justify-between mb-6">
              <BrainCircuit className="w-8 h-8 text-accent" />
              <span className="text-xs font-mono text-muted">{bento.aiCard.badge}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">{bento.aiCard.title}</h3>
              <p className="text-xs text-foreground/85 leading-relaxed">
                {bento.aiCard.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-accent">
              <span>{bento.aiCard.tag1}</span>
              <span>{bento.aiCard.tag2}</span>
            </div>
          </motion.div>

          {/* Card 3: Backend Stack */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between ${cardSurface}`}
          >
            <div className="flex items-center justify-between mb-6">
              <Cpu className="w-8 h-8 text-accent" />
              <span className="text-xs font-mono text-muted">{bento.backendCard.badge}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">{bento.backendCard.title}</h3>
              <p className="text-xs text-foreground/85 leading-relaxed">
                {bento.backendCard.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-accent">
              <span>{bento.backendCard.tag1}</span>
              <span>{bento.backendCard.tag2}</span>
            </div>
          </motion.div>

          {/* Card 4: Design Process */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between ${cardSurface}`}
          >
            <div className="flex items-center justify-between mb-6">
              <Wand2 className="w-8 h-8 text-accent" />
              <span className="text-xs font-mono text-muted">{bento.designCard.badge}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">{bento.designCard.title}</h3>
              <p className="text-xs text-foreground/85 leading-relaxed">
                {bento.designCard.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-accent">
              <span>{bento.designCard.tag1}</span>
              <span>{bento.designCard.tag2}</span>
            </div>
          </motion.div>

          {/* Card 5: Awards & Recognition (2 Cols) */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`md:col-span-2 p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between ${cardSurface}`}
          >
            <div className="flex items-center justify-between mb-6">
              <Award className="w-8 h-8 text-accent" />
              <span className="text-xs font-mono text-muted">{bento.awardsCard.badge}</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{bento.awardsCard.title}</h3>
              <p className="text-sm text-foreground/85 leading-relaxed">
                {bento.awardsCard.description}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 pt-4 border-t border-border/40 text-xs font-mono">
              {bento.awardsCard.items.map((item, idx) => (
                <div key={idx} className={idx === 0 ? "text-accent" : "text-foreground/85"}>
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 6: Currently Learning */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between ${cardSurface}`}
          >
            <div className="flex items-center justify-between mb-6">
              <Layers className="w-8 h-8 text-accent" />
              <span className="text-xs font-mono text-muted">{bento.learningCard.badge}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">{bento.learningCard.title}</h3>
              <p className="text-xs text-foreground/85 leading-relaxed">
                {bento.learningCard.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-accent">
              <span>{bento.learningCard.status}</span>
              <span>{bento.learningCard.year}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
