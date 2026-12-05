"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookOpen, FastForward, Mail, Sparkles } from "lucide-react";
import { birthdayContent } from "@/data/birthday-content";
import { MAGIC_EASE } from "@/lib/animation";

type LetterState = "closed" | "opening" | "open";

export function EnvelopeReveal() {
  const [letterState, setLetterState] = useState<LetterState>("closed");
  const [revealedCount, setRevealedCount] = useState(0);
  const [showAllImmediate, setShowAllImmediate] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const totalParagraphs = birthdayContent.letter.paragraphs.length;

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleOpenLetter = () => {
    if (letterState !== "closed") return;
    clearTimers();

    if (prefersReducedMotion) {
      setShowAllImmediate(true);
      setRevealedCount(totalParagraphs + 1);
      setLetterState("open");
      return;
    }

    setShowAllImmediate(false);
    setRevealedCount(0);
    setLetterState("opening");

    const tOpen = window.setTimeout(() => {
      setLetterState("open");
      setRevealedCount(1);
    }, 650);

    const stepTimers = birthdayContent.letter.paragraphs.map((_, idx) =>
      window.setTimeout(() => {
        setRevealedCount(idx + 2);
      }, 650 + (idx + 1) * 700)
    );

    timersRef.current = [tOpen, ...stepTimers];
  };

  const handleRevealAll = () => {
    clearTimers();
    setShowAllImmediate(true);
    setRevealedCount(totalParagraphs + 1);
    setLetterState("open");
  };

  const handleFoldLetter = () => {
    clearTimers();
    setShowAllImmediate(false);
    setRevealedCount(0);
    setLetterState("closed");
  };

  const isFullyRevealed =
    showAllImmediate || revealedCount > totalParagraphs;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
      <AnimatePresence mode="wait">
        {letterState === "closed" || letterState === "opening" ? (
          <motion.div
            key="envelope-view"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: MAGIC_EASE }}
            className="flex w-full flex-col items-center"
          >
            {/* Interactive Pastel Envelope */}
            <div className="perspective-1000 relative mx-auto mt-2 w-full max-w-[22rem] sm:max-w-[24rem]">
              <button
                type="button"
                onClick={handleOpenLetter}
                disabled={letterState === "opening"}
                aria-label={`${birthdayContent.letter.openButtonLabel} — ${birthdayContent.letter.salutation}`}
                className="group relative block w-full cursor-pointer rounded-3xl p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--deep-mauve)] disabled:cursor-wait"
              >
                <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-[var(--silver)] bg-[var(--pearl)] shadow-[0_20px_42px_-16px_rgba(118,91,131,0.28)]">
                  {/* Inner letter peeking out during opening */}
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={
                      letterState === "opening"
                        ? { y: -42, opacity: 1 }
                        : { y: 12, opacity: 0.92 }
                    }
                    transition={{ duration: 0.55, ease: MAGIC_EASE }}
                    className="absolute inset-x-4 top-5 bottom-4 rounded-xl border border-[var(--silver)] bg-[#FFFCFE] p-4 shadow-sm"
                  >
                    <div className="h-2 w-20 rounded-full bg-[var(--lavender)]/60" />
                    <div className="mt-3 h-1.5 w-3/4 rounded-full bg-[var(--soft-pink)]" />
                    <div className="mt-2 h-1.5 w-2/3 rounded-full bg-[var(--light-purple)]" />
                  </motion.div>

                  {/* Envelope body pocket */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-40 border-t border-[var(--silver)]/80"
                    style={{
                      background:
                        "linear-gradient(165deg, #FFF9FC 0%, #F4DCEB 55%, #E9DFF7 100%)",
                      clipPath: "polygon(0 18%, 50% 56%, 100% 18%, 100% 100%, 0 100%)",
                    }}
                  />

                  {/* Left & right fold seams */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(148deg, rgba(201,182,228,0.32) 0%, transparent 48%), linear-gradient(212deg, rgba(244,220,235,0.35) 0%, transparent 48%)",
                    }}
                  />

                  {/* Top Flap */}
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={
                      letterState === "opening"
                        ? { rotateX: -175, opacity: 0.6 }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.55, ease: MAGIC_EASE }}
                    style={{
                      transformOrigin: "top center",
                      clipPath: "polygon(0 0, 100% 0, 50% 62%)",
                      background:
                        "linear-gradient(180deg, #E9DFF7 0%, #F4DCEB 100%)",
                    }}
                    className="absolute inset-x-0 top-0 z-10 h-40 border-b border-[var(--silver)]"
                  />

                  {/* Wax / Pearl Seal */}
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={
                      letterState === "opening"
                        ? { scale: 0.65, opacity: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.35, ease: MAGIC_EASE }}
                    className="absolute top-[52%] left-1/2 z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--pearl)] bg-[var(--deep-mauve)] text-[var(--pearl)] shadow-[0_6px_16px_rgba(118,91,131,0.4)] transition-transform duration-300 group-hover:scale-105"
                  >
                    <Mail className="h-5 w-5" />
                  </motion.div>
                </div>
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleOpenLetter}
                disabled={letterState === "opening"}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--deep-mauve)] px-7 py-3.5 text-sm font-medium tracking-wide text-[var(--pearl)] shadow-[0_12px_28px_-8px_rgba(118,91,131,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#644c70] disabled:cursor-wait disabled:opacity-80"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>
                  {letterState === "opening"
                    ? "Opening letter..."
                    : birthdayContent.letter.openButtonLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={handleRevealAll}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--silver)] bg-[var(--pearl)]/90 px-5 py-3 text-xs font-medium tracking-wide text-[var(--ink-primary)] transition-colors hover:bg-[var(--light-purple)]"
              >
                <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{birthdayContent.letter.revealAllLabel}</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.article
            key="letter-paper"
            aria-label="Birthday letter to Palak"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: MAGIC_EASE }}
            className="relative w-full rounded-[2rem] border border-[var(--silver)] bg-[var(--pearl)] px-6 py-8 shadow-[0_24px_54px_-18px_rgba(118,91,131,0.26)] sm:px-11 sm:py-11"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(255,249,252,1) 0%, rgba(244,220,235,0.2) 100%)",
            }}
          >
            {/* Subtle decorative top stamp */}
            <div className="mb-6 flex items-center justify-between border-b border-[var(--silver)]/75 pb-4">
              <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[var(--deep-mauve)] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                For {birthdayContent.recipientName}
              </span>

              {!isFullyRevealed ? (
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--silver)] bg-[var(--pearl)] px-3.5 py-1.5 text-xs font-medium text-[var(--deep-mauve)] transition-colors hover:bg-[var(--light-purple)]"
                >
                  <FastForward className="h-3 w-3" aria-hidden="true" />
                  {birthdayContent.letter.revealAllLabel}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFoldLetter}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--silver)] bg-[var(--pearl)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--light-purple)]"
                >
                  {birthdayContent.letter.closeButtonLabel}
                </button>
              )}
            </div>

            {/* Letter Content */}
            <div className="mx-auto max-w-prose space-y-5 text-left">
              <p className="font-[family-name:var(--font-display)] text-[1.45rem] font-semibold text-[var(--ink-primary)]">
                {birthdayContent.letter.salutation}
              </p>

              {birthdayContent.letter.paragraphs.map((paragraph, index) => {
                const isVisible =
                  showAllImmediate ||
                  prefersReducedMotion ||
                  revealedCount >= index + 1;

                return (
                  <motion.p
                    key={index}
                    initial={false}
                    animate={{
                      opacity: isVisible ? 1 : 0.08,
                      y: isVisible ? 0 : 8,
                    }}
                    transition={{ duration: 0.55, ease: MAGIC_EASE }}
                    className="text-[clamp(1rem,0.95rem+0.25vw,1.08rem)] leading-[1.85] text-[var(--ink-primary)]"
                  >
                    {paragraph}
                  </motion.p>
                );
              })}

              <motion.p
                initial={false}
                animate={{
                  opacity: isFullyRevealed || prefersReducedMotion ? 1 : 0,
                  y: isFullyRevealed || prefersReducedMotion ? 0 : 8,
                }}
                transition={{ duration: 0.6, ease: MAGIC_EASE }}
                className="pt-4 font-[family-name:var(--font-accent)] text-[1.5rem] italic text-[var(--deep-mauve)]"
              >
                {birthdayContent.letter.signature}
              </motion.p>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
