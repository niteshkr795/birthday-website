"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music, Pause, VolumeX } from "lucide-react";
import { birthdayContent } from "@/data/birthday-content";

// Gentle music-box notes in F major (F4, A4, C5, E5, G5, D5)
const MUSIC_BOX_NOTES = [
  349.23, // F4
  440.0,  // A4
  523.25, // C5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  440.0,  // A4
  392.0,  // G4
  349.23, // F4
  440.0,  // A4
  523.25, // C5
  783.99, // G5
  659.25, // E5
  523.25, // C5
  440.0,  // A4
  392.0,  // G4
];

export function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);

  const stopSynth = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "running") {
      audioCtxRef.current.suspend().catch(() => {});
    }
  }, []);

  const playBellNote = useCallback((ctx: AudioContext, freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.012, now + 0.03);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.7);
    overtone.stop(now + 0.85);
  }, []);

  const startSynth = useCallback(async () => {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioContextCtor) {
      throw new Error("Web Audio API unavailable");
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextCtor();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    playBellNote(ctx, MUSIC_BOX_NOTES[noteIdxRef.current % MUSIC_BOX_NOTES.length]);
    noteIdxRef.current += 1;

    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
    }
    intervalRef.current = window.setInterval(() => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== "running") return;
      const note =
        MUSIC_BOX_NOTES[noteIdxRef.current % MUSIC_BOX_NOTES.length];
      noteIdxRef.current += 1;
      playBellNote(audioCtxRef.current, note);
    }, 950);
  }, [playBellNote]);

  const handleToggle = async () => {
    if (isPlaying) {
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      stopSynth();
      setIsPlaying(false);
      return;
    }

    try {
      setIsUnavailable(false);
      const customSrc = birthdayContent.music.audioSrc?.trim();

      if (customSrc) {
        if (!audioElRef.current) {
          const el = new Audio(customSrc);
          el.loop = true;
          el.volume = 0.35;
          audioElRef.current = el;
        }
        await audioElRef.current.play();
      } else {
        await startSynth();
      }

      setIsPlaying(true);
    } catch {
      stopSynth();
      setIsPlaying(false);
      setIsUnavailable(true);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 z-40 sm:top-6 sm:right-6">
      <button
        type="button"
        onClick={handleToggle}
        aria-label={
          isUnavailable
            ? "Audio unavailable in this browser"
            : isPlaying
              ? birthdayContent.music.pauseLabel
              : birthdayContent.music.playLabel
        }
        title={
          isUnavailable
            ? "Audio unavailable"
            : isPlaying
              ? birthdayContent.music.pauseLabel
              : birthdayContent.music.playLabel
        }
        className="pearl-glass group inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
            isPlaying
              ? "bg-[var(--deep-mauve)] text-[var(--pearl)]"
              : "bg-[var(--light-purple)] text-[var(--deep-mauve)]"
          }`}
        >
          {isUnavailable ? (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          ) : isPlaying ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Music className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
        <span className="hidden sm:inline">
          {isUnavailable
            ? "Audio off"
            : isPlaying
              ? "Playing"
              : "Music"}
        </span>
      </button>
    </div>
  );
}
