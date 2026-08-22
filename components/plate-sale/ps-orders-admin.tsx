"use client"

import { Download, Loader2, RefreshCw } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"

import {
  PSSection,
  PSSectionHead,
  btnGhost,
  btnRed,
  money,
} from "@/components/plate-sale/ps-primitives"
import { itemsText, ordersToCsv, type StoredOrder } from "@/lib/orders"
import { basePath } from "@/lib/site-config"
import { cn } from "@/lib/utils"

/** Survives a refresh so the pit is not retyping a password all morning. */
const KEY_STORE = "sbb:orders-key"

function readStoredKey() {
  try {
    return sessionStorage.getItem(KEY_STORE) ?? ""
  } catch {
    return "" // private mode / storage disabled
  }
}

/** `2026-08-22T16:41:15Z` → `Sat 22 Aug, 12:41 PM` in the viewer's zone. */
function when(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  })
}

function download(filename: string, body: string, mime: string) {
  const url = URL.createObjectURL(new Blob([body], { type: mime }))
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export function PSOrdersAdmin() {
  const [key, setKey] = useState("")
  const [orders, setOrders] = useState<StoredOrder[] | null>(null)
  const [state, setState] = useState<"idle" | "loading" | "error">("idle")
  const [error, setError] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const load = useCallback(async (pw: string) => {
    if (!pw) return
    setState("loading")
    setError("")
    try {
      const res = await fetch(`${basePath}/api/orders`, {
        headers: { "x-orders-key": pw },
        cache: "no-store",
      })
      const data = (await res.json().catch(() => ({}))) as {
        orders?: StoredOrder[]
        error?: string
      }
      if (!res.ok) throw new Error(data.error || "Could not load orders.")
      setOrders(data.orders ?? [])
      setState("idle")
      try {
        sessionStorage.setItem(KEY_STORE, pw)
      } catch {
        // not fatal — they just retype it next visit
      }
    } catch (err) {
      setState("error")
      setError(err instanceof Error ? err.message : "Could not load orders.")
      setOrders(null)
    }
  }, [])

  // A key kept from earlier in the session logs straight back in.
  useEffect(() => {
    const saved = readStoredKey()
    if (!saved) return
    // Deferred, not set straight in the effect body: sessionStorage does not
    // exist during the server render, so seeding this synchronously would
    // both trip react-hooks/set-state-in-effect and re-render before paint.
    queueMicrotask(() => {
      setKey(saved)
      void load(saved)
    })
  }, [load])

  const grand = (orders ?? []).reduce((n, o) => n + o.total, 0)
  const plates = (orders ?? []).reduce((n, o) => n + o.plateCount, 0)

  /* ── locked ───────────────────────────────────────────────── */

  if (!orders) {
    return (
      <PSSection className="py-20">
        <div className="mx-auto max-w-[420px]">
          <PSSectionHead script="Kitchen side" title="Order book" />
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void load(key)
            }}
            className="mt-9 border-2 border-foreground bg-elevated p-5 sm:p-6"
          >
            <label
              htmlFor="orders-key"
              className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-foreground"
            >
              Password
            </label>
            <input
              ref={inputRef}
              id="orders-key"
              type="password"
              autoComplete="current-password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="w-full border-2 border-foreground bg-background px-4 py-3.5 font-grotesk text-[15.5px] font-medium text-foreground transition-colors focus:border-blue"
            />
            {state === "error" && (
              <p
                role="alert"
                className="mt-3 font-mono text-[10.5px] leading-[1.6] tracking-[0.06em] uppercase text-red"
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={state === "loading"}
              className={cn(btnRed, "mt-5 w-full")}
            >
              {state === "loading" ? (
                <>
                  <Loader2 aria-hidden className="size-4 animate-spin" />
                  Opening
                </>
              ) : (
                "Open the book"
              )}
            </button>
          </form>
        </div>
      </PSSection>
    )
  }

  /* ── open ─────────────────────────────────────────────────── */

  return (
    <PSSection className="py-16">
      <PSSectionHead script="Kitchen side" title="Order book" />

      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-2 border-foreground bg-elevated px-4 py-4 sm:px-6">
        <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-faint">
          {orders.length} order{orders.length === 1 ? "" : "s"} · {plates} plate
          {plates === 1 ? "" : "s"} ·{" "}
          <span className="text-blue">{money(grand)}</span> taken
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => void load(key)}
            className={cn(btnGhost, "px-4 py-2.5 text-[10px]")}
          >
            <RefreshCw aria-hidden className="size-3.5" />
            Refresh
          </button>
          <button
            type="button"
            onClick={() =>
              download(
                `plate-sale-orders-${new Date().toISOString().slice(0, 10)}.csv`,
                ordersToCsv(orders),
                "text/csv;charset=utf-8",
              )
            }
            className={cn(btnRed, "px-4 py-2.5 text-[10px]")}
          >
            <Download aria-hidden className="size-3.5" />
            CSV / Excel
          </button>
          <button
            type="button"
            onClick={() =>
              download(
                `plate-sale-orders-${new Date().toISOString().slice(0, 10)}.json`,
                JSON.stringify(orders, null, 2),
                "application/json",
              )
            }
            className={cn(btnGhost, "px-4 py-2.5 text-[10px]")}
          >
            <Download aria-hidden className="size-3.5" />
            JSON
          </button>
        </div>
      </div>

      {orders.length === 0 ? (
        <p className="mt-5 border-2 border-dashed border-rule px-5 py-10 text-center font-mono text-[11px] tracking-[0.14em] uppercase text-faint">
          No orders yet
        </p>
      ) : (
        /* The table is wide by nature; let it scroll inside its own frame
           rather than pushing the page sideways. */
        <div className="mt-5 overflow-x-auto border-2 border-foreground">
          <table className="w-full min-w-[900px] border-collapse bg-elevated text-left">
            <thead>
              <tr className="bg-blue text-background">
                {[
                  "Received",
                  "Name",
                  "Contact",
                  "Plates",
                  "Sides",
                  "Total",
                  "Notes",
                ].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-3 py-3 font-mono text-[9.5px] font-semibold tracking-[0.18em] whitespace-nowrap uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr
                  key={o.id}
                  className="border-t border-rule align-top text-[13.5px] text-foreground"
                >
                  <td className="px-3 py-3 font-mono text-[10.5px] whitespace-nowrap text-faint">
                    {when(o.receivedAt)}
                  </td>
                  <td className="px-3 py-3 font-display text-[15px] font-semibold uppercase">
                    {o.name}
                  </td>
                  <td className="px-3 py-3 font-mono text-[10.5px] leading-[1.7]">
                    <a href={`sms:${o.phone.replace(/\D/g, "")}`} className="text-blue hover:text-red">
                      {o.phone}
                    </a>
                    <br />
                    <a href={`mailto:${o.email}`} className="text-faint hover:text-red">
                      {o.email}
                    </a>
                  </td>
                  <td className="px-3 py-3">{itemsText(o.plates) || "—"}</td>
                  <td className="px-3 py-3">
                    {itemsText(o.sides) || "—"}
                    {o.extraSides > 0 && (
                      <span className="mt-1 block font-mono text-[9.5px] tracking-[0.12em] uppercase text-red">
                        {o.extraSides} extra · {money(o.sidesSubtotal)}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 font-display text-[17px] font-bold tabular-nums whitespace-nowrap text-blue">
                    {money(o.total)}
                  </td>
                  <td className="max-w-[220px] px-3 py-3 text-[13px] text-muted-foreground">
                    {o.comments || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PSSection>
  )
}

export default PSOrdersAdmin
