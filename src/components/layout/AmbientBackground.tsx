"use client";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Soft pastel atmospheric orbs */}
      <div
        className="animate-magic-drift absolute -top-28 -left-24 h-[26rem] w-[26rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(201,182,228,0.55) 0%, rgba(233,223,247,0) 70%)",
        }}
      />
      <div
        className="animate-magic-float-slow absolute top-[28%] -right-24 h-[24rem] w-[24rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(244,220,235,0.65) 0%, rgba(255,249,252,0) 70%)",
        }}
      />
      <div
        className="animate-magic-drift absolute bottom-[12%] -left-20 h-[22rem] w-[22rem] rounded-full opacity-35 blur-3xl"
        style={{
          animationDelay: "1.8s",
          background:
            "radial-gradient(circle, rgba(233,223,247,0.7) 0%, rgba(255,249,252,0) 72%)",
        }}
      />

      {/* Restrained twinkling four-point sparkles */}
      <svg
        className="animate-magic-twinkle absolute top-[14%] left-[10%] h-4 w-4 text-[var(--deep-mauve)]/35"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
      </svg>
      <svg
        className="animate-magic-twinkle absolute top-[22%] right-[14%] h-3.5 w-3.5 text-[var(--lavender)]"
        style={{ animationDelay: "1.1s" }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
      </svg>
      <svg
        className="animate-magic-twinkle absolute top-[54%] left-[7%] h-3 w-3 text-[var(--deep-mauve)]/30"
        style={{ animationDelay: "2.1s" }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
      </svg>
      <svg
        className="animate-magic-twinkle absolute top-[72%] right-[10%] h-4 w-4 text-[var(--lavender)]/80"
        style={{ animationDelay: "0.6s" }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
      </svg>

      {/* Delicate pearl dots */}
      <span className="animate-magic-float absolute top-[38%] left-[16%] h-2 w-2 rounded-full bg-[var(--pearl)] ring-1 ring-[var(--silver)]/80" />
      <span
        className="animate-magic-float-slow absolute top-[62%] right-[18%] h-2.5 w-2.5 rounded-full bg-[var(--soft-pink)] ring-1 ring-[var(--silver)]/70"
        style={{ animationDelay: "1.4s" }}
      />
    </div>
  );
}
