"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const GLITCH_CHARS = "!@#$%^&*<>{}[]|/\\~";

type LoaderGlitchTextProps = {
  text?: string;
  intensity?: "subtle" | "medium" | "heavy";
  className?: string;
  /**
   * Chromatic-aberration layers. Defaults are red + white so the loader
   * stays inside the black/white/red palette; pass any CSS colour to
   * retheme it.
   */
  aberrationA?: string;
  aberrationB?: string;
  /** Scanline tint. Light on a dark stage, dark on a light one. */
  scanline?: string;
};

export type { LoaderGlitchTextProps };

export function LoaderGlitchText({
  text = "LOADING",
  intensity = "medium",
  className,
  aberrationA = "var(--red-hot)",
  aberrationB = "rgba(255,255,255,0.55)",
  scanline = "rgba(0,0,0,0.03)",
}: LoaderGlitchTextProps) {
  // `scramble` holds only the transient corrupted frame; the clean text is
  // whatever the caller passed. Deriving displayText this way means a new
  // `text` prop shows up immediately with no state-sync effect.
  const [scramble, setScramble] = useState<string | null>(null);
  const displayText = scramble ?? text;

  const textRef = useRef(text);
  const rafRef = useRef<number>(0);
  const lastScrambleRef = useRef<number>(0);
  const scrambleTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    textRef.current = text;
  }, [text]);

  const intensityConfig = {
    subtle: {
      translateScale: 1,
      duration: "4s",
      interval: 300,
      scrambleChars: 1,
    },
    medium: {
      translateScale: 1,
      duration: "2s",
      interval: 150,
      scrambleChars: 2,
    },
    heavy: {
      translateScale: 1.5,
      duration: "1s",
      interval: 80,
      scrambleChars: 3,
    },
  }[intensity];

  const scrambleText = useCallback(() => {
    const chars = textRef.current.split("");
    const indices = new Set<number>();

    while (
      indices.size < Math.min(intensityConfig.scrambleChars, chars.length)
    ) {
      indices.add(Math.floor(Math.random() * chars.length));
    }

    const scrambled = chars.map((char, i) =>
      indices.has(i) && char !== " "
        ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
        : char,
    );

    setScramble(scrambled.join(""));

    scrambleTimeoutRef.current = setTimeout(
      () => {
        setScramble(null);
      },
      50 + Math.random() * 50,
    );
  }, [intensityConfig.scrambleChars]);

  useEffect(() => {
    let running = true;

    const animate = (timestamp: number) => {
      if (!running) return;

      if (timestamp - lastScrambleRef.current >= intensityConfig.interval) {
        lastScrambleRef.current = timestamp;
        scrambleText();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      running = false;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      if (scrambleTimeoutRef.current) {
        clearTimeout(scrambleTimeoutRef.current);
      }
    };
  }, [intensityConfig.interval, scrambleText]);

  return (
    <output
      data-slot="loader-glitch-text"
      aria-live="polite"
      aria-label={text}
      className={cn("relative inline-block font-mono", className)}
      style={
        {
          "--translate-scale": intensityConfig.translateScale,
        } as React.CSSProperties
      }
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="relative text-foreground">
        {displayText}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          color: aberrationA,
          animation: `glitch-clip-1 ${intensityConfig.duration} infinite linear alternate-reverse`,
        }}
      >
        {displayText}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          color: aberrationB,
          animation: `glitch-clip-2 ${intensityConfig.duration} infinite linear alternate-reverse`,
        }}
      >
        {displayText}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${scanline} 2px, ${scanline} 4px)`,
        }}
      />
    </output>
  );
}

export default LoaderGlitchText;
