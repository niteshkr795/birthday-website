"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Sparkles } from "lucide-react";
import { birthdayContent } from "@/data/birthday-content";
import { MAGIC_EASE } from "@/lib/animation";

interface HeroSectionProps {
  onExplore: () => void;
  onJumpToGift: () => void;
}

export function HeroSection({ onExplore, onJumpToGift }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-14 sm:px-8"
      style={{
        background:
          "linear-gradient(165deg var(--in-oklab), var(--light-purple) 0%, var(--soft-pink) 52%, var(--pearl) 100%)",
      }}
    >
      {/* Layered dreamy clouds at base for smooth transition into Celebration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,249,252,0) 0%, var(--pearl) 100%)",
        }}
      />

      {/* Soft translucent arch halo behind hero composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--pearl)]/80 bg-[var(--pearl)]/35 blur-2xl sm:h-[32rem] sm:w-[32rem]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        {/* Editorial Intro Copy */}
        <div className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: MAGIC_EASE }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--silver)] bg-[var(--pearl)]/85 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[var(--deep-mauve)] uppercase shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--deep-mauve)]" aria-hidden="true" />
            {birthdayContent.hero.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: MAGIC_EASE }}
            className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em] leading-[1.08] text-[clamp(2.45rem,1.45rem+3.8vw,4.35rem)] text-[var(--ink-primary)]"
          >
            {birthdayContent.hero.title}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: MAGIC_EASE }}
            className="mt-4 max-w-md font-[family-name:var(--font-accent)] text-[clamp(1.25rem,1.05rem+0.9vw,1.65rem)] italic leading-snug text-[var(--ink-secondary)]"
          >
            {birthdayContent.hero.subtitle}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: MAGIC_EASE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--deep-mauve)] px-7 py-3.5 text-sm font-medium tracking-wide text-[var(--pearl)] shadow-[0_12px_28px_-8px_rgba(118,91,131,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#644c70] active:translate-y-0"
            >
              <span>{birthdayContent.hero.ctaLabel}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        {/* Floating Pastel Gift Box Visual */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: MAGIC_EASE }}
          className="relative flex items-center justify-center"
        >
          <button
            type="button"
            onClick={onJumpToGift}
            aria-label={birthdayContent.hero.giftShortcutLabel}
            className="group relative flex flex-col items-center rounded-3xl p-4 transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[var(--deep-mauve)]"
          >
            {/* Pearl halo */}
            <span
              aria-hidden="true"
              className="absolute inset-3 rounded-full bg-[radial-gradient(circle,rgba(255,249,252,0.92)_0%,rgba(233,223,247,0.35)_60%,transparent_75%)]"
            />

            <div className="animate-magic-float relative z-10">
              <svg
                viewBox="0 0 220 220"
                className="h-52 w-52 drop-shadow-[0_18px_32px_rgba(118,91,131,0.22)] sm:h-64 sm:w-64"
                role="img"
                aria-label="Illustrated pastel lavender and pink birthday gift box with satin silver ribbon"
              >
                <defs>
                  <linearGradient id="heroBoxBody" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF9FC" />
                    <stop offset="55%" stopColor="#E9DFF7" />
                    <stop offset="100%" stopColor="#C9B6E4" />
                  </linearGradient>
                  <linearGradient id="heroBoxLid" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF9FC" />
                    <stop offset="100%" stopColor="#F4DCEB" />
                  </linearGradient>
                  <linearGradient id="heroRibbon" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F4DCEB" />
                    <stop offset="50%" stopColor="#C9B6E4" />
                    <stop offset="100%" stopColor="#765B83" />
                  </linearGradient>
                </defs>

                {/* Soft ground shadow */}
                <ellipse cx="110" cy="192" rx="64" ry="11" fill="#765B83" fillOpacity="0.14" />

                {/* Floating stars */}
                <path
                  d="M42 58 L45 66 L53 69 L45 72 L42 80 L39 72 L31 69 L39 66 Z"
                  fill="#FFF9FC"
                  stroke="#C9B6E4"
                  strokeWidth="1.2"
                />
                <path
                  d="M180 48 L182.5 54 L188.5 56.5 L182.5 59 L180 65 L177.5 59 L171.5 56.5 L177.5 54 Z"
                  fill="#FFF9FC"
                  stroke="#D8D8E2"
                  strokeWidth="1.2"
                />
                <circle cx="174" cy="146" r="4" fill="#F4DCEB" stroke="#D8D8E2" strokeWidth="1" />
                <circle cx="48" cy="138" r="3" fill="#E9DFF7" stroke="#D8D8E2" strokeWidth="1" />

                {/* Gift base */}
                <rect
                  x="52"
                  y="94"
                  width="116"
                  height="86"
                  rx="14"
                  fill="url(#heroBoxBody)"
                  stroke="#D8D8E2"
                  strokeWidth="1.5"
                />
                {/* Vertical satin ribbon */}
                <rect x="98" y="94" width="24" height="86" fill="url(#heroRibbon)" fillOpacity="0.88" />
                {/* Lid shadow */}
                <rect x="52" y="94" width="116" height="9" fill="#765B83" fillOpacity="0.1" />

                {/* Gift lid */}
                <rect
                  x="44"
                  y="72"
                  width="132"
                  height="26"
                  rx="10"
                  fill="url(#heroBoxLid)"
                  stroke="#D8D8E2"
                  strokeWidth="1.5"
                />
                <rect x="98" y="72" width="24" height="26" fill="url(#heroRibbon)" fillOpacity="0.92" />

                {/* Satin Bow */}
                <path
                  d="M110 72 C95 44, 62 46, 68 64 C72 76, 98 74, 110 72 Z"
                  fill="#F4DCEB"
                  stroke="#765B83"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <path
                  d="M110 72 C125 44, 158 46, 152 64 C148 76, 122 74, 110 72 Z"
                  fill="#E9DFF7"
                  stroke="#765B83"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                {/* Pearl center knot */}
                <circle
                  cx="110"
                  cy="70"
                  r="8.5"
                  fill="#FFF9FC"
                  stroke="#D8D8E2"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <span className="relative z-10 mt-1 rounded-full border border-[var(--silver)]/80 bg-[var(--pearl)]/85 px-3 py-1 text-[11px] font-medium tracking-wide text-[var(--ink-secondary)] opacity-90 transition-opacity group-hover:opacity-100">
              Tap gift to peek ahead
            </span>
          </button>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="relative z-10 mt-10 flex flex-col items-center gap-2 sm:mt-14"
      >
        <span className="text-[11px] font-medium tracking-[0.2em] text-[var(--ink-secondary)] uppercase">
          {birthdayContent.hero.scrollCue}
        </span>
        <span
          aria-hidden="true"
          className="animate-scroll-bob flex h-8 w-5 items-start justify-center rounded-full border border-[var(--deep-mauve)]/40 bg-[var(--pearl)]/60 p-1"
        >
          <span className="h-2 w-1 rounded-full bg-[var(--deep-mauve)]" />
        </span>
      </motion.div>
    </section>
  );
}
