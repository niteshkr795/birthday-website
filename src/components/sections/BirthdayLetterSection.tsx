"use client";

import { birthdayContent } from "@/data/birthday-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnvelopeReveal } from "@/components/ui/EnvelopeReveal";

export function BirthdayLetterSection() {
  return (
    <section
      id="letter"
      aria-labelledby="letter-title"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg var(--in-oklab), var(--pearl) 0%, rgba(244,220,235,0.42) 52%, var(--pearl) 100%)",
      }}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          titleId="letter-title"
          eyebrow={birthdayContent.letter.eyebrow}
          title={birthdayContent.letter.title}
          subtitle={birthdayContent.letter.subtitle}
        />

        <div className="mt-12">
          <EnvelopeReveal />
        </div>
      </div>
    </section>
  );
}
