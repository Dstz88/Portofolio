"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface TextRevealProps {
  text: string;
}

export default function TextReveal({ text }: TextRevealProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { personal } = portfolioData;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 0.8", "end 0.25"],
  });

  const words = (text || personal.aboutPhilosophy).split(" ");

  return (
    <section
      ref={targetRef}
      id="about"
      className="relative z-10 min-h-[80dvh] flex flex-col justify-center px-5 sm:px-8 md:px-12 py-24 sm:py-32 border-t border-border/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10 overflow-hidden rounded-3xl glass-card border-border/50 p-6 sm:p-10 md:p-14">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
        {/* Section Label */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-foreground/5 border border-accent/30 backdrop-blur-md mb-8">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="text-xs font-mono text-accent tracking-widest uppercase font-semibold">
            FILOSOFI TENTANG SAYA
          </span>
        </div>

        {/* Headline with Word Reveal Animation */}
        <h2 className="text-[clamp(2.25rem,5.2vw,5rem)] font-bold tracking-[-0.045em] leading-[1.02] flex flex-wrap gap-x-[0.28em] gap-y-2 mb-8 text-foreground max-w-5xl">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            const isHighlight = word.toLowerCase().replace(/[^a-z]/g, "") === "yang";

            return (
              <Word
                key={i}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                isHighlight={isHighlight}
              />
            );
          })}
        </h2>

        {/* Supporting Text */}
        {personal.aboutSupportingText && (
          <p className="text-foreground/90 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-10">
            {personal.aboutSupportingText}
          </p>
        )}

        {/* Action Button */}
        <div>
          <a
            href="#bento"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-accent/40 bg-accent/5 hover:bg-accent/10 text-accent font-mono text-xs font-bold tracking-widest uppercase transition-all transform hover:-translate-y-0.5  group"
          >
            <span>LEBIH LANJUT TENTANG SAYA</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Word({
  word,
  progress,
  range,
  isHighlight,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isHighlight?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.68, 1]);
  const color = useTransform(
    progress,
    range,
    isHighlight
      ? ["rgba(214, 185, 140, 0.45)", "#D6B98C"]
      : ["rgba(243, 239, 230, 0.6)", "#F3EFE6"]
  );
  return (
    <motion.span
      style={{ opacity, color }}
      className="inline-block transition-colors duration-150"
    >
      {word}
    </motion.span>
  );
}
