"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRight } from "lucide-react"

import { money } from "@/components/plate-sale/ps-primitives"
import type { OrderSummary } from "@/lib/plate-sale-order"

/**
 * Running total, pinned to the bottom edge while the visitor builds.
 *
 * It retires the moment the order form scrolls into view rather than
 * sitting on top of it forever. That is why the page needs no permanent
 * bottom padding reserved for a bar that is usually not there — the
 * alternative is a dead gutter under the footer on every visit.
 */
export function PSSummaryBar({
  summary,
  suppressed,
  onReview,
}: {
  summary: OrderSummary
  /** True once the order form is on screen and the bar is redundant. */
  suppressed: boolean
  onReview: () => void
}) {
  const reduce = useReducedMotion()
  const show = summary.itemCount > 0 && !suppressed

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: reduce ? 0 : "110%", opacity: reduce ? 0 : 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduce ? 0 : "110%", opacity: reduce ? 0 : 1 }}
          transition={{ duration: reduce ? 0.15 : 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-[70] border-t-2 border-foreground bg-elevated shadow-[0_-6px_0_var(--blue)]"
        >
          <div className="mx-auto flex max-w-[1180px] items-center gap-3 px-4 py-3 sm:gap-6 sm:px-8 sm:py-3.5">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-faint">
                {summary.plateCount > 0
                  ? `${summary.plateCount} plate${summary.plateCount > 1 ? "s" : ""}`
                  : "No plates"}
                {summary.sideCount > 0 && ` · ${summary.sideCount} sides`}
                {summary.extraSides > 0 && ` · ${summary.extraSides} extra`}
              </p>
              <p className="mt-0.5 truncate font-display text-[24px] leading-none font-bold tabular-nums text-blue sm:text-[28px]">
                {money(summary.total)}
              </p>
            </div>

            <button
              type="button"
              onClick={onReview}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 border-2 border-red bg-red px-4 py-3 font-mono text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap text-white uppercase transition-colors hover:border-red-deep hover:bg-red-deep sm:px-6 sm:py-3.5 sm:text-[11px]"
            >
              Review order
              <ArrowRight aria-hidden strokeWidth={2.5} className="size-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PSSummaryBar
