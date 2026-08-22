/**
 * ─────────────────────────────────────────────────────────────
 *  PLATE SALE — the arithmetic.
 *
 *  Pure, so it runs in exactly two places off one definition:
 *  the page (live totals as you build the order) and the API
 *  route (which re-derives the total from `lib/plate-sale`
 *  rather than believing the number the browser posted).
 * ─────────────────────────────────────────────────────────────
 */

import { plates, rules, sides } from "@/lib/plate-sale"

/** `{ [itemId]: quantity }`. Absent id === 0. */
export type Quantities = Record<string, number>

export type OrderLine = {
  id: string
  name: string
  qty: number
  /** Undefined for sides — a side has no standalone price, only an allowance. */
  unitPrice?: number
  lineTotal?: number
}

export type OrderSummary = {
  plateLines: OrderLine[]
  sideLines: OrderLine[]
  /** Total number of plates, not of distinct plate types. */
  plateCount: number
  plateSubtotal: number
  sideCount: number
  /** Sides the plates already pay for. */
  includedSides: number
  /** Included sides not yet chosen — the page nudges on this. */
  sidesRemaining: number
  extraSides: number
  sidesSubtotal: number
  total: number
  itemCount: number
}

const clampQty = (n: unknown) => {
  const v = Math.floor(Number(n))
  if (!Number.isFinite(v) || v <= 0) return 0
  // A plate sale is a driveway with a folding table. 99 of anything is a
  // typo or a bot, and the cap keeps the total out of absurd territory.
  return Math.min(v, 99)
}

export function summarize(qty: Quantities): OrderSummary {
  const plateLines: OrderLine[] = []
  let plateCount = 0
  let plateSubtotal = 0

  for (const p of plates) {
    const n = clampQty(qty[p.id])
    if (!n) continue
    plateCount += n
    plateSubtotal += p.price * n
    plateLines.push({
      id: p.id,
      name: p.name,
      qty: n,
      unitPrice: p.price,
      lineTotal: p.price * n,
    })
  }

  const sideLines: OrderLine[] = []
  let sideCount = 0

  for (const s of sides) {
    const n = clampQty(qty[s.id])
    if (!n) continue
    sideCount += n
    sideLines.push({ id: s.id, name: s.name, qty: n })
  }

  const includedSides = plateCount * rules.includedSidesPerPlate
  const extraSides = Math.max(0, sideCount - includedSides)
  const sidesRemaining = Math.max(0, includedSides - sideCount)
  const sidesSubtotal = extraSides * rules.extraSidePrice

  return {
    plateLines,
    sideLines,
    plateCount,
    plateSubtotal,
    sideCount,
    includedSides,
    sidesRemaining,
    extraSides,
    sidesSubtotal,
    total: plateSubtotal + sidesSubtotal,
    itemCount: plateCount + sideCount,
  }
}

/** Strips anything that is not a known item id with a positive quantity. */
export function sanitize(input: unknown): Quantities {
  if (!input || typeof input !== "object") return {}
  const known = new Set([...plates.map((p) => p.id), ...sides.map((s) => s.id)])
  const out: Quantities = {}
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
    if (!known.has(k)) continue
    const n = clampQty(v)
    if (n) out[k] = n
  }
  return out
}
