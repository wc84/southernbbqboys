"use client"

import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { LoaderGlitchText } from "@/components/ui/loader-glitch-text"
import { asset } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

const STATUS_LINES = [
  "LIGHTING THE PIT",
  "STOKING POST OAK",
  "HOLDING 228 F",
  "SERVING IT UP",
]

type IntroLoaderProps = {
  concept: "midnight" | "stamp"
  /** Total time the loader holds the screen, in ms. */
  duration?: number
  /** sessionStorage key — share it to show the intro once per browser tab. */
  storageKey?: string
}

export function IntroLoader({
  concept,
  duration = 4000,
  storageKey = "sbb:intro-seen",
}: IntroLoaderProps) {
  // Rendered visible on the server so there is never a flash of the page
  // behind it. The layout effect below hides it before first paint when the
  // visitor has already seen it this session.
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const [line, setLine] = useState(0)
  const startedRef = useRef(false)

  useIsomorphicLayoutEffect(() => {
    let seen = false
    try {
      seen = window.sessionStorage.getItem(storageKey) === "1"
    } catch {
      // private mode / storage disabled — just show the intro
    }
    if (seen) setVisible(false)
    else startedRef.current = true
  }, [storageKey])

  useEffect(() => {
    if (!visible || !startedRef.current) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const total = reduce ? 900 : duration

    // Lock the page while the intro holds the screen.
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total)
      setProgress(p)
      setLine(Math.min(STATUS_LINES.length - 1, Math.floor(p * STATUS_LINES.length)))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        try {
          window.sessionStorage.setItem(storageKey, "1")
        } catch {
          /* no-op */
        }
        setVisible(false)
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = prevOverflow
    }
  }, [visible, duration, storageKey])

  const isDark = concept === "midnight"

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Loading Southern Barbecue Boys"
        >
          {/* Dimmed brand mark, sitting behind everything */}
          <motion.div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className={cn(
                "relative aspect-square w-[min(78vw,620px)]",
                isDark ? "opacity-[0.14]" : "opacity-[0.07]",
              )}
            >
              <Image
                src={asset(isDark ? "/logo-white.png" : "/logo.png")}
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 90vw, 900px"
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Red pool of light bleeding up from the floor */}
          {isDark && (
            <div
              className="pointer-events-none absolute bottom-0 left-1/2 h-[46vh] w-[140vw] -translate-x-1/2"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--red) 34%, transparent) 0%, transparent 66%)",
              }}
            />
          )}

          <div className="relative z-10 flex w-full max-w-[560px] flex-col items-center px-6">
            <LoaderGlitchText
              text={STATUS_LINES[line]}
              intensity="medium"
              aberrationA="var(--red-hot)"
              aberrationB={
                isDark ? "rgba(255,255,255,0.55)" : "rgba(11,11,12,0.45)"
              }
              scanline={isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)"}
              className={cn(
                "text-center text-[clamp(18px,4.4vw,30px)] font-semibold tracking-[0.28em]",
              )}
            />

            {/* Progress rail */}
            <div className="mt-10 h-px w-full bg-border">
              <div
                className="h-px bg-red transition-none"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between font-mono text-[9px] tracking-[0.28em] uppercase text-muted-foreground">
              <span>Southern Barbecue Boys</span>
              <span className="tabular-nums">
                {String(Math.round(progress * 100)).padStart(3, "0")}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default IntroLoader
