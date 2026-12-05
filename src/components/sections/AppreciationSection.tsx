"use client";

import { motion, useReducedMotion } from "motion/react";
import { birthdayContent } from "@/data/birthday-content";
import { defaultViewport, staggerContainerVariants } from "@/lib/animation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AppreciationCard } from "@/components/ui/AppreciationCard";

export function AppreciationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="appreciation"
      aria-labelledby="appreciation-title"
      className="relative px-5 py-20 sm:px-8 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg var(--in-oklab), var(--pearl) 0%, rgba(244,220,235,0.34) 52%, var(--pearl) 100%)",
      }}
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          titleId="appreciation-title"
          eyebrow={birthdayContent.appreciation.eyebrow}
          title={birthdayContent.appreciation.title}
          subtitle={birthdayContent.appreciation.subtitle}
        />

        <motion.div
          variants={staggerContainerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {birthdayContent.appreciation.cards.map((card) => (
            <AppreciationCard
              key={card.id}
              card={card}
              flipHint={birthdayContent.appreciation.flipHint}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
