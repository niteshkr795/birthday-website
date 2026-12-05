"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Flower2,
  Heart,
  RotateCw,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";
import type { AppreciationCardItem } from "@/data/birthday-content";
import { cardRevealVariants } from "@/lib/animation";

interface AppreciationCardProps {
  card: AppreciationCardItem;
  flipHint: string;
}

function MotifIcon({ motif }: { motif: AppreciationCardItem["motif"] }) {
  const iconClass = "h-5 w-5 text-[var(--deep-mauve)]";
  switch (motif) {
    case "flower":
      return <Flower2 className={iconClass} aria-hidden="true" />;
    case "sparkle":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "sun":
      return <Sun className={iconClass} aria-hidden="true" />;
    case "star":
      return <Star className={iconClass} aria-hidden="true" />;
    case "heart":
      return <Heart className={iconClass} aria-hidden="true" />;
    case "butterfly":
      return (
        <svg
          viewBox="0 0 24 24"
          className={iconClass}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 12c-2.5-4.5-7-5-8.5-2.5C2 12 4.5 16 9 15c-2.5 1.5-2 5 0 5.5s3-2.5 3-5.5" />
          <path d="M12 12c2.5-4.5 7-5 8.5-2.5C22 12 19.5 16 15 15c2.5 1.5 2 5 0 5.5s-3-2.5-3-5.5" />
          <path d="M12 7v11" />
        </svg>
      );
  }
}

export function AppreciationCard({ card, flipHint }: AppreciationCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <motion.div variants={cardRevealVariants} className="perspective-1000 h-full">
      <button
        type="button"
        onClick={toggleFlip}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? `${card.title}: ${card.message}. Activate to flip back.`
            : `${card.title}. Activate to read birthday message.`
        }
        className="group relative grid w-full min-h-[15.5rem] cursor-pointer text-left rounded-[1.5rem] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--deep-mauve)]"
      >
        <div
          className={`preserve-3d relative grid w-full min-h-[15.5rem] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            prefersReducedMotion
              ? ""
              : isFlipped
                ? "[transform:rotateY(180deg)]"
                : "[transform:rotateY(0deg)]"
          }`}
        >
          {/* Front Face */}
          <div
            aria-hidden={isFlipped}
            className={`backface-hidden [grid-area:1/1] flex flex-col justify-between rounded-[1.5rem] border border-[var(--silver)] bg-[var(--pearl)] p-6 shadow-[0_14px_30px_-14px_rgba(118,91,131,0.2)] transition-opacity duration-300 ${
              prefersReducedMotion && isFlipped
                ? "pointer-events-none opacity-0"
                : "[transform:rotateY(0deg)_translateZ(1px)] opacity-100"
            }`}
            style={{
              backgroundImage:
                "linear-gradient(155deg var(--in-oklab), rgba(255,249,252,1) 0%, rgba(233,223,247,0.45) 100%)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--silver)] bg-[var(--pearl)] shadow-xs">
                <MotifIcon motif={card.motif} />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--silver)]/80 bg-[var(--pearl)]/85 px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)]">
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                {flipHint}
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-[family-name:var(--font-display)] text-[1.4rem] font-semibold leading-snug text-[var(--ink-primary)]">
                {card.title}
              </h3>
              <div
                aria-hidden="true"
                className="mt-3 h-0.5 w-10 rounded-full bg-[var(--lavender)] transition-all duration-300 group-hover:w-16"
              />
            </div>
          </div>

          {/* Back Face */}
          <div
            aria-hidden={!isFlipped}
            className={`backface-hidden [grid-area:1/1] flex flex-col justify-between rounded-[1.5rem] border border-[var(--lavender)] bg-[var(--pearl)] p-6 shadow-[0_16px_34px_-14px_rgba(118,91,131,0.26)] transition-opacity duration-300 ${
              prefersReducedMotion
                ? isFlipped
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
                : "[transform:rotateY(180deg)] opacity-100"
            }`}
            style={{
              backgroundImage:
                "linear-gradient(155deg var(--in-oklab), rgba(244,220,235,0.6) 0%, rgba(255,249,252,0.98) 65%)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-[var(--deep-mauve)]">
                {card.title}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--pearl)]/85 text-[var(--deep-mauve)] ring-1 ring-[var(--silver)]">
                <MotifIcon motif={card.motif} />
              </span>
            </div>

            <p className="my-4 text-[0.95rem] leading-relaxed text-[var(--ink-primary)]">
              {card.message}
            </p>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--deep-mauve)]">
              <RotateCw className="h-3 w-3" aria-hidden="true" />
              Tap to flip back
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}
