"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { Menu, X } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { asset, business, navLinks } from "@/lib/site-config"

/**
 * White masthead under a 3px ink rule.
 *
 * Stamp & Stencil runs a solid black bar; going black here would hand the
 * top of a white-stock concept straight back to the other one, so this
 * inverts it — white ground, heavy rule, ink type — and takes Midnight's
 * condensed display face for the links instead of Stamp's mono.
 */
export function HNNav({ showToggle = true }: { showToggle?: boolean }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const inlineLinks = navLinks.slice(0, -1)
  const cta = navLinks[navLinks.length - 1]

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-[80] border-b-[3px] border-foreground bg-background">
        <div className="mx-auto flex h-[70px] max-w-[1280px] items-center gap-5 px-6 sm:px-8">
          <Link
            href="/"
            className="relative size-11 shrink-0"
            aria-label={`${business.name} — home`}
          >
            {/* Oversized source on purpose: the badge is dense line art and
                a 44px file turns to mush on any display. */}
            <Image
              src={asset("/logo.png")}
              alt=""
              fill
              sizes="128px"
              className="object-contain"
              priority
            />
          </Link>

          <span className="hidden font-display text-[15px] leading-[1.2] font-semibold tracking-[0.16em] uppercase text-foreground sm:block">
            Southern
            <br />
            Barbecue Boys
          </span>

          {/* Gap and order match Midnight's nav exactly so the toggle does
              not move between concepts — see the note on the toggle below. */}
          <div className="ml-auto flex items-center gap-6 lg:gap-8">
            <div className="hidden items-center gap-8 lg:flex">
              {inlineLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="font-display text-[14px] tracking-[0.16em] uppercase text-foreground transition-colors hover:text-red"
                >
                  {l.label}
                </a>
              ))}
            </div>

            <a
              href={cta.href}
              className="hidden border-2 border-red bg-red px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-red-deep hover:bg-red-deep sm:inline-block"
            >
              {cta.label}
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-10 place-items-center text-foreground transition-colors hover:text-red"
            >
              <Menu strokeWidth={2.5} className="size-6" />
            </button>

            {/* Last, i.e. hard right — matching where Midnight's nav puts
                it. The button that swaps concepts must not move when it is
                pressed, or the pointer ends up over something else. */}
            {showToggle && <AnimatedThemeToggler />}
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="dotgrid fixed inset-0 z-[120] flex flex-col overflow-hidden bg-background"
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* The noon sun, hard-edged. Same job as Midnight's ember —
                the one light source — drawn instead of bloomed. */}
            <div
              aria-hidden
              className="sun-ring pointer-events-none absolute top-1/2 right-[-16vw] size-[min(560px,74vw)] -translate-y-1/2 [--sun-ring-w:16px]"
            />

            <div className="relative flex h-[70px] shrink-0 items-center justify-between border-b-[3px] border-foreground px-6 sm:px-8">
              <span className="font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-foreground">
                Menu
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="grid size-10 place-items-center text-foreground transition-colors hover:text-red"
              >
                <X strokeWidth={2.5} className="size-7" />
              </button>
            </div>

            <nav className="relative flex flex-1 flex-col justify-center overflow-y-auto px-6 py-6 sm:px-8">
              <ol className="mx-auto w-full max-w-[1000px]">
                {navLinks.map((l, i) => (
                  <li
                    key={l.href}
                    className="border-t-2 border-foreground last:border-b-2"
                  >
                    <a
                      href={l.href}
                      onClick={close}
                      className="group flex items-center gap-6 py-[clamp(8px,1.5vh,18px)]"
                    >
                      <span className="w-10 shrink-0 font-mono text-[11px] font-semibold tracking-[0.14em] tabular-nums text-red">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[clamp(32px,6.4vw,76px)] leading-[1.02] font-bold tracking-[-0.01em] uppercase text-foreground transition-all duration-200 group-hover:translate-x-2 group-hover:text-red">
                        {l.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="relative flex shrink-0 flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t-[3px] border-foreground bg-foreground px-6 py-4 font-mono text-[10px] tracking-[0.2em] uppercase text-background sm:px-8">
              <a href={business.phoneHref} className="hover:text-red-hot">
                {business.phone}
              </a>
              <span className="text-background/60">{business.serviceArea}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default HNNav
