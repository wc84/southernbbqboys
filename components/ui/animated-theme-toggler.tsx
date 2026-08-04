"use client"

import { useCallback, useRef, useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

import { AnimatePresence, motion } from "motion/react"
import { Moon, Sun } from "lucide-react"

import {
  getPitServerSnapshot,
  getPitSnapshot,
  setPit,
  subscribePit,
} from "@/components/pit-store"
import { pitNames } from "@/lib/pit-concept"
import { cn } from "@/lib/utils"

type AnimatedThemeTogglerProps = {
  className?: string
}

/**
 * Swaps site 1 between its two concepts — Midnight Pit and High Noon.
 *
 * These are two separate designs, not one design in two colourways, so
 * this mounts a different page rather than re-tinting the current one.
 * The View Transition API wipes the incoming concept in as a circle
 * expanding from the button; the DOM has to already be swapped when the
 * transition callback returns, hence `flushSync`.
 *
 * Degrades to an instant swap where View Transitions are unsupported
 * (Firefox) or the visitor has asked for reduced motion.
 */
export const AnimatedThemeToggler = ({
  className,
}: AnimatedThemeTogglerProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const concept = useSyncExternalStore(
    subscribePit,
    getPitSnapshot,
    getPitServerSnapshot,
  )
  const isDark = concept === "midnight"

  const onToggle = useCallback(async () => {
    const next = isDark ? "highnoon" : "midnight"

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (
      reduceMotion ||
      typeof document.startViewTransition !== "function" ||
      !buttonRef.current
    ) {
      setPit(next)
      return
    }

    /* Measure BEFORE the swap. Each concept ships its own nav, so this
       button is inside the subtree that setPit replaces — read the rect
       after awaiting and buttonRef.current is already null. Taking it up
       front is also the truer origin: the circle should open from where
       the button was when it was clicked. */
    const { left, top, width, height } =
      buttonRef.current.getBoundingClientRect()
    const centerX = left + width / 2
    const centerY = top + height / 2
    // Radius that still reaches the furthest corner from the button.
    const maxDistance = Math.hypot(
      Math.max(centerX, window.innerWidth - centerX),
      Math.max(centerY, window.innerHeight - centerY),
    )

    await document.startViewTransition(() => flushSync(() => setPit(next)))
      .ready

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${centerX}px ${centerY}px)`,
          `circle(${maxDistance}px at ${centerX}px ${centerY}px)`,
        ],
      },
      {
        duration: 700,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      },
    )
  }, [isDark])

  const target = isDark ? pitNames.highnoon : pitNames.midnight

  return (
    <button
      ref={buttonRef}
      onClick={onToggle}
      aria-label={`Switch to the ${target} concept`}
      title={target}
      className={cn(
        "grid size-10 shrink-0 cursor-pointer place-items-center text-foreground transition-colors hover:text-red",
        className,
      )}
      type="button"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun-icon" : "moon-icon"}
          initial={{ opacity: 0, scale: 0.55, rotate: isDark ? 25 : -25 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.33 }}
          className="grid place-items-center"
        >
          {isDark ? (
            <Sun strokeWidth={2.25} className="size-[22px]" />
          ) : (
            <Moon strokeWidth={2.25} className="size-[22px]" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default AnimatedThemeToggler
