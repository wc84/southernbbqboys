import { getStore } from "@netlify/blobs"
import { NextResponse } from "next/server"

import type { StoredOrder } from "@/lib/orders"
import { sanitize, summarize } from "@/lib/plate-sale-order"

/**
 * ─────────────────────────────────────────────────────────────
 *  THE ORDER BOOK
 *
 *  POST  — record an order. Called by the form alongside the
 *          Web3Forms email, never instead of it: if this fails
 *          the customer still gets through, they just do not
 *          land in the book.
 *  GET   — read the book back, for the admin page. Guarded by
 *          ORDERS_PASSWORD sent in `x-orders-key`.
 *
 *  Netlify Blobs rather than a database: no account, no schema,
 *  no connection string, and it is already part of the deploy.
 *  One blob per order, so two people ordering at the same moment
 *  cannot clobber each other the way a single JSON array would.
 * ─────────────────────────────────────────────────────────────
 */

const STORE = "plate-sale-orders"

/** Never let the store being unavailable take the order down with it. */
function openStore() {
  try {
    return getStore({ name: STORE, consistency: "strong" })
  } catch {
    return null
  }
}

const LIMITS = { name: 120, phone: 40, email: 200, comments: 1000 } as const
const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : ""

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 })
  }

  // Honeypot: a real visitor can never fill this, so record nothing and
  // answer 200 so the script learns nothing either.
  if (str(body.company, 200)) return NextResponse.json({ ok: true })

  const name = str(body.name, LIMITS.name)
  const phone = str(body.phone, LIMITS.phone)
  const email = str(body.email, LIMITS.email)
  const comments = str(body.comments, LIMITS.comments)

  // Ids and quantities are all the browser gets a say in. Names, prices and
  // the side allowance are re-derived from lib/plate-sale here, so a
  // tampered payload cannot write a fake total into the book.
  const quantities = sanitize(body.quantities)
  const s = summarize(quantities)

  if (!name || s.itemCount === 0)
    return NextResponse.json({ error: "Incomplete order." }, { status: 400 })

  const now = new Date()
  const order: StoredOrder = {
    // Time-ordered id: blob listings come back lexicographically, so this
    // sorts oldest-first for free without reading every record.
    id: `${now.toISOString()}-${Math.random().toString(36).slice(2, 8)}`,
    receivedAt: now.toISOString(),
    name,
    phone,
    email,
    comments,
    plates: s.plateLines.map((l) => ({
      name: l.name,
      qty: l.qty,
      unitPrice: l.unitPrice!,
      lineTotal: l.lineTotal!,
    })),
    sides: s.sideLines.map((l) => ({ name: l.name, qty: l.qty })),
    plateCount: s.plateCount,
    sideCount: s.sideCount,
    includedSides: s.includedSides,
    extraSides: s.extraSides,
    platesSubtotal: s.plateSubtotal,
    sidesSubtotal: s.sidesSubtotal,
    total: s.total,
  }

  const store = openStore()
  if (!store) {
    console.error("[orders] blob store unavailable, order not recorded:", order)
    return NextResponse.json({ ok: false, stored: false }, { status: 200 })
  }

  try {
    await store.setJSON(order.id, order)
    return NextResponse.json({ ok: true, stored: true, id: order.id })
  } catch (err) {
    console.error("[orders] write failed:", err, order)
    return NextResponse.json({ ok: false, stored: false }, { status: 200 })
  }
}

export async function GET(req: Request) {
  const expected = process.env.ORDERS_PASSWORD
  if (!expected)
    return NextResponse.json(
      { error: "ORDERS_PASSWORD is not set on this site." },
      { status: 503 },
    )

  const given = req.headers.get("x-orders-key") ?? ""
  // Constant-time-ish: compare full length either way so a wrong password
  // cannot be narrowed down by timing the response.
  const ok =
    given.length === expected.length &&
    given
      .split("")
      .reduce((acc, ch, i) => acc | (ch.charCodeAt(0) ^ expected.charCodeAt(i)), 0) === 0
  if (!ok)
    return NextResponse.json({ error: "Wrong password." }, { status: 401 })

  const store = openStore()
  if (!store)
    return NextResponse.json(
      { error: "Order store unavailable." },
      { status: 503 },
    )

  try {
    const { blobs } = await store.list()
    const orders = (
      await Promise.all(
        blobs.map((b) => store.get(b.key, { type: "json" }) as Promise<StoredOrder>),
      )
    ).filter(Boolean)
    // Newest first — the pit wants today's orders, not the first ever.
    orders.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt))
    return NextResponse.json({ orders })
  } catch (err) {
    console.error("[orders] read failed:", err)
    return NextResponse.json({ error: "Could not read orders." }, { status: 500 })
  }
}
