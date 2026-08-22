/**
 * ─────────────────────────────────────────────────────────────
 *  PLATE SALE — the order book.
 *
 *  Shapes and CSV formatting, shared by the API route that
 *  writes orders and the admin page that reads them back.
 * ─────────────────────────────────────────────────────────────
 */

export type StoredOrder = {
  id: string
  /** ISO-8601, UTC. Formatted for display only at render time. */
  receivedAt: string
  name: string
  phone: string
  email: string
  comments: string
  plates: { name: string; qty: number; unitPrice: number; lineTotal: number }[]
  sides: { name: string; qty: number }[]
  plateCount: number
  sideCount: number
  includedSides: number
  extraSides: number
  platesSubtotal: number
  sidesSubtotal: number
  total: number
}

const money = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`)

/** `2 × Smoked St. Louis Ribs; 1 × Whole Rack Ribs` */
export const itemsText = (
  rows: { name: string; qty: number }[],
) => rows.map((r) => `${r.qty} x ${r.name}`).join("; ")

/**
 * One row per order, items collapsed into a text column.
 *
 * A row per line-item would be more "correct" relationally and far worse to
 * actually use: the point of the export is to stand at the pit with a list
 * of who ordered what, and that wants one line per customer.
 */
const COLUMNS = [
  "Received",
  "Name",
  "Phone",
  "Email",
  "Plates",
  "Sides",
  "Plates subtotal",
  "Included sides",
  "Extra sides",
  "Extra sides charge",
  "Total",
  "Notes",
] as const

/** Excel reads a leading `=`, `+`, `-` or `@` as a formula. Neutralise it. */
function csvCell(value: string | number) {
  const s = String(value ?? "")
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s
  return `"${safe.replace(/"/g, '""')}"`
}

export function ordersToCsv(orders: StoredOrder[]) {
  const rows = orders.map((o) =>
    [
      o.receivedAt,
      o.name,
      o.phone,
      o.email,
      itemsText(o.plates),
      itemsText(o.sides),
      money(o.platesSubtotal),
      o.includedSides,
      o.extraSides,
      money(o.sidesSubtotal),
      money(o.total),
      o.comments,
    ]
      .map(csvCell)
      .join(","),
  )
  // BOM so Excel opens UTF-8 correctly instead of mangling the £/× glyphs.
  return "﻿" + [COLUMNS.map(csvCell).join(","), ...rows].join("\r\n")
}
