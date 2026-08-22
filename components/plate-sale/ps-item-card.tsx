"use client"

import { Minus, Plus } from "lucide-react"

import { money } from "@/components/plate-sale/ps-primitives"
import { cn } from "@/lib/utils"

/* ── the selection language ───────────────────────────────────
   Three states, and the visitor has to be able to tell hover
   from chosen at a glance, so they use different colours:

     rest      ink edge, paper card, grey cast shadow
     hover     ink edge kept, card lifts, red shadow, red ADD
     chosen    blue edge, pale blue ground, red cast shadow

   The page splits the palette by job: RED IS INTERACTION —
   every hover fill, every cast shadow a control throws, the
   prices — and BLUE IS STATE, so the only thing wearing blue is
   a card you have actually picked. That is why hover turning
   blue read wrong: it dressed a maybe as a yes.

   The edge stays INK on hover. Turning it red too merged it
   into the red ADD block and the red shadow, and the card lost
   its outline at the exact moment it should feel most solid.

   No tick and no box: the card itself is the control, and
   `aria-pressed` carries the same fact to a screen reader that
   the colour carries visually.

   Classes are picked in JS rather than layered with `!` or with
   data-variants: hover and chosen both set border, shadow and
   transform, and a ternary is the only way to be certain which
   one wins without depending on Tailwind's rule ordering.      */

const SHELL_REST =
  "border-foreground bg-elevated shadow-[4px_4px_0_var(--rule)] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[7px_7px_0_var(--red)]"

const SHELL_CHOSEN =
  "border-blue bg-blue-pale -translate-x-[3px] -translate-y-[3px] shadow-[7px_7px_0_var(--red)] hover:-translate-x-[4px] hover:-translate-y-[4px] hover:shadow-[9px_9px_0_var(--red)]"

export type PSItemCardProps = {
  name: string
  desc: string
  /** Plates carry one; sides are priced by allowance, not per unit. */
  price?: number
  tag?: string
  qty: number
  onToggle: () => void
  onAdd: () => void
  onRemove: () => void
}

export function PSItemCard({
  name,
  desc,
  price,
  tag,
  qty,
  onToggle,
  onAdd,
  onRemove,
}: PSItemCardProps) {
  const chosen = qty > 0
  const hasPrice = price !== undefined

  return (
    <li
      className={cn(
        "group relative flex items-stretch border-2 duration-200 ease-out",
        "transition-[transform,box-shadow,border-color,background-color]",
        "motion-reduce:transform-none motion-reduce:transition-none",
        chosen ? SHELL_CHOSEN : SHELL_REST,
      )}
    >
      {/* The card body is the toggle. The stepper lives beside it as a
          SIBLING, never nested — a button inside a button is invalid, and
          keyboard users end up unable to reach the inner one. */}
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={chosen}
        className="flex flex-1 cursor-pointer flex-col justify-center gap-1.5 px-4 py-6 text-left sm:px-6 sm:py-7"
      >
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span
            className={cn(
              "font-display text-[19px] leading-[1.12] font-semibold tracking-[0.005em] uppercase transition-colors duration-200 sm:text-[22px]",
              chosen ? "text-blue" : "text-foreground group-hover:text-red",
            )}
          >
            {name}
          </span>
          {tag && (
            <span className="shrink-0 border border-red px-1.5 py-[3px] font-mono text-[9px] font-semibold tracking-[0.14em] uppercase text-red">
              {tag}
            </span>
          )}
        </span>
        <span className="max-w-[38ch] text-[13.5px] leading-[1.55] font-medium text-muted-foreground sm:text-[14px]">
          {desc}
        </span>
      </button>

      <div
        className={cn(
          "flex w-[92px] shrink-0 flex-col border-l-2 transition-colors duration-200 sm:w-[118px]",
          chosen ? "border-blue" : "border-foreground",
        )}
      >
        {chosen ? (
          <>
            <div className="grid flex-1 place-content-center gap-1 px-2 py-3 text-center">
              <span
                aria-hidden
                className="font-display text-[30px] leading-none font-bold tabular-nums text-blue sm:text-[34px]"
              >
                {qty}
              </span>
              <span className="font-mono text-[9px] font-medium tracking-[0.14em] uppercase text-faint">
                {hasPrice ? money(price * qty) : "chosen"}
              </span>
            </div>

            <div className="grid grid-cols-2 border-t-2 border-blue">
              <button
                type="button"
                onClick={onRemove}
                aria-label={`Remove one ${name}`}
                className="grid h-11 cursor-pointer place-items-center border-r-2 border-blue text-blue transition-colors hover:bg-red hover:text-white"
              >
                <Minus aria-hidden strokeWidth={2.75} className="size-4" />
              </button>
              <button
                type="button"
                onClick={onAdd}
                aria-label={`Add another ${name}`}
                className="grid h-11 cursor-pointer place-items-center text-blue transition-colors hover:bg-red hover:text-white"
              >
                <Plus aria-hidden strokeWidth={2.75} className="size-4" />
              </button>
            </div>
          </>
        ) : hasPrice ? (
          <>
            <div className="grid flex-1 place-content-center gap-1 px-2 py-3 text-center">
              <span className="font-display text-[25px] leading-none font-bold tabular-nums text-red sm:text-[28px]">
                {money(price)}
              </span>
              <span className="font-mono text-[9px] font-medium tracking-[0.14em] uppercase text-faint">
                Per plate
              </span>
            </div>
            <span
              aria-hidden
              className="grid h-11 place-items-center border-t-2 border-foreground font-mono text-[9px] font-semibold tracking-[0.2em] uppercase text-faint transition-colors duration-200 group-hover:bg-red group-hover:text-white"
            >
              Add
            </span>
          </>
        ) : (
          /* A side has no price to show, so the rail is one cell rather
             than a near-empty box sitting on top of an ADD bar — two
             affordances stacked to say the same thing. */
          <span
            aria-hidden
            className="grid flex-1 place-content-center gap-2 px-2 py-3 text-center text-blue transition-colors duration-200 group-hover:bg-red group-hover:text-white"
          >
            <Plus
              aria-hidden
              strokeWidth={2.5}
              className="size-6 justify-self-center"
            />
            <span className="font-mono text-[9px] font-semibold tracking-[0.2em] uppercase">
              Add
            </span>
          </span>
        )}
      </div>
    </li>
  )
}

export default PSItemCard
