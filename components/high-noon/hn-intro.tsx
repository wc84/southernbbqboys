"use client"

import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { asset, business } from "@/lib/site-config"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

const PLATES = ["Pit lit", "Post oak on", "Holding 228°", "Serving it up"]

/**
 * High Noon's intro: a plate going down on press.
 *
 * Midnight's loader glitches over a black screen. This one prints — the
 * red sun fills from nothing to full, the ink bar runs, and each plate is
 * stamped as it lands. No fades, no glows; the only motion is a hard edge
 * moving.
 *
 * Shares Midnight's sessionStorage key on purpose: one intro per tab, no
 * matter which concept you land on or switch to.
 */
export function HNIntro({
  duration = 3400,
  storageKey = "sbb:intro-seen",
}: {
  duration?: number
  storageKey?: string
}) {
  // Visible on the server so the page never flashes behind it; the layout
  // effect hides it before first paint for a repeat visitor.
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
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
    const total = reduce ? 800 : duration

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total)
      setProgress(p)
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

  const landed = Math.min(PLATES.length, Math.floor(progress * PLATES.length) + 1)
  const pct = Math.round(progress * 100)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="hn-intro"
          className="dotgrid fixed inset-0 z-[200] flex flex-col overflow-hidden bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-label={`Loading ${business.name}`}
        >
          {/* The sun climbing: a hard red disc revealed bottom-up, never
              faded in. */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 size-[min(520px,74vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[3px] border-red"
          >
            <div
              className="absolute inset-x-0 bottom-0 bg-red"
              style={{ height: `${pct}%` }}
            />
          </div>

          <div className="relative flex flex-1 items-center justify-center px-7">
            <div className="w-full max-w-[560px] text-center">
              <div className="relative mx-auto mb-7 size-[68px]">
                <Image
                  src={asset("/logo.png")}
                  alt=""
                  fill
                  priority
                  sizes="192px"
                  className="object-contain"
                />
              </div>

              <div className="inline-block border-2 border-foreground bg-background px-5 py-3">
                <span className="font-display text-[clamp(20px,4.4vw,34px)] leading-none font-bold tracking-[0.04em] uppercase text-foreground">
                  {PLATES[landed - 1]}
                </span>
              </div>
            </div>
          </div>

          <div className="relative shrink-0 border-t-[3px] border-foreground bg-background">
            <div className="h-3 bg-surface">
              <div
                className="h-full bg-red"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex items-center justify-between px-6 py-3.5 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-foreground sm:px-8">
              <span>High Noon</span>
              <span className="tabular-nums">
                Plate {landed} / {PLATES.length}
              </span>
              <span className="tabular-nums">
                {String(pct).padStart(3, "0")}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default HNIntro
