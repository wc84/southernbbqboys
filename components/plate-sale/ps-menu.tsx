"use client"

import PSItemCard from "@/components/plate-sale/ps-item-card"
import {
  PSChecker,
  PSSection,
  PSSectionHead,
  money,
} from "@/components/plate-sale/ps-primitives"
import Reveal from "@/components/shared/reveal"
import { plates, rules, sides } from "@/lib/plate-sale"
import type { OrderSummary, Quantities } from "@/lib/plate-sale-order"
import { cn } from "@/lib/utils"

/**
 * The side allowance, stated in words as it changes.
 *
 * This is the one rule on the flyer that a grid of cards cannot show by
 * itself — "2 sides and cornbread" is a relationship between two
 * sections, not a property of any one item. Putting it in a live region
 * above the sides means the arithmetic explains itself as the visitor
 * builds, instead of being litigated in fine print underneath.
 */
function allowanceNote(s: OrderSummary) {
  const { plateCount, includedSides, sidesRemaining, extraSides, sidesSubtotal } = s

  if (plateCount === 0)
    return {
      tone: "idle" as const,
      text: `On their own, sides are ${money(rules.extraSidePrice)} each. Add a plate above and two come with it.`,
    }
  if (sidesRemaining > 0)
    return {
      tone: "todo" as const,
      text: `${includedSides} sides included with your ${plateCount} plate${plateCount > 1 ? "s" : ""} — ${sidesRemaining} still to pick.`,
    }
  if (extraSides > 0)
    return {
      tone: "extra" as const,
      text: `${includedSides} included · ${extraSides} extra at ${money(rules.extraSidePrice)} = ${money(sidesSubtotal)}.`,
    }
  return {
    tone: "done" as const,
    text: `All ${includedSides} included sides picked. Cornbread comes with every plate.`,
  }
}

const NOTE_TONE = {
  idle: "border-rule bg-elevated text-faint",
  todo: "border-blue bg-blue-pale text-blue",
  extra: "border-red bg-elevated text-red",
  done: "border-blue bg-blue-pale text-blue",
} as const

export function PSMenu({
  qty,
  summary,
  onToggle,
  onAdd,
  onRemove,
}: {
  qty: Quantities
  summary: OrderSummary
  onToggle: (id: string) => void
  onAdd: (id: string) => void
  onRemove: (id: string) => void
}) {
  const note = allowanceNote(summary)

  return (
    <>
      <PSSection id="menu" className="scroll-mt-[110px] pt-16 pb-14 sm:pt-20 sm:pb-16">
        <Reveal>
          <PSSectionHead
            script="Off the pit"
            title="Meats"
            note="Every plate arrives with two sides and cornbread. Select a plate to add it, and select it again to take it off."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="mt-11 grid gap-4 sm:gap-5 md:grid-cols-2">
            {plates.map((p) => (
              <PSItemCard
                key={p.id}
                name={p.name}
                desc={p.desc}
                price={p.price}
                tag={p.tag}
                qty={qty[p.id] ?? 0}
                onToggle={() => onToggle(p.id)}
                onAdd={() => onAdd(p.id)}
                onRemove={() => onRemove(p.id)}
              />
            ))}
          </ul>
        </Reveal>
      </PSSection>

      <PSChecker />

      <PSSection className="pt-14 pb-16 sm:pt-16 sm:pb-20">
        <Reveal>
          <PSSectionHead
            script="On the side"
            title="Sides"
            note="Two come with every plate. Anything past your allowance is five dollars."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <p
            aria-live="polite"
            className={cn(
              "mx-auto mt-9 flex max-w-[620px] items-center justify-center gap-3 border-2 px-4 py-3.5 text-center font-mono text-[10.5px] leading-[1.6] font-medium tracking-[0.09em] uppercase transition-colors duration-200 sm:text-[11px]",
              NOTE_TONE[note.tone],
            )}
          >
            <span
              aria-hidden
              className={cn(
                "size-[7px] shrink-0",
                note.tone === "extra" ? "bg-red" : "bg-blue",
              )}
            />
            {note.text}
          </p>

          <ul className="mt-7 grid gap-4 sm:gap-5 md:grid-cols-2">
            {sides.map((s) => (
              <PSItemCard
                key={s.id}
                name={s.name}
                desc={s.desc}
                qty={qty[s.id] ?? 0}
                onToggle={() => onToggle(s.id)}
                onAdd={() => onAdd(s.id)}
                onRemove={() => onRemove(s.id)}
              />
            ))}
          </ul>
        </Reveal>
      </PSSection>
    </>
  )
}

export default PSMenu
