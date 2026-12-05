"use client";

import { useEffect, useRef } from "react";

interface ConfettiProps {
  trigger: number;
  intensity?: "standard" | "gentle";
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  color: string;
  shape: "ribbon" | "star" | "pearl";
  opacity: number;
}

const PALETTE = [
  "#C9B6E4", // Lavender
  "#F4DCEB", // Soft pink
  "#FFF9FC", // Pearl white
  "#D8D8E2", // Silver
  "#765B83", // Deep mauve
  "#E9DFF7", // Light purple
];

export function Confetti({ trigger, intensity = "standard" }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (trigger <= 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isDisposed = false;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = intensity === "gentle" ? 44 : 78;

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const fromLeft = idx % 2 === 0;
      const originX =
        intensity === "gentle"
          ? width * (0.15 + Math.random() * 0.7)
          : fromLeft
            ? width * (0.18 + Math.random() * 0.24)
            : width * (0.58 + Math.random() * 0.24);
      const originY =
        intensity === "gentle" ? height * 0.22 : height * (0.42 + Math.random() * 0.14);

      const shapes: Particle["shape"][] = ["ribbon", "star", "pearl"];
      return {
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * (intensity === "gentle" ? 5.5 : 8.5),
        vy: -(3.5 + Math.random() * (intensity === "gentle" ? 4.5 : 7.5)),
        size: 5 + Math.random() * 5.5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.14,
        color: PALETTE[idx % PALETTE.length],
        shape: shapes[idx % shapes.length],
        opacity: 0.95,
      };
    });

    const startTime = performance.now();
    const duration = intensity === "gentle" ? 2800 : 3400;

    const drawStar = (
      context: CanvasRenderingContext2D,
      r: number
    ) => {
      context.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const outerX = Math.cos(angle) * r;
        const outerY = Math.sin(angle) * r;
        const innerAngle = angle + Math.PI / 4;
        const innerX = Math.cos(innerAngle) * (r * 0.35);
        const innerY = Math.sin(innerAngle) * (r * 0.35);
        if (i === 0) context.moveTo(outerX, outerY);
        else context.lineTo(outerX, outerY);
        context.lineTo(innerX, innerY);
      }
      context.closePath();
      context.fill();
    };

    const tick = (now: number) => {
      if (isDisposed) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let anyVisible = false;
      for (const p of particles) {
        p.vy += 0.16; // gentle gravity
        p.vx *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;

        if (progress > 0.65) {
          p.opacity = Math.max(0, 1 - (progress - 0.65) / 0.35);
        }

        if (p.opacity > 0.01 && p.y < window.innerHeight + 40) {
          anyVisible = true;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === "ribbon") {
            ctx.fillRect(-p.size * 0.6, -p.size * 0.28, p.size * 1.2, p.size * 0.56);
          } else if (p.shape === "star") {
            drawStar(ctx, p.size * 0.72);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.36, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (elapsed < duration && anyVisible) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [trigger, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
