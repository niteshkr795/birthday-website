"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Gift, Heart, RotateCcw, Sparkles } from "lucide-react";
import { birthdayContent } from "@/data/birthday-content";
import { MAGIC_EASE } from "@/lib/animation";

type GiftState = "idle" | "shaking" | "opening" | "revealed";

interface GiftBoxAnimationProps {
  onReveal?: () => void;
}

const BURST_PARTICLES = [
  { id: 1, dx: -115, dy: -110, delay: 0, type: "heart" as const, size: 16 },
  { id: 2, dx: 118, dy: -102, delay: 0.04, type: "sparkle" as const, size: 15 },
  { id: 3, dx: -68, dy: -145, delay: 0.06, type: "sparkle" as const, size: 14 },
  { id: 4, dx: 64, dy: -148, delay: 0.08, type: "heart" as const, size: 14 },
  { id: 5, dx: 0, dy: -162, delay: 0.03, type: "sparkle" as const, size: 18 },
  { id: 6, dx: -140, dy: -56, delay: 0.1, type: "pearl" as const, size: 10 },
  { id: 7, dx: 142, dy: -52, delay: 0.12, type: "pearl" as const, size: 10 },
  { id: 8, dx: -32, dy: -120, delay: 0.09, type: "heart" as const, size: 12 },
  { id: 9, dx: 36, dy: -116, delay: 0.11, type: "sparkle" as const, size: 13 },
  { id: 10, dx: -92, dy: -74, delay: 0.07, type: "pearl" as const, size: 8 },
  { id: 11, dx: 96, dy: -72, delay: 0.05, type: "pearl" as const, size: 8 },
];

export function GiftBoxAnimation({ onReveal }: GiftBoxAnimationProps) {
  const [giftState, setGiftState] = useState<GiftState>("idle");
  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleOpen = () => {
    if (giftState !== "idle") return;
    clearTimers();

    if (prefersReducedMotion) {
      setGiftState("revealed");
      onReveal?.();
      return;
    }

    setGiftState("shaking");

    const t1 = window.setTimeout(() => {
      setGiftState("opening");
    }, 620);

    const t2 = window.setTimeout(() => {
      setGiftState("revealed");
      onReveal?.();
    }, 1480);

    timersRef.current = [t1, t2];
  };

  const handleReplay = () => {
    clearTimers();
    setGiftState("idle");
  };

  const isLidOpen = giftState === "opening" || giftState === "revealed";
  const isRibbonReleased = giftState === "opening" || giftState === "revealed";

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
      {/* Stage Frame */}
      <div className="pearl-glass relative flex w-full flex-col items-center overflow-hidden rounded-[2rem] px-5 pt-12 pb-10 sm:px-10 sm:pt-14 sm:pb-12">
        {/* Ambient idle sparkles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="animate-magic-twinkle absolute top-8 left-10 h-2 w-2 rounded-full bg-[var(--lavender)]" />
          <span
            className="animate-magic-twinkle absolute top-14 right-12 h-2.5 w-2.5 rounded-full bg-[var(--soft-pink)] ring-1 ring-[var(--silver)]"
            style={{ animationDelay: "0.9s" }}
          />
          <span
            className="animate-magic-float absolute bottom-16 left-12 h-2 w-2 rounded-full bg-[var(--pearl)] ring-1 ring-[var(--silver)]"
            style={{ animationDelay: "1.4s" }}
          />
        </div>

        {/* Soft radiant glow when opening/revealed */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            opacity: isLidOpen ? 0.95 : 0.25,
            scale: isLidOpen ? 1.15 : 0.85,
          }}
          transition={{ duration: 0.75, ease: MAGIC_EASE }}
          className="pointer-events-none absolute top-16 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(244,220,235,0.95) 0%, rgba(201,182,228,0.6) 50%, transparent 78%)",
          }}
        />

        {/* Burst particles & hearts on reveal */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 h-0 w-0"
        >
          <AnimatePresence>
            {giftState === "revealed" && !prefersReducedMotion
              ? BURST_PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 80, scale: 0.2, opacity: 0 }}
                    animate={{
                      x: p.dx,
                      y: p.dy + 70,
                      scale: [0.3, 1.15, 0.95],
                      opacity: [0, 1, 0],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 1.55,
                      delay: p.delay,
                      ease: MAGIC_EASE,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    {p.type === "heart" ? (
                      <Heart
                        style={{ width: p.size, height: p.size }}
                        className="fill-[var(--soft-pink)] text-[var(--deep-mauve)]"
                      />
                    ) : p.type === "sparkle" ? (
                      <Sparkles
                        style={{ width: p.size, height: p.size }}
                        className="text-[var(--deep-mauve)]"
                      />
                    ) : (
                      <span
                        style={{ width: p.size, height: p.size }}
                        className="block rounded-full border border-[var(--silver)] bg-[var(--pearl)] shadow-xs"
                      />
                    )}
                  </motion.span>
                ))
              : null}
          </AnimatePresence>
        </div>

        {/* 3D Gift Box Visual */}
        <motion.div
          className="perspective-1000 relative z-10 mt-6 mb-4 flex flex-col items-center"
          animate={
            giftState === "shaking" && !prefersReducedMotion
              ? {
                  rotate: [0, -4, 4, -3.5, 3.5, -2, 2, 0],
                  y: [0, -4, 0, -3, 0],
                }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={giftState !== "idle"}
            aria-label={
              giftState === "idle"
                ? `${birthdayContent.gift.openButtonLabel} — ${birthdayContent.gift.promptLine}`
                : "Birthday gift box opened"
            }
            className={`group relative flex h-56 w-56 flex-col items-center justify-end rounded-3xl p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--deep-mauve)] sm:h-60 sm:w-60 ${
              giftState === "idle" ? "cursor-pointer" : "cursor-default"
            }`}
          >
            {/* Soft ground shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-3 h-5 w-40 rounded-full bg-[var(--deep-mauve)]/15 blur-md"
            />

            {/* 3D Box Assembly */}
            <div className="preserve-3d relative flex h-44 w-44 flex-col items-center justify-end">
              {/* Inner luminous glow beam rising from box interior */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  opacity: isLidOpen ? 1 : 0,
                  scaleY: isLidOpen ? 1 : 0.3,
                }}
                transition={{ duration: 0.6, ease: MAGIC_EASE }}
                className="pointer-events-none absolute bottom-24 h-28 w-36 origin-bottom rounded-t-full blur-md"
                style={{
                  background:
                    "linear-gradient(to top, rgba(255,249,252,0.95), rgba(244,220,235,0.65), transparent)",
                }}
              />

              {/* 3D Hinged Lid + Satin Bow */}
              <motion.div
                initial={false}
                animate={
                  prefersReducedMotion
                    ? {
                        opacity: isLidOpen ? 0.35 : 1,
                        y: isLidOpen ? -14 : 0,
                      }
                    : isLidOpen
                      ? {
                          rotateX: 112,
                          y: -26,
                          z: -22,
                          opacity: 0.85,
                        }
                      : { rotateX: 0, y: 0, z: 0, opacity: 1 }
                }
                transition={{ duration: 0.72, ease: MAGIC_EASE }}
                style={{ transformOrigin: "50% 0%" }}
                className="preserve-3d relative z-20 flex w-[11.75rem] flex-col items-center"
              >
                {/* Satin Bow (unties/fades outward) */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={
                    isRibbonReleased
                      ? { opacity: 0, y: -18, scale: 1.15 }
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  transition={{ duration: 0.42, ease: MAGIC_EASE }}
                  className="relative -mb-2 flex items-center justify-center"
                >
                  <span className="h-7 w-9 -rotate-14 rounded-full border border-[var(--deep-mauve)]/35 bg-[var(--soft-pink)] shadow-xs" />
                  <span className="z-10 -mx-2 h-4 w-4 rounded-full border border-[var(--silver)] bg-[var(--pearl)] shadow-xs" />
                  <span className="h-7 w-9 rotate-14 rounded-full border border-[var(--deep-mauve)]/35 bg-[var(--light-purple)] shadow-xs" />
                </motion.div>

                {/* Lid Body */}
                <div
                  className="relative h-8 w-full overflow-hidden rounded-xl border border-[var(--silver)] shadow-[0_8px_18px_-8px_rgba(118,91,131,0.3)]"
                  style={{
                    background:
                      "linear-gradient(135deg, #FFF9FC 0%, #F4DCEB 55%, #E9DFF7 100%)",
                  }}
                >
                  {/* Lid Center Ribbon */}
                  <div
                    className="mx-auto h-full w-7 opacity-90"
                    style={{
                      background:
                        "linear-gradient(180deg, #F4DCEB 0%, #C9B6E4 65%, #765B83 100%)",
                    }}
                  />
                </div>
              </motion.div>

              {/* Box Interior Cavity (visible when lid opens) */}
              <div
                aria-hidden="true"
                className={`-mt-2 h-3 w-40 rounded-t-md border-x border-t border-[var(--silver)] transition-colors duration-500 ${
                  isLidOpen ? "bg-[#563f66]" : "bg-[var(--lavender)]/60"
                }`}
              />

              {/* Box Base */}
              <div
                className="relative -mt-1 flex h-28 w-44 items-center justify-center overflow-hidden rounded-b-2xl border border-[var(--silver)] shadow-[0_18px_36px_-14px_rgba(118,91,131,0.34)]"
                style={{
                  background:
                    "linear-gradient(150deg, #FFF9FC 0%, #E9DFF7 48%, #C9B6E4 100%)",
                }}
              >
                {/* Vertical satin ribbon */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={
                    isRibbonReleased
                      ? { scaleY: 0.9, opacity: 0.28 }
                      : { scaleY: 1, opacity: 0.92 }
                  }
                  transition={{ duration: 0.45, ease: MAGIC_EASE }}
                  className="h-full w-7"
                  style={{
                    background:
                      "linear-gradient(180deg, #C9B6E4 0%, #F4DCEB 50%, #765B83 100%)",
                  }}
                />
                {/* Horizontal satin band */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={
                    isRibbonReleased ? { opacity: 0.22 } : { opacity: 0.8 }
                  }
                  transition={{ duration: 0.45, ease: MAGIC_EASE }}
                  className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 border-y border-[var(--pearl)]/60 bg-[var(--soft-pink)]/75"
                />
                {/* Subtle metallic highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.45)_0%,transparent_45%)]"
                />
              </div>
            </div>
          </button>
        </motion.div>

        {/* Prompt / Reveal Area */}
        <div
          aria-live="polite"
          className="relative z-10 mt-3 flex w-full max-w-lg flex-col items-center text-center"
        >
          <AnimatePresence mode="wait">
            {giftState === "revealed" ? (
              <motion.div
                key="revealed-message"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.55, ease: MAGIC_EASE }}
                className="w-full rounded-2xl border border-[var(--lavender)] bg-[var(--pearl)]/92 px-6 py-6 shadow-[0_14px_32px_-12px_rgba(118,91,131,0.22)]"
              >
                <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-[var(--deep-mauve)] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {birthdayContent.gift.surpriseTitle}
                </p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.15rem,1rem+0.65vw,1.4rem)] leading-relaxed text-[var(--ink-primary)]">
                  {birthdayContent.gift.surpriseMessage}
                </p>

                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--silver)] bg-[var(--pearl)] px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--ink-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--light-purple)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {birthdayContent.gift.replayButtonLabel}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="idle-prompt"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: MAGIC_EASE }}
                className="flex flex-col items-center gap-4"
              >
                <p className="font-[family-name:var(--font-accent)] text-[1.35rem] italic text-[var(--ink-secondary)]">
                  {birthdayContent.gift.promptLine}
                </p>

                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={giftState !== "idle"}
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--deep-mauve)] px-7 py-3.5 text-sm font-medium tracking-wide text-[var(--pearl)] shadow-[0_12px_28px_-8px_rgba(118,91,131,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#644c70] disabled:cursor-wait disabled:opacity-75"
                >
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {giftState === "idle"
                      ? birthdayContent.gift.openButtonLabel
                      : "Unwrapping your surprise..."}
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
