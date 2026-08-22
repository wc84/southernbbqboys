"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Check, ChevronDown, Loader2 } from "lucide-react"
import { useCallback, useId, useRef, useState } from "react"

import PSOrderRecap from "@/components/plate-sale/ps-order-recap"
import {
  PSSection,
  PSSectionHead,
  btnRed,
  money,
} from "@/components/plate-sale/ps-primitives"
import { fulfilment } from "@/lib/plate-sale"
import { formatOrderText } from "@/lib/plate-sale-order"
import type { OrderSummary, Quantities } from "@/lib/plate-sale-order"
import { basePath } from "@/lib/site-config"
import { cn } from "@/lib/utils"

/* ── field values ─────────────────────────────────────────────── */

type Values = { name: string; phone: string; email: string; comments: string }
type Errors = Partial<Record<keyof Values | "order", string>>

const EMPTY: Values = { name: "", phone: "", email: "", comments: "" }

/**
 * Web3Forms access key.
 *
 * Public on purpose. Their free plan REFUSES server-side submissions
 * ("use our API in client side ... Pro plan is required"), so a route
 * handler relaying this cannot work — the key has to reach the browser.
 * That is the documented design: the key only says where mail goes, and
 * Web3Forms does its own spam filtering on top of the honeypot below.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

/** `9545550142` becomes `(954) 555-0142`. Left alone if it is not ten digits. */
function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "")
  const n = d.length === 11 && d.startsWith("1") ? d.slice(1) : d
  if (n.length !== 10) return raw
  return `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}`
}

function validate(v: Values): Errors {
  const e: Errors = {}
  if (!v.name.trim()) e.name = "We need a name to put on the ticket."
  const digits = v.phone.replace(/\D/g, "")
  if (!digits) e.phone = "Pickup details go out by text, so we need a number."
  else if (digits.length < 10) e.phone = "That looks short — ten digits, please."
  if (!v.email.trim()) e.email = "An email address is required."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Check that address — something is off."
  return e
}

/* ── accordion shell ──────────────────────────────────────────── */

function Step({
  n,
  title,
  status,
  statusTone = "faint",
  open,
  onToggle,
  children,
}: {
  n: number
  title: string
  status: string
  statusTone?: "faint" | "blue" | "red"
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  const panelId = useId()
  const headingId = useId()
  const reduce = useReducedMotion()

  return (
    <div
      className={cn(
        "border-2 bg-elevated transition-colors duration-200",
        open ? "border-blue" : "border-foreground",
      )}
    >
      <h3 id={headingId}>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full cursor-pointer items-center gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
        >
          <span
            className={cn(
              "grid size-8 shrink-0 place-items-center border-2 font-mono text-[12px] font-bold tabular-nums transition-colors duration-200",
              open
                ? "border-blue bg-blue text-background"
                : "border-foreground bg-transparent text-foreground",
            )}
          >
            {n}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block font-display text-[19px] leading-tight font-semibold uppercase text-foreground sm:text-[22px]">
              {title}
            </span>
            <span
              className={cn(
                "mt-0.5 block truncate font-mono text-[10px] font-medium tracking-[0.13em] uppercase",
                statusTone === "blue" && "text-blue",
                statusTone === "red" && "text-red",
                statusTone === "faint" && "text-faint",
              )}
            >
              {status}
            </span>
          </span>

          <ChevronDown
            aria-hidden
            strokeWidth={2.5}
            className={cn(
              "size-5 shrink-0 text-blue transition-transform duration-300 motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            id={panelId}
            role="region"
            aria-labelledby={headingId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduce ? 0 : 0.34,
              ease: [0.16, 1, 0.3, 1],
              opacity: { duration: reduce ? 0 : 0.2 },
            }}
            className="overflow-hidden"
          >
            <div className="border-t-2 border-rule px-4 py-5 sm:px-6 sm:py-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── one labelled field ───────────────────────────────────────── */

function Field({
  label,
  hint,
  error,
  children,
  htmlFor,
}: {
  label: string
  hint?: string
  error?: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-baseline justify-between gap-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-foreground"
      >
        {label}
        {hint && <span className="font-medium text-faint">{hint}</span>}
      </label>
      {children}
      {error && (
        <p
          role="alert"
          className="mt-2 flex items-start gap-2 font-mono text-[10.5px] leading-[1.6] tracking-[0.06em] uppercase text-red"
        >
          <span aria-hidden className="mt-[3px] size-[6px] shrink-0 bg-red" />
          {error}
        </p>
      )}
    </div>
  )
}

// The focus ring is deliberately left alone here. Tailwind utilities sit in
// @layer utilities and would beat the `:focus-visible` ring globals.css sets
// in @layer base, and an ink-to-blue border shift is far too small a change
// to stand in for it. The ring stays; the border is only a second cue.
const inputBase =
  "w-full border-2 bg-background px-4 py-3.5 font-grotesk text-[15.5px] font-medium text-foreground transition-colors duration-150 placeholder:font-normal placeholder:text-faint focus:border-blue"

/* ── the form ─────────────────────────────────────────────────── */

export function PSForm({
  summary,
  quantities,
  onEdit,
  onSent,
}: {
  summary: OrderSummary
  quantities: Quantities
  /** Sends the visitor back up to the menu. */
  onEdit: () => void
  /** Clears the built order, once it has actually been delivered. */
  onSent: () => void
}) {
  const [open, setOpen] = useState<number | null>(2)
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  )
  const [failure, setFailure] = useState<string | null>(null)
  /** Frozen at send time — `summary` empties the moment the order clears. */
  const [receipt, setReceipt] = useState<{
    summary: OrderSummary
    phone: string
  } | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const honeypot = useRef<HTMLInputElement>(null)

  const set = useCallback(
    (k: keyof Values) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const v = e.target.value
        setValues((prev) => ({ ...prev, [k]: v }))
        setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev))
      },
    [],
  )

  const toggle = (n: number) => setOpen((cur) => (cur === n ? null : n))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === "sending") return

    if (summary.itemCount === 0) {
      setErrors({ order: "Pick at least one plate or side before sending this." })
      setOpen(1)
      return
    }

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setOpen(2)
      // Wait for the panel to mount before reaching for the field inside it.
      requestAnimationFrame(() => {
        const first = found.name ? nameRef : found.phone ? phoneRef : emailRef
        first.current?.focus()
      })
      return
    }

    // Bot bait. A real visitor can never fill this in, so anything in it
    // came from a script — accept silently rather than tell it why.
    if (honeypot.current?.value) {
      setReceipt({ summary, phone: formatPhone(values.phone) })
      setStatus("sent")
      return
    }

    setStatus("sending")
    setFailure(null)

    if (!ACCESS_KEY) {
      setStatus("failed")
      setFailure(
        "Ordering by form is not switched on yet. Text us and we will take it down.",
      )
      return
    }

    try {
      const phone = formatPhone(values.phone)
      // Posted straight from the browser, NOT through a route handler.
      // Web3Forms rejects server-side calls on the free plan ("use our API
      // in client side… Pro plan is required"), which is what a server
      // relay ran into. The access key is public by design; their own
      // spam handling plus the honeypot above is the protection.
      // FormData, NOT JSON. `Content-Type: application/json` is not a
      // CORS-safelisted value, so it turns this into a preflighted request
      // and Web3Forms does not answer the OPTIONS — the browser blocks it
      // before it ever leaves ("No 'Access-Control-Allow-Origin' header").
      // multipart/form-data is safelisted, so the POST goes straight out.
      // Do not set Content-Type by hand; the browser adds the boundary.
      const form = new FormData()
      form.append("access_key", ACCESS_KEY)
      form.append(
        "subject",
        `Plate Sale order · ${values.name} · ${money(summary.total)}`,
      )
      form.append("from_name", "Southern BBQ Boys — Plate Sale")
      form.append("replyto", values.email)
      form.append("name", values.name)
      form.append("phone", phone)
      form.append("email", values.email)
      form.append("total", money(summary.total))
      form.append("message", formatOrderText(summary, { ...values, phone }))

      // Record it in the order book too. Deliberately NOT awaited into the
      // same failure path: the email is what actually gets the order
      // cooked, so a storage hiccup must never show the customer an error
      // or stop them ordering. Anything that fails here is logged by the
      // route and the email still lands.
      void fetch(`${basePath}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, phone, quantities }),
      }).catch(() => {})

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: form,
      })
      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean
        message?: string
      }
      if (!res.ok || !data.success)
        throw new Error(
          "We could not send that just now. Try again, or text us instead.",
        )

      setReceipt({ summary, phone: formatPhone(values.phone) })
      setStatus("sent")
      setValues(EMPTY)
      onSent()
    } catch (err) {
      setStatus("failed")
      setFailure(
        err instanceof Error
          ? err.message
          : "That did not go through. Try again in a moment.",
      )
    }
  }

  /* ── delivered ────────────────────────────────────────────── */

  if (status === "sent" && receipt) {
    return (
      <PSSection
        id="order"
        className="scroll-mt-[110px] pt-14 pb-20 sm:pt-16 sm:pb-24"
      >
        <div className="mx-auto max-w-[680px]">
          <div className="border-2 border-blue bg-elevated shadow-[7px_7px_0_var(--red)]">
            <div className="flex items-center gap-3 border-b-2 border-blue bg-blue px-5 py-4">
              <Check
                aria-hidden
                strokeWidth={3}
                className="size-5 shrink-0 text-background"
              />
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-background">
                Order sent
              </span>
            </div>
            <div className="px-5 py-8 text-center sm:px-8">
              <p className="font-script text-[clamp(34px,7vw,58px)] leading-[1.1] text-red">
                Thank you
              </p>
              <p className="mx-auto mt-3 max-w-[42ch] text-[15.5px] leading-[1.65] font-medium text-muted-foreground">
                Perk texts {receipt.phone} with the pickup window, the address,
                and how to pay. Nothing was charged on this page.
              </p>
              <div className="mt-8 text-left">
                <PSOrderRecap summary={receipt.summary} compact />
              </div>
            </div>
          </div>

          <p className="mt-6 text-center font-mono text-[10px] tracking-[0.16em] uppercase text-faint">
            Need to change something? Reply to that text.
          </p>
        </div>
      </PSSection>
    )
  }

  /* ── building ─────────────────────────────────────────────── */

  const detailsFilled = [values.name, values.phone, values.email].filter((v) =>
    v.trim(),
  ).length
  const hasDetailErrors = Boolean(errors.name || errors.phone || errors.email)

  return (
    <PSSection
      id="order"
      className="scroll-mt-[110px] pt-14 pb-20 sm:pt-16 sm:pb-24"
    >
      <PSSectionHead
        script="Last step"
        title="Send the order"
        note="Nothing is charged here. Perk reads this, then texts you the pickup window, the address, and how to pay."
      />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative mx-auto mt-11 max-w-[680px]"
      >
        {/* Bot bait. Out of sight, out of the tab order, and hidden from
            assistive tech — a real visitor can never fill it in, so
            anything that arrives in it came from a script. */}
        <div
          aria-hidden
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor="ps-company">Company</label>
          <input
            ref={honeypot}
            id="ps-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="space-y-3.5">
          <Step
            n={1}
            title="Your order"
            status={
              summary.itemCount === 0
                ? "Nothing picked yet"
                : `${summary.itemCount} item${summary.itemCount > 1 ? "s" : ""} · ${money(summary.total)}`
            }
            statusTone={
              errors.order ? "red" : summary.itemCount ? "blue" : "faint"
            }
            open={open === 1}
            onToggle={() => toggle(1)}
          >
            <PSOrderRecap summary={summary} onEdit={onEdit} />
            {errors.order && (
              <p
                role="alert"
                className="mt-4 flex items-start gap-2 font-mono text-[10.5px] leading-[1.6] tracking-[0.06em] uppercase text-red"
              >
                <span aria-hidden className="mt-[3px] size-[6px] shrink-0 bg-red" />
                {errors.order}
              </p>
            )}
          </Step>

          <Step
            n={2}
            title="Your details"
            status={
              hasDetailErrors
                ? "Something needs fixing"
                : detailsFilled === 3
                  ? values.name.trim()
                  : "Name, phone, email"
            }
            statusTone={
              hasDetailErrors ? "red" : detailsFilled === 3 ? "blue" : "faint"
            }
            open={open === 2}
            onToggle={() => toggle(2)}
          >
            <div className="grid gap-5">
              <Field label="Name" htmlFor="ps-name" error={errors.name}>
                <input
                  ref={nameRef}
                  id="ps-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Who is picking up"
                  value={values.name}
                  onChange={set("name")}
                  aria-invalid={Boolean(errors.name)}
                  className={cn(
                    inputBase,
                    errors.name ? "border-red" : "border-foreground",
                  )}
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Phone"
                  htmlFor="ps-phone"
                  error={errors.phone}
                >
                  <input
                    ref={phoneRef}
                    id="ps-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(954) 555-0142"
                    value={values.phone}
                    onChange={set("phone")}
                    // Tidied on blur, not while typing — reformatting a
                    // controlled input mid-keystroke throws the caret to the
                    // end every time someone edits the middle of it.
                    onBlur={() =>
                      setValues((p) => ({ ...p, phone: formatPhone(p.phone) }))
                    }
                    aria-invalid={Boolean(errors.phone)}
                    className={cn(
                      inputBase,
                      errors.phone ? "border-red" : "border-foreground",
                    )}
                  />
                </Field>

                <Field label="Email" htmlFor="ps-email" error={errors.email}>
                  <input
                    ref={emailRef}
                    id="ps-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={set("email")}
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      inputBase,
                      errors.email ? "border-red" : "border-foreground",
                    )}
                  />
                </Field>
              </div>
            </div>
          </Step>

          <Step
            n={3}
            title="Notes"
            status={values.comments.trim() ? "Added" : "Optional"}
            statusTone={values.comments.trim() ? "blue" : "faint"}
            open={open === 3}
            onToggle={() => toggle(3)}
          >
            <Field
              label="Anything we should know"
              hint="Optional"
              htmlFor="ps-comments"
            >
              <textarea
                id="ps-comments"
                name="comments"
                rows={4}
                maxLength={1000}
                placeholder="Allergies, sauce on the side, a pickup time that works better — put it here."
                value={values.comments}
                onChange={set("comments")}
                className={cn(
                  inputBase,
                  "resize-y border-foreground leading-[1.6]",
                )}
              />
            </Field>
            <p className="mt-4 border-l-2 border-blue pl-4 text-[13.5px] leading-[1.65] font-medium text-muted-foreground">
              <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-blue">
                {fulfilment.heading}
              </span>
              <br />
              {fulfilment.body}
            </p>
          </Step>
        </div>

        {/* Submit sits outside the accordion so it is reachable whichever
            panel is open — a submit buried in step 3 is a submit nobody
            finds. A failed validation re-opens the panel that owns it. */}
        <div className="mt-6 border-2 border-foreground bg-elevated">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-rule px-4 py-4 sm:px-6">
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-faint">
              {summary.itemCount === 0
                ? "No items yet"
                : `${summary.itemCount} item${summary.itemCount > 1 ? "s" : ""}`}
            </span>
            <span className="font-display text-[30px] leading-none font-bold tabular-nums text-blue sm:text-[36px]">
              {money(summary.total)}
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <button
              type="submit"
              disabled={status === "sending"}
              className={cn(btnRed, "w-full py-5")}
            >
              {status === "sending" ? (
                <>
                  <Loader2
                    aria-hidden
                    className="size-4 animate-spin motion-reduce:animate-none"
                  />
                  Sending
                </>
              ) : (
                "Send my order"
              )}
            </button>

            <p aria-live="polite" className="sr-only">
              {status === "sending" ? "Sending your order" : ""}
            </p>

            {status === "failed" && failure && (
              <p
                role="alert"
                className="mt-4 border-2 border-red px-4 py-3 font-mono text-[10.5px] leading-[1.7] tracking-[0.06em] uppercase text-red"
              >
                {failure}
              </p>
            )}

            <p className="mt-4 text-center font-mono text-[9.5px] leading-[1.8] tracking-[0.14em] uppercase text-faint">
              Pickup only · No payment taken on this page
            </p>
          </div>
        </div>
      </form>
    </PSSection>
  )
}

export default PSForm
