"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Expand } from "lucide-react";
import { birthdayContent } from "@/data/birthday-content";
import {
  cardRevealVariants,
  defaultViewport,
  staggerContainerVariants,
} from "@/lib/animation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";

export function AestheticGallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle restrained parallax for center column on desktop only
  const centerParallaxY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg var(--in-oklab), var(--pearl) 0%, rgba(233,223,247,0.42) 48%, rgba(244,220,235,0.34) 85%, var(--pearl) 100%)",
      }}
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          titleId="gallery-title"
          eyebrow={birthdayContent.gallery.eyebrow}
          title={birthdayContent.gallery.title}
          subtitle={birthdayContent.gallery.subtitle}
        />

        <motion.div
          variants={staggerContainerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {birthdayContent.gallery.items.map((item, idx) => {
            const isMiddleColumn = idx % 3 === 1;
            const useParallax = !prefersReducedMotion && isDesktop && isMiddleColumn;
            return (
              <motion.div
                key={item.id}
                variants={cardRevealVariants}
                style={useParallax ? { y: centerParallaxY } : undefined}
                className={isMiddleColumn ? "lg:mt-4" : ""}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open ${item.caption} in lightbox`}
                  className="pearl-glass group relative flex w-full flex-col overflow-hidden rounded-[1.5rem] p-2.5 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--deep-mauve)]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.1rem] bg-[var(--light-purple)]/40">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
                      className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        prefersReducedMotion
                          ? ""
                          : "[@media(hover:hover)]:group-hover:scale-[1.045]"
                      }`}
                    />

                    {/* Subtle view affordance pill */}
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--silver)]/90 bg-[var(--pearl)]/90 text-[var(--deep-mauve)] shadow-sm backdrop-blur-xs transition-transform duration-300 group-hover:scale-105"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-2.5 pt-3 pb-1.5">
                    <span className="font-[family-name:var(--font-display)] text-[1.05rem] font-medium text-[var(--ink-primary)]">
                      {item.caption}
                    </span>
                    <span className="text-[11px] font-medium tracking-wider text-[var(--deep-mauve)] uppercase">
                      View
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <GalleryLightbox
        items={birthdayContent.gallery.items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={setActiveIndex}
      />
    </section>
  );
}
