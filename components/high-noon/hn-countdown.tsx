"use client"

import { useCallback, useState } from "react"

import FlipClock from "@/components/ui/flip-clock"
import { orderCutoff } from "@/lib/site-config"

/**
 * The order cutoff.
 *
 * Midnight's frame — a bordered panel with red ticks cut into the corners
 * — rebuilt in ink: 2px rule, hard cast shadow, solid black header. The
 * digit tiles run the `default` variant, which on this concept resolves to
 * black tiles with white numerals: the heaviest object on the page, which
 * is exactly what a white-stock layout needs anchoring it.
 */
export function HNCountdown() {
  const [expired, setExpired] = useState(false)
  const handleExpire = useCallback(() => setExpired(true), [])

  return (
    <div className="cast relative border-2 border-foreground bg-background">
      <div className="flex items-center justify-between border-b-2 border-foreground bg-foreground px-5 py-3">
        <span className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-background">
          <span
            className={`size-[7px] bg-red ${expired ? "" : "live-dot rounded-full"}`}
          />
          {expired ? "Window closed" : orderCutoff.label}
        </span>
        <span className="hidden font-mono text-[10px] tracking-[0.16em] uppercase text-background/60 sm:block">
          {orderCutoff.targetLabel}
        </span>
      </div>

      <div className="flex flex-col items-center px-4 py-9 sm:px-10">
        {expired ? (
          <p className="text-center font-display text-[clamp(30px,5.4vw,58px)] leading-[0.95] font-bold uppercase text-foreground">
            {orderCutoff.closedHeadline}
          </p>
        ) : (
          <>
            {/* Two sizes so the clock never overflows a phone. */}
            <FlipClock
              countdown
              targetDate={orderCutoff.target}
              showDays="always"
              showLabels
              size="xs"
              variant="default"
              onExpire={handleExpire}
              className="sm:hidden"
            />
            <FlipClock
              countdown
              targetDate={orderCutoff.target}
              showDays="always"
              showLabels
              size="lg"
              variant="default"
              onExpire={handleExpire}
              className="hidden sm:flex"
            />
          </>
        )}

        <p className="mt-8 max-w-[420px] text-center font-mono text-[10px] leading-[1.9] tracking-[0.16em] uppercase text-faint">
          {expired ? orderCutoff.closedNote : orderCutoff.note}
        </p>
      </div>

      {/* Red corner ticks — carried straight over from Midnight. */}
      <span className="pointer-events-none absolute -top-[2px] -left-[2px] size-4 border-t-[3px] border-l-[3px] border-red" />
      <span className="pointer-events-none absolute -top-[2px] -right-[2px] size-4 border-t-[3px] border-r-[3px] border-red" />
      <span className="pointer-events-none absolute -bottom-[2px] -left-[2px] size-4 border-b-[3px] border-l-[3px] border-red" />
      <span className="pointer-events-none absolute -right-[2px] -bottom-[2px] size-4 border-r-[3px] border-b-[3px] border-red" />
    </div>
  )
}

export default HNCountdown
