import { NextResponse } from "next/server"

import { cutoff, event, rules } from "@/lib/plate-sale"
import { sanitize, summarize, type OrderSummary } from "@/lib/plate-sale-order"

/**
 * ─────────────────────────────────────────────────────────────
 *  PLATE SALE — order intake.
 *
 *  Relays a submitted order to Web3Forms, which mails it on.
 *
 *  WHY WEB3FORMS: no domain to verify and no DNS to add, which
 *  Resend and every other real ESP require before they will send
 *  to an address you do not own. The trade is that Web3Forms
 *  decides the destination, not this code — mail goes to the
 *  address the access key was created under, so THE KEY MUST BE
 *  CREATED WITH mrjperk@gmail.com. Changing the recipient means
 *  issuing a new key, not editing this file. See .env.example.
 *
 *  WHY SERVER-SIDE: a Web3Forms key is safe to expose, but posting
 *  from the browser would mean the email said whatever the browser
 *  said. Everything below is re-derived from lib/plate-sale here:
 *  item names, unit prices, the side allowance and the total. The
 *  browser only gets to pick ids and quantities.
 * ─────────────────────────────────────────────────────────────
 */

const ENDPOINT = "https://api.web3forms.com/submit"

/** Caps that keep a scripted POST from mailing a novel. */
const LIMITS = { name: 120, phone: 40, email: 200, comments: 1000 } as const

const money = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`)

type Body = {
  name?: unknown
  phone?: unknown
  email?: unknown
  comments?: unknown
  quantities?: unknown
  company?: unknown
}

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : ""

function plainText(
  s: OrderSummary,
  who: { name: string; phone: string; email: string; comments: string },
) {
  const pad = (label: string, value: string) => `  ${label.padEnd(9)}${value}`
  const lines: string[] = [
    "NEW PLATE SALE ORDER",
    event.dateLabel,
    "",
    "CUSTOMER",
    pad("Name", who.name),
    pad("Phone", who.phone),
    pad("Email", who.email),
    "",
  ]

  if (s.plateLines.length) {
    lines.push("PLATES")
    for (const l of s.plateLines) {
      lines.push(
        `  ${l.qty} x ${l.name} @ ${money(l.unitPrice!)} = ${money(l.lineTotal!)}`,
      )
    }
    lines.push("")
  }

  if (s.sideLines.length) {
    lines.push("SIDES")
    for (const l of s.sideLines) lines.push(`  ${l.qty} x ${l.name}`)
    lines.push(
      `  ${s.includedSides} included with ${s.plateCount} plate(s)` +
        (s.extraSides
          ? ` · ${s.extraSides} extra at ${money(rules.extraSidePrice)} = ${money(s.sidesSubtotal)}`
          : " · no extras"),
    )
    lines.push("")
  }

  lines.push(`TOTAL  ${money(s.total)}`, "")

  if (who.comments) lines.push("NOTES", `  ${who.comments}`, "")

  lines.push(
    "—",
    "Sent from the plate sale page. Pickup only, no delivery.",
    `Ordering closes ${cutoff.targetLabel}.`,
  )

  return lines.join("\n")
}

export async function POST(req: Request) {
  let body: Body
  try {
    body = (await req.json()) as Body
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 })
  }

  // Honeypot. A real visitor never sees this field, so anything in it
  // came from a script — answer 200 so the bot has nothing to learn.
  if (str(body.company, 200)) return NextResponse.json({ ok: true })

  const name = str(body.name, LIMITS.name)
  const phone = str(body.phone, LIMITS.phone)
  const email = str(body.email, LIMITS.email)
  const comments = str(body.comments, LIMITS.comments)

  if (!name) return NextResponse.json({ error: "A name is required." }, { status: 400 })
  if (phone.replace(/\D/g, "").length < 10)
    return NextResponse.json(
      { error: "A ten-digit phone number is required." },
      { status: 400 },
    )
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 })

  // Ids and quantities are all the browser gets a say in. Prices, names
  // and the allowance maths come from lib/plate-sale, right here.
  const quantities = sanitize(body.quantities)
  const summary = summarize(quantities)
  if (summary.itemCount === 0)
    return NextResponse.json({ error: "The order is empty." }, { status: 400 })

  const message = plainText(summary, { name, phone, email, comments })
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY

  if (!accessKey) {
    // Nothing is silently dropped while the key is still being set up —
    // the order lands in the function log where it can be read back.
    console.error(
      "[plate-sale] WEB3FORMS_ACCESS_KEY is not set. Order not emailed:\n" +
        message,
    )
    return NextResponse.json(
      {
        error:
          "Ordering by form is not switched on yet. Call or text us and we will take it down.",
      },
      { status: 503 },
    )
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      // Web3Forms has no published timeout of its own; without this the
      // serverless function would sit until the platform kills it.
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Plate Sale order · ${name} · ${money(summary.total)}`,
        from_name: "Southern BBQ Boys — Plate Sale",
        replyto: email,
        name,
        phone,
        email,
        total: money(summary.total),
        message,
      }),
    })

    const data = (await res.json().catch(() => ({}))) as {
      success?: boolean
      message?: string
    }

    if (!res.ok || !data.success) {
      console.error("[plate-sale] Web3Forms rejected the order:", data.message)
      return NextResponse.json(
        { error: "We could not send that just now. Try again in a moment." },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("[plate-sale] Web3Forms request failed:", err)
    return NextResponse.json(
      { error: "We could not reach the mail service. Try again in a moment." },
      { status: 502 },
    )
  }
}
