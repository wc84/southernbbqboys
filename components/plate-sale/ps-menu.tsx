"use client"

import PSItemCard from "@/components/plate-sale/ps-item-card"
import {
  PSChecker,
  PSSection,
  PSSectionHead,
} from "@/components/plate-sale/ps-primitives"
import Reveal from "@/components/shared/reveal"
import { plates, sides } from "@/lib/plate-sale"
import type { Quantities } from "@/lib/plate-sale-order"

/**
 * One of the flyer's two standing rules, set as a strip under its heading.
 *
 * Both are printed statements, not live status: the running arithmetic
 * (how many sides are included, how many are extra) is stated once in the
 * order recap, where the visitor is checking the total anyway. Repeating
 * it here as a changing sentence made the menu read like a form.
 */
function PSRule({ children }: { children: React.ReactNode }) {
  return (
    <p className="mx-auto mt-9 flex max-w-[620px] items-center justify-center gap-3 border-2 border-rule bg-elevated px-4 py-3.5 text-center font-mono text-[10.5px] leading-[1.6] font-medium tracking-[0.09em] uppercase text-faint sm:text-[11px]">
      <span aria-hidden className="size-[7px] shrink-0 bg-red" />
      {children}
    </p>
  )
}

export function PSMenu({
  qty,
  onToggle,
  onAdd,
  onRemove,
}: {
  qty: Quantities
  onToggle: (id: string) => void
  onAdd: (id: string) => void
  onRemove: (id: string) => void
}) {
  return (
    <>
      <PSSection
        id="menu"
        className="scroll-mt-[110px] pt-16 pb-14 sm:pt-20 sm:pb-16"
      >
        <Reveal>
          <PSSectionHead script="Off the pit" title="Meats" />
        </Reveal>

        <Reveal delay={0.06}>
          <PSRule>All orders come with 2 sides and cornbread</PSRule>

          <ul className="mt-7 grid gap-4 sm:gap-5 md:grid-cols-2">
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
          <PSSectionHead script="On the side" title="Sides" />
        </Reveal>

        <Reveal delay={0.06}>
          <PSRule>Extra Sides $5 Each</PSRule>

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
