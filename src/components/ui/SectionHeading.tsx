"use client";

import { motion, useReducedMotion } from "motion/react";
import { MAGIC_EASE, defaultViewport } from "@/lib/animation";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  titleId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  titleId,
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={defaultViewport}
      transition={{ duration: 0.65, ease: MAGIC_EASE }}
      className={isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"}
    >
      {eyebrow ? (
        <p
          className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium tracking-[0.18em] uppercase ${
            isDark
              ? "border-[var(--lavender)]/30 bg-[var(--pearl)]/10 text-[var(--soft-pink)]"
              : "border-[var(--silver)] bg-[var(--pearl)]/80 text-[var(--deep-mauve)]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              isDark ? "bg-[var(--soft-pink)]" : "bg-[var(--lavender)]"
            }`}
          />
          {eyebrow}
        </p>
      ) : null}

      <h2
        id={titleId}
        className={`font-[family-name:var(--font-display)] font-semibold tracking-[-0.015em] leading-[1.15] text-[clamp(1.9rem,1.25rem+2.5vw,3.15rem)] ${
          isDark ? "text-[var(--pearl)]" : "text-[var(--ink-primary)]"
        }`}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={`mt-4 text-[clamp(0.98rem,0.92rem+0.35vw,1.125rem)] leading-relaxed ${
            isDark ? "text-[var(--light-purple)]/90" : "text-[var(--ink-secondary)]"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
