"use client";

import { birthdayContent } from "@/data/birthday-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GiftBoxAnimation } from "@/components/ui/GiftBoxAnimation";

interface GiftRevealSectionProps {
  replayKey: number;
  onGiftReveal: () => void;
}

export function GiftRevealSection({
  replayKey,
  onGiftReveal,
}: GiftRevealSectionProps) {
  return (
    <section
      id="gift"
      aria-labelledby="gift-title"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg var(--in-oklab), var(--pearl) 0%, rgba(201,182,228,0.28) 50%, var(--pearl) 100%)",
      }}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          titleId="gift-title"
          eyebrow={birthdayContent.gift.eyebrow}
          title={birthdayContent.gift.title}
        />

        <div className="mt-10">
          <GiftBoxAnimation key={replayKey} onReveal={onGiftReveal} />
        </div>
      </div>
    </section>
  );
}
