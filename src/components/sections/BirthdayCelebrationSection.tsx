"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles, WandSparkles } from "lucide-react";
import { birthdayContent } from "@/data/birthday-content";
import { MAGIC_EASE, defaultViewport } from "@/lib/animation";

interface BirthdayCelebrationSectionProps {
  onMakeWish: () => void;
}

export function BirthdayCelebrationSection({
  onMakeWish,
}: BirthdayCelebrationSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [wishCount, setWishCount] = useState(0);
  const hasWished = wishCount > 0;

  const handleWish = () => {
    setWishCount((prev) => prev + 1);
    onMakeWish();
  };

  return (
    <section
      id="celebration"
      aria-labelledby="celebration-title"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg var(--in-oklab), var(--pearl) 0%, rgba(233,223,247,0.52) 55%, var(--pearl) 100%)",
      }}
    >
      {/* Floating Pastel Balloons (decorative, restrained) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl"
      >
        {/* Left Lavender Balloon */}
        <svg
          viewBox="0 0 80 140"
          className="animate-magic-float-slow absolute top-14 left-3 h-24 w-14 opacity-75 sm:top-20 sm:left-10 sm:h-32 sm:w-20"
        >
          <defs>
            <radialGradient id="balloonLavender" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF9FC" />
              <stop offset="55%" stopColor="#C9B6E4" />
              <stop offset="100%" stopColor="#9A81BD" />
            </radialGradient>
          </defs>
          <path
            d="M40 84 Q36 108 42 136"
            fill="none"
            stroke="#D8D8E2"
            strokeWidth="1.4"
          />
          <ellipse cx="40" cy="44" rx="26" ry="33" fill="url(#balloonLavender)" />
          <polygon points="40,76 35,83 45,83" fill="#B69EDB" />
          <ellipse
            cx="30"
            cy="30"
            rx="6"
            ry="11"
            transform="rotate(-22 30 30)"
            fill="#FFF9FC"
            fillOpacity="0.55"
          />
        </svg>

        {/* Right Soft Pink Balloon */}
        <svg
          viewBox="0 0 80 140"
          className="animate-magic-float absolute top-20 right-3 h-24 w-14 opacity-80 sm:top-24 sm:right-12 sm:h-32 sm:w-20"
          style={{ animationDelay: "1.3s" }}
        >
          <defs>
            <radialGradient id="balloonPink" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF9FC" />
              <stop offset="55%" stopColor="#F4DCEB" />
              <stop offset="100%" stopColor="#DFAEC9" />
            </radialGradient>
          </defs>
          <path
            d="M40 84 Q44 108 38 136"
            fill="none"
            stroke="#D8D8E2"
            strokeWidth="1.4"
          />
          <ellipse cx="40" cy="44" rx="25" ry="32" fill="url(#balloonPink)" />
          <polygon points="40,76 35,83 45,83" fill="#E8BBD4" />
          <ellipse
            cx="30"
            cy="30"
            rx="5.5"
            ry="10"
            transform="rotate(-22 30 30)"
            fill="#FFF9FC"
            fillOpacity="0.6"
          />
        </svg>

        {/* Distant Pearl Balloon on larger screens */}
        <svg
          viewBox="0 0 80 140"
          className="animate-magic-drift absolute bottom-20 left-14 hidden h-28 w-16 opacity-65 md:block"
          style={{ animationDelay: "2s" }}
        >
          <path
            d="M40 84 Q38 108 42 134"
            fill="none"
            stroke="#D8D8E2"
            strokeWidth="1.3"
          />
          <ellipse
            cx="40"
            cy="44"
            rx="23"
            ry="30"
            fill="#FFF9FC"
            stroke="#D8D8E2"
            strokeWidth="1.2"
          />
          <polygon points="40,74 36,80 44,80" fill="#E9DFF7" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.55, ease: MAGIC_EASE }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--silver)] bg-[var(--pearl)]/85 px-3.5 py-1 text-xs font-medium tracking-[0.18em] text-[var(--deep-mauve)] uppercase"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {birthdayContent.celebration.eyebrow}
        </motion.p>

        {/* Line-by-line headline reveal */}
        <h2
          id="celebration-title"
          className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.015em] leading-[1.12] text-[clamp(2.1rem,1.3rem+3vw,3.6rem)] text-[var(--ink-primary)]"
        >
          <motion.span
            className="block"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.6, delay: 0.08, ease: MAGIC_EASE }}
          >
            {birthdayContent.celebration.title}
          </motion.span>
          <motion.span
            className="mt-2 block font-[family-name:var(--font-accent)] text-[clamp(1.3rem,1.05rem+1vw,1.85rem)] font-normal italic text-[var(--deep-mauve)]"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.65, delay: 0.2, ease: MAGIC_EASE }}
          >
            {birthdayContent.celebration.subtitle}
          </motion.span>
        </h2>

        {/* Illustrated Cake Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.93, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.7, delay: 0.22, ease: MAGIC_EASE }}
          className="pearl-glass relative mt-10 w-full max-w-md rounded-[2rem] px-6 pt-8 pb-7 sm:px-10"
        >
          {/* Ambient glow intensified when wish is made */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-4 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full blur-2xl transition-opacity duration-700 ${
              hasWished ? "opacity-90" : "opacity-45"
            }`}
            style={{
              background:
                "radial-gradient(circle, rgba(244,220,235,0.95) 0%, rgba(201,182,228,0.45) 55%, transparent 80%)",
            }}
          />

          <svg
            viewBox="0 0 260 230"
            className="relative z-10 mx-auto h-52 w-60 sm:h-60 sm:w-64"
            role="img"
            aria-label="Illustrated pastel two-tier birthday cake with three glowing candles"
          >
            <defs>
              <linearGradient id="cakePlate" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E9DFF7" />
                <stop offset="50%" stopColor="#FFF9FC" />
                <stop offset="100%" stopColor="#D8D8E2" />
              </linearGradient>
              <linearGradient id="cakeBottom" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF9FC" />
                <stop offset="60%" stopColor="#E9DFF7" />
                <stop offset="100%" stopColor="#C9B6E4" />
              </linearGradient>
              <linearGradient id="cakeTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF9FC" />
                <stop offset="100%" stopColor="#F4DCEB" />
              </linearGradient>
              <radialGradient id="candleGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE6B8" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#F4DCEB" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F4DCEB" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Cake Stand */}
            <ellipse cx="130" cy="204" rx="46" ry="8" fill="#765B83" fillOpacity="0.14" />
            <path d="M116 184 L144 184 L152 200 L108 200 Z" fill="url(#cakePlate)" stroke="#D8D8E2" strokeWidth="1.2" />
            <ellipse cx="130" cy="182" rx="84" ry="12" fill="url(#cakePlate)" stroke="#D8D8E2" strokeWidth="1.4" />

            {/* Bottom Tier */}
            <rect
              x="60"
              y="124"
              width="140"
              height="56"
              rx="14"
              fill="url(#cakeBottom)"
              stroke="#D8D8E2"
              strokeWidth="1.4"
            />
            {/* Scalloped frosting wave */}
            <path
              d="M60 134 Q74 146 88 134 Q102 146 116 134 Q130 146 144 134 Q158 146 172 134 Q186 146 200 134 L200 124 Q130 118 60 124 Z"
              fill="#FFF9FC"
            />
            {/* Sugar pearls along bottom tier */}
            <circle cx="80" cy="162" r="3.2" fill="#FFF9FC" stroke="#D8D8E2" strokeWidth="0.9" />
            <circle cx="105" cy="166" r="3.2" fill="#F4DCEB" stroke="#D8D8E2" strokeWidth="0.9" />
            <circle cx="130" cy="162" r="3.6" fill="#FFF9FC" stroke="#D8D8E2" strokeWidth="0.9" />
            <circle cx="155" cy="166" r="3.2" fill="#F4DCEB" stroke="#D8D8E2" strokeWidth="0.9" />
            <circle cx="180" cy="162" r="3.2" fill="#FFF9FC" stroke="#D8D8E2" strokeWidth="0.9" />

            {/* Top Tier */}
            <rect
              x="84"
              y="78"
              width="92"
              height="46"
              rx="12"
              fill="url(#cakeTop)"
              stroke="#D8D8E2"
              strokeWidth="1.4"
            />
            <path
              d="M84 89 Q96 99 108 89 Q120 99 132 89 Q144 99 156 89 Q166 99 176 89 L176 78 Q130 73 84 78 Z"
              fill="#FFF9FC"
            />
            <circle cx="106" cy="108" r="2.8" fill="#FFF9FC" stroke="#D8D8E2" strokeWidth="0.8" />
            <circle cx="130" cy="111" r="3" fill="#E9DFF7" stroke="#D8D8E2" strokeWidth="0.8" />
            <circle cx="154" cy="108" r="2.8" fill="#FFF9FC" stroke="#D8D8E2" strokeWidth="0.8" />

            {/* Three Candles */}
            {[
              { x: 106, y: 44, delay: "0s" },
              { x: 130, y: 38, delay: "0.35s" },
              { x: 154, y: 44, delay: "0.7s" },
            ].map((candle, index) => (
              <g key={index}>
                <rect
                  x={candle.x - 4}
                  y={candle.y}
                  width="8"
                  height={78 - candle.y}
                  rx="3.5"
                  fill={index === 1 ? "#C9B6E4" : "#F4DCEB"}
                  stroke="#D8D8E2"
                  strokeWidth="1"
                />
                {/* Wick */}
                <line
                  x1={candle.x}
                  y1={candle.y}
                  x2={candle.x}
                  y2={candle.y - 6}
                  stroke="#765B83"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* Warm Candle Glow Halo */}
                <circle
                  cx={candle.x}
                  cy={candle.y - 13}
                  r={hasWished ? 20 : 14}
                  fill="url(#candleGlow)"
                  className="transition-all duration-500"
                />
                {/* Animated Flame */}
                <g
                  className="animate-candle-flicker"
                  style={{
                    transformOrigin: `${candle.x}px ${candle.y - 6}px`,
                    animationDelay: candle.delay,
                  }}
                >
                  <path
                    d={`M${candle.x} ${candle.y - 22} C${candle.x + 5.5} ${candle.y - 14}, ${candle.x + 4.5} ${candle.y - 6}, ${candle.x} ${candle.y - 6} C${candle.x - 4.5} ${candle.y - 6}, ${candle.x - 5.5} ${candle.y - 14}, ${candle.x} ${candle.y - 22} Z`}
                    fill="#FFD98E"
                  />
                  <path
                    d={`M${candle.x} ${candle.y - 17} C${candle.x + 2.5} ${candle.y - 12}, ${candle.x + 2} ${candle.y - 7.5}, ${candle.x} ${candle.y - 7.5} C${candle.x - 2} ${candle.y - 7.5}, ${candle.x - 2.5} ${candle.y - 12}, ${candle.x} ${candle.y - 17} Z`}
                    fill="#FFF9FC"
                  />
                </g>
              </g>
            ))}
          </svg>

          <div className="relative z-10 mt-3 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleWish}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--deep-mauve)] px-7 py-3 text-sm font-medium tracking-wide text-[var(--pearl)] shadow-[0_12px_26px_-8px_rgba(118,91,131,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#644c70] active:translate-y-0"
            >
              <WandSparkles className="h-4 w-4" aria-hidden="true" />
              <span>
                {hasWished
                  ? birthdayContent.celebration.wishReplayLabel
                  : birthdayContent.celebration.wishButtonLabel}
              </span>
            </button>

            <div aria-live="polite" className="min-h-6">
              {hasWished ? (
                <motion.p
                  key={wishCount}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: MAGIC_EASE }}
                  className="mx-auto max-w-sm font-[family-name:var(--font-accent)] text-lg italic text-[var(--ink-primary)]"
                >
                  {birthdayContent.celebration.wishGrantedMessage}
                </motion.p>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
