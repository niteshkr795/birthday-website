"use client";

import { useCallback, useState } from "react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { MusicToggle } from "@/components/layout/MusicToggle";
import { HeroSection } from "@/components/sections/HeroSection";
import { BirthdayCelebrationSection } from "@/components/sections/BirthdayCelebrationSection";
import { AppreciationSection } from "@/components/sections/AppreciationSection";
import { AestheticGallerySection } from "@/components/sections/AestheticGallerySection";
import { GiftRevealSection } from "@/components/sections/GiftRevealSection";
import { BirthdayLetterSection } from "@/components/sections/BirthdayLetterSection";
import { FinalCelebrationSection } from "@/components/sections/FinalCelebrationSection";
import { Confetti } from "@/components/ui/Confetti";

export default function BirthdayPage() {
  const [replayKey, setReplayKey] = useState(0);
  const [confettiState, setConfettiState] = useState<{
    trigger: number;
    intensity: "standard" | "gentle";
  }>({ trigger: 0, intensity: "standard" });

  const triggerConfetti = useCallback(
    (intensity: "standard" | "gentle" = "standard") => {
      setConfettiState((prev) => ({
        trigger: prev.trigger + 1,
        intensity,
      }));
    },
    []
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const handleReplayExperience = useCallback(() => {
    setReplayKey((prev) => prev + 1);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <AmbientBackground />
      <MusicToggle />
      <Confetti
        trigger={confettiState.trigger}
        intensity={confettiState.intensity}
      />

      <main className="relative z-10">
        <HeroSection
          onExplore={() => scrollToSection("celebration")}
          onJumpToGift={() => scrollToSection("gift")}
        />

        <BirthdayCelebrationSection
          key={`celebration-${replayKey}`}
          onMakeWish={() => triggerConfetti("standard")}
        />

        <AppreciationSection key={`appreciation-${replayKey}`} />

        <AestheticGallerySection />

        <GiftRevealSection
          replayKey={replayKey}
          onGiftReveal={() => triggerConfetti("gentle")}
        />

        <BirthdayLetterSection key={`letter-${replayKey}`} />

        <FinalCelebrationSection
          key={`final-${replayKey}`}
          onReplay={handleReplayExperience}
          onFinalCelebrate={() => triggerConfetti("gentle")}
        />
      </main>
    </div>
  );
}
