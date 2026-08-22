"use client"

import { useInView } from "motion/react"
import { useCallback, useMemo, useRef, useState } from "react"

import PSForm from "@/components/plate-sale/ps-form"
import PSMenu from "@/components/plate-sale/ps-menu"
import { PSChecker } from "@/components/plate-sale/ps-primitives"
import PSSummaryBar from "@/components/plate-sale/ps-summary-bar"
import { summarize, type Quantities } from "@/lib/plate-sale-order"

/**
 * Everything on the page that has state.
 *
 * The menu, the form and the pinned total all read one `Quantities`
 * object, so this is the only client boundary on the route — the
 * masthead, the countdown panel and the footer stay server-rendered
 * either side of it. Quantities live in plain state rather than an
 * external store because nothing outside this subtree ever reads them.
 */
export function PSOrder() {
  const [quantities, setQuantities] = useState<Quantities>({})
  const summary = useMemo(() => summarize(quantities), [quantities])

  const formRef = useRef<HTMLDivElement>(null)
  // -30% bottom margin: the bar should stand down as the form comes up,
  // not the instant its first pixel clears the fold.
  const formInView = useInView(formRef, { margin: "0px 0px -30% 0px" })

  /** Click the card: on if it was off, off if it was on. */
  const toggle = useCallback((id: string) => {
    setQuantities((prev) => {
      const next = { ...prev }
      if (next[id]) delete next[id]
      else next[id] = 1
      return next
    })
  }, [])

  const add = useCallback((id: string) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + 1, 99) }))
  }, [])

  const remove = useCallback((id: string) => {
    setQuantities((prev) => {
      const next = { ...prev }
      const n = (next[id] ?? 0) - 1
      if (n <= 0) delete next[id]
      else next[id] = n
      return next
    })
  }, [])

  // `html { scroll-behavior: smooth }` in globals.css already handles the
  // easing, and its reduced-motion block turns it off — so no duration
  // logic is needed here.
  const jump = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ block: "start" })
  }, [])

  return (
    <>
      <PSMenu
        qty={quantities}
        summary={summary}
        onToggle={toggle}
        onAdd={add}
        onRemove={remove}
      />

      <PSChecker />

      <div ref={formRef}>
        <PSForm
          summary={summary}
          quantities={quantities}
          onEdit={() => jump("menu")}
          onSent={() => setQuantities({})}
        />
      </div>

      <PSSummaryBar
        summary={summary}
        suppressed={formInView}
        onReview={() => jump("order")}
      />
    </>
  )
}

export default PSOrder
