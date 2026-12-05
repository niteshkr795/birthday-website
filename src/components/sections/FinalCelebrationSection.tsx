"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCcw, Sparkles } from "lucide-react";
import { birthdayContent } from "@/data/birthday-content";
import { MAGIC_EASE, defaultViewport } from "@/lib/animation";

interface FinalCelebrationSectionProps {
  onReplay: () => void;
  onFinalCelebrate: () => void;
}

const TWILIGHT_STARS = [
  { top: "14%", left: "12%", size: "h-2.5 w-2.5", delay: "0s" },
  { top: "22%", left: "28%", size: "h-1.5 w-1.5", delay: "0.9s" },
  { top: "18%", right: "18%", size: "h-3 w-3", delay: "0.4s" },
  { top: "34%", right: "10%", size: "h-2 w-2", delay: "1.5s" },
  { top: "48%", left: "9%", size: "h-2 w-2", delay: "1.9s" },
  { top: "62%", right: "15%", size: "h-2.5 w-2.5", delay: "0.7s" },
  { top: "74%", left: "22%", size: "h-1.5 w-1.5", delay: "1.2s" },
  { top: "28%", left: "72%", size: "h-2 w-2", delay: "2.3s" },
];

export function FinalCelebrationSection({
  onReplay,
  onFinalCelebrate,
}: FinalCelebrationSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasTriggeredFinaleBurstRef = useRef(false);

  return (
    <section
      id="final"
      aria-labelledby="final-title"
      className="relative overflow-hidden px-5 pt-28 pb-12 text-[var(--pearl)] sm:px-8 sm:pt-36 sm:pb-16"
      style={{
        background:
          "linear-gradient(180deg var(--in-oklab), var(--pearl) 0%, #DFCEF0 11%, #886B9D 26%, var(--twilight-top) 46%, var(--twilight-bottom) 100%)",
      }}
    >
      {/* Twinkling twilight stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {TWILIGHT_STARS.map((star, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{
              top: star.top,
              left: star.left,
              right: star.right,
              animationDelay: star.delay,
            }}
            className={`animate-magic-twinkle absolute text-[var(--pearl)]/85 ${star.size}`}
          >
            <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
          </svg>
        ))}

        {/* Soft twilight clouds */}
        <div
          className="animate-magic-drift absolute top-[28%] -left-16 h-48 w-80 rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(233,223,247,0.85) 0%, transparent 70%)",
          }}
        />
        <div
          className="animate-magic-float-slow absolute top-[44%] -right-16 h-56 w-80 rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(244,220,235,0.8) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Main Closing Content */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={defaultViewport}
        transition={{ duration: 0.75, ease: MAGIC_EASE }}
        onViewportEnter={() => {
          if (!hasTriggeredFinaleBurstRef.current) {
            hasTriggeredFinaleBurstRef.current = true;
            onFinalCelebrate();
          }
        }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center pt-16 text-center"
      >
        {/* Crescent Moon Emblem */}
        <div className="animate-magic-float mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--pearl)]/25 bg-[var(--pearl)]/10 shadow-[0_0_40px_rgba(233,223,247,0.28)]">
          <svg
            viewBox="0 0 64 64"
            className="h-12 w-12"
            role="img"
            aria-label="Glowing silver crescent moon"
          >
            <defs>
              <linearGradient id="twilightMoon" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF9FC" />
                <stop offset="55%" stopColor="#E9DFF7" />
                <stop offset="100%" stopColor="#D8D8E2" />
              </linearGradient>
            </defs>
            <path
              d="M39 10C26.5 11.4 17 22 17 34.8C17 48.6 28.2 59.8 42 59.8C47.1 59.8 51.8 58.3 55.8 55.7C44.9 55.1 36.2 46.1 36.2 35C36.2 24.4 44.1 15.6 54.4 14.3C49.9 11.4 44.7 9.4 39 10Z"
              fill="url(#twilightMoon)"
            />
          </svg>
        </div>

        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--pearl)]/25 bg-[var(--pearl)]/10 px-4 py-1 text-xs font-medium tracking-[0.2em] text-[var(--soft-pink)] uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {birthdayContent.final.eyebrow}
        </p>

        <p className="mt-2 font-[family-name:var(--font-accent)] text-[clamp(1.35rem,1.1rem+0.9vw,1.8rem)] italic text-[var(--light-purple)]">
          {birthdayContent.final.leadLine}
        </p>

        <h2
          id="final-title"
          className="mt-3 font-[family-name:var(--font-display)] font-semibold tracking-[-0.015em] leading-[1.15] text-[clamp(2rem,1.25rem+2.8vw,3.4rem)] text-[var(--pearl)]"
        >
          {birthdayContent.final.title}
        </h2>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--pearl)] px-7 py-3.5 text-sm font-medium tracking-wide text-[var(--ink-primary)] shadow-[0_14px_30px_-8px_rgba(255,249,252,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--light-purple)] active:translate-y-0"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{birthdayContent.final.replayButtonLabel}</span>
          </button>
        </div>
      </motion.div>

      {/* Integrated Made-with-Care Footer */}
      <footer className="relative z-10 mx-auto mt-20 max-w-4xl border-t border-[var(--pearl)]/15 pt-7 text-center">
        <p className="text-xs tracking-wider text-[var(--light-purple)]/80">
          {birthdayContent.final.footerNote}
        </p>
      </footer>
    </section>
  );
}
