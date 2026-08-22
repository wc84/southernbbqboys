"use client"

import { useCallback, useState } from "react"

import FlipClock from "@/components/ui/flip-clock"
import { cutoff } from "@/lib/plate-sale"

/**
 * The cutoff, on the flyer's own furniture: an ink-ruled panel with a
 * solid blue header bar and red corner ticks.
 *
 * FlipClock's `default` variant resolves to `--primary` / `--primary-
 * foreground`, which under [data-concept="platesale"] is deep blue on
 * paper — so the tiles land in-palette with no per-concept override.
 * It renders all-zeros on the server and spins up on mount, so the
 * hydrated markup always matches.
 */
export function PSCountdown() {
  const [expired, setExpired] = useState(false)
  const handleExpire = useCallback(() => setExpired(true), [])

  return (
    <div className="relative border-2 border-foreground bg-elevated shadow-[7px_7px_0_var(--blue-mid)]">
      <div className="flex items-center justify-between gap-4 border-b-2 border-foreground bg-blue px-4 py-3 sm:px-5">
        <span className="flex items-center gap-2.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-background sm:text-[11px]">
          <span
            className={`size-[7px] bg-red ${expired ? "" : "live-dot rounded-full"}`}
          />
          {expired ? "Window closed" : cutoff.label}
        </span>
        <span className="hidden font-mono text-[10px] tracking-[0.16em] uppercase text-background/70 sm:block">
          {cutoff.targetLabel}
        </span>
      </div>

      <div className="flex flex-col items-center px-2 py-8 sm:px-6 sm:py-10 lg:px-10">
        {expired ? (
          <p className="text-center font-display text-[clamp(28px,5.4vw,54px)] leading-[0.95] font-bold uppercase text-blue">
            {cutoff.closedHeadline}
          </p>
        ) : (
          <>
            {/* Four sizes, not two. Each FlipClock size is a fixed pixel
                width per digit, so one size cannot span the range: `lg`
                needs about 660px and the panel only clears that past
                1024px, which is why the digits ran out of the frame at
                tablet widths. Only one is ever in the layout — the rest
                are `hidden`, so nothing overlaps. */}
            <FlipClock
              countdown
              targetDate={cutoff.target}
              showDays="always"
              showLabels
              size="xs"
              variant="default"
              onExpire={handleExpire}
              // `.clock-fit` scales this down under ~370px, where even the
              // smallest FlipClock is wider than the panel. See globals.css.
              className="clock-fit sm:hidden"
            />
            <FlipClock
              countdown
              targetDate={cutoff.target}
              showDays="always"
              showLabels
              size="sm"
              variant="default"
              onExpire={handleExpire}
              className="hidden sm:flex md:hidden"
            />
            <FlipClock
              countdown
              targetDate={cutoff.target}
              showDays="always"
              showLabels
              size="md"
              variant="default"
              onExpire={handleExpire}
              className="hidden md:flex lg:hidden"
            />
            <FlipClock
              countdown
              targetDate={cutoff.target}
              showDays="always"
              showLabels
              size="lg"
              variant="default"
              onExpire={handleExpire}
              className="hidden lg:flex"
            />
          </>
        )}

        <p className="mt-7 max-w-[420px] text-center font-mono text-[10px] leading-[1.9] tracking-[0.14em] uppercase text-faint">
          {expired ? cutoff.closedNote : cutoff.note}
        </p>
      </div>

      <span className="pointer-events-none absolute -top-[2px] -left-[2px] size-4 border-t-[3px] border-l-[3px] border-red" />
      <span className="pointer-events-none absolute -top-[2px] -right-[2px] size-4 border-t-[3px] border-r-[3px] border-red" />
      <span className="pointer-events-none absolute -bottom-[2px] -left-[2px] size-4 border-b-[3px] border-l-[3px] border-red" />
      <span className="pointer-events-none absolute -right-[2px] -bottom-[2px] size-4 border-r-[3px] border-b-[3px] border-red" />
    </div>
  )
}

export default PSCountdown
