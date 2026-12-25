"use client";

import { motion } from "motion/react";
import { Compass, Layout, Code2, Sliders, ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const stepIcons = [Compass, Layout, Code2, Sliders];

export default function MyApproach() {
  const { approach } = portfolioData;

  return (
    <section
      id="approach"
      className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 bg-transparent relative z-10 border-t border-border/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-3 mb-4 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 ">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono text-accent tracking-widest uppercase font-semibold">
              MY APPROACH
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            Building with purpose,<br className="hidden sm:inline" /> designing with intent.
          </h2>

          <p className="text-foreground/85 text-base md:text-lg leading-relaxed max-w-2xl">
            Setiap project dimulai dari memahami masalah, merancang pengalaman, lalu mengubahnya menjadi solusi digital yang terstruktur dan fungsional.
          </p>
        </div>

        {/* 4 Process Cards Grid / Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {approach.map((step, index) => {
            const Icon = stepIcons[index] || Compass;
            const isLast = index === approach.length - 1;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden p-8 rounded-3xl glass-card border-border/50 hover:border-accent/45 transition-all duration-300 flex flex-col justify-between"
              >
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />

                <div>
                  {/* Card Header: Step Number & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-mono font-bold text-accent/70 group-hover:text-accent transition-colors duration-300">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-foreground/8 border border-border/50 flex items-center justify-center text-foreground/90 group-hover:text-accent group-hover:border-accent/40 group-hover:bg-accent/10 transition-all duration-300 shadow-inner">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-xl font-bold text-foreground tracking-wide mb-3 group-hover:text-accent transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-foreground/85 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {step.description}
                  </p>
                </div>

                {/* Arrow Connector Indicator for Desktop */}
                {!isLast && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-foreground/20 group-hover:text-accent/60 transition-colors duration-300">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
