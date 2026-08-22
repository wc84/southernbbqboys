"use client"

import { money } from "@/components/plate-sale/ps-primitives"
import { rules } from "@/lib/plate-sale"
import type { OrderSummary } from "@/lib/plate-sale-order"
import { cn } from "@/lib/utils"

/**
 * The order, restated as a ticket.
 *
 * Sides are listed but not priced per line, because a side's cost is not
 * a property of that side — it depends on how many plates are in the
 * order. Pricing them individually would either show four $0 rows or
 * pick an arbitrary side to charge for. So the allowance is settled once,
 * in its own row, under the list.
 */
export function PSOrderRecap({
  summary,
  onEdit,
  compact = false,
}: {
  summary: OrderSummary
  onEdit?: () => void
  compact?: boolean
}) {
  const {
    plateLines,
    sideLines,
    includedSides,
    extraSides,
    sidesSubtotal,
    total,
    itemCount,
  } = summary

  if (itemCount === 0) {
    return (
      <div className="border-2 border-dashed border-rule px-5 py-8 text-center">
        <p className="font-display text-[19px] leading-tight font-semibold uppercase text-foreground">
          Nothing picked yet
        </p>
        <p className="mx-auto mt-2 max-w-[34ch] text-[14px] leading-[1.6] font-medium text-muted-foreground">
          Choose a plate or two above and it lands here.
        </p>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="mt-5 cursor-pointer border-b-2 border-red pb-0.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-red transition-colors hover:border-foreground hover:text-foreground"
          >
            Go to the menu
          </button>
        )}
      </div>
    )
  }

  return (
    <div className={cn("border-2 border-foreground bg-elevated", compact && "border-blue")}>
      <ul className="divide-y divide-rule">
        {plateLines.map((l) => (
          <li key={l.id} className="flex items-baseline gap-3 px-4 py-3 sm:px-5">
            <span className="w-7 shrink-0 font-mono text-[11px] font-semibold tabular-nums text-red">
              {l.qty}×
            </span>
            <span className="flex-1 font-display text-[16px] leading-tight font-semibold uppercase text-foreground">
              {l.name}
            </span>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-faint">
              {money(l.unitPrice!)}
            </span>
            <span className="w-16 shrink-0 text-right font-display text-[17px] font-bold tabular-nums text-foreground">
              {money(l.lineTotal!)}
            </span>
          </li>
        ))}

        {sideLines.length > 0 && (
          <li className="px-4 py-3 sm:px-5">
            <p className="font-mono text-[9.5px] font-semibold tracking-[0.2em] uppercase text-faint">
              Sides
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
              {sideLines.map((l) => (
                <li
                  key={l.id}
                  className="flex items-baseline gap-2 font-grotesk text-[14px] font-medium text-foreground"
                >
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-red">
                    {l.qty}×
                  </span>
                  {l.name}
                </li>
              ))}
            </ul>
            <p className="mt-2.5 font-mono text-[10px] leading-[1.7] tracking-[0.1em] uppercase text-faint">
              {includedSides} included
              {extraSides > 0
                ? ` · ${extraSides} extra at ${money(rules.extraSidePrice)} = ${money(sidesSubtotal)}`
                : " · no extras"}
            </p>
          </li>
        )}
      </ul>

      <div aria-hidden className="perf h-[3px]" />

      <div className="flex items-center justify-between gap-4 border-t-2 border-foreground bg-blue px-4 py-3.5 sm:px-5">
        <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-background">
          Order total
        </span>
        <span className="font-display text-[26px] leading-none font-bold tabular-nums text-background sm:text-[30px]">
          {money(total)}
        </span>
      </div>

      {onEdit && (
        <div className="border-t-2 border-foreground px-4 py-3 text-center sm:px-5">
          <button
            type="button"
            onClick={onEdit}
            className="cursor-pointer font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-faint underline underline-offset-4 transition-colors hover:text-red"
          >
            Change the order
          </button>
        </div>
      )}
    </div>
  )
}

export default PSOrderRecap
