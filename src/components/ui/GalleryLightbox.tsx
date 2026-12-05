"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/birthday-content";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  const isOutsideDialogBox = (
    e: React.PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="lightbox-caption"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = "";
        }
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          handlePrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          handleNext();
        }
      }}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        pressedOutsideRef.current = isOutsideDialogBox(e, dialog);
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (pressedOutsideRef.current && isOutsideDialogBox(e, dialog)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      }}
      className="m-auto w-[min(92vw,34rem)] max-h-[92dvh] overflow-y-auto rounded-[1.75rem] border border-[var(--silver)] bg-[var(--pearl)] p-0 text-[var(--ink-primary)] shadow-[0_28px_70px_-15px_rgba(24,14,36,0.55)] open:flex open:flex-col"
    >
      {activeItem ? (
        <div className="flex flex-col">
          {/* Header bar */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--silver)]/70 px-5 py-3.5">
            <h1
              id="lightbox-caption"
              className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink-primary)]"
            >
              {activeItem.caption}
            </h1>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close gallery preview"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--silver)] bg-[var(--pearl)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--light-purple)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Image Frame */}
          <div className="relative bg-[var(--light-purple)]/35 p-3 sm:p-4">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-2xl border border-[var(--silver)]/80 bg-[var(--pearl)]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          {/* Footer navigation */}
          <div className="flex items-center justify-between gap-3 border-t border-[var(--silver)]/70 px-5 py-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous artwork"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--silver)] bg-[var(--pearl)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--light-purple)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>

            <span className="text-xs font-medium tracking-wider text-[var(--ink-secondary)]">
              {(activeIndex ?? 0) + 1} / {items.length}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next artwork"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--silver)] bg-[var(--pearl)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--light-purple)]"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
