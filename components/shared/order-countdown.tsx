"use client"

import { useCallback, useState } from "react"

import FlipClock from "@/components/ui/flip-clock"
import { orderCutoff } from "@/lib/site-config"
import { cn } from "@/lib/utils"

type OrderCountdownProps = {
  concept: "midnight" | "stamp"
  className?: string
  size?: "xs" | "sm" | "md" | "lg" | "xl"
}

/**
 * The order-cutoff clock. Target lives in `lib/site-config.ts` — change
 * `orderCutoff.target` and both concepts update.
 */
export function OrderCountdown({
  concept,
  className,
  size = "lg",
}: OrderCountdownProps) {
  const [expired, setExpired] = useState(false)
  const handleExpire = useCallback(() => setExpired(true), [])

  const isDark = concept === "midnight"

  return (
    <div
      className={cn(
        "relative flex max-w-full flex-col items-center",
        isDark
          ? "border border-border bg-surface/70 px-3 py-10 sm:px-12"
          : "border-2 border-foreground bg-surface px-3 py-10 shadow-[8px_8px_0_var(--foreground)] sm:px-12",
        className,
      )}
    >
      {/* eyebrow */}
      <div className="mb-1 flex items-center gap-3">
        <span
          className={cn(
            "size-1.5 shrink-0 bg-red",
            !expired && "live-dot rounded-full",
          )}
        />
        <span className="font-mono text-[10px] font-semibold tracking-[0.28em] uppercase text-red">
          {expired ? "Window closed" : orderCutoff.label}
        </span>
      </div>

      <p className="mb-8 max-w-md text-center font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
        {expired ? orderCutoff.closedNote : orderCutoff.note}
      </p>

      {expired ? (
        <p
          className={cn(
            "text-center uppercase leading-[0.9]",
            isDark
              ? "font-display text-[clamp(34px,7vw,68px)] font-bold"
              : "font-slab text-[clamp(28px,5.6vw,56px)]",
          )}
        >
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
            variant={isDark ? "secondary" : "default"}
            onExpire={handleExpire}
            className="sm:hidden"
          />
          <FlipClock
            countdown
            targetDate={orderCutoff.target}
            showDays="always"
            showLabels
            size={size}
            variant={isDark ? "secondary" : "default"}
            onExpire={handleExpire}
            className="hidden sm:flex"
          />

          <p className="mt-8 font-mono text-[10px] tracking-[0.24em] uppercase text-muted-foreground">
            Cutoff · {orderCutoff.targetLabel}
          </p>
        </>
      )}

      {/* red corner ticks — reads as a stamped frame in both concepts */}
      <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-red" />
      <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-red" />
      <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-red" />
      <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-red" />
    </div>
  )
}

export default OrderCountdown
