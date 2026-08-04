"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { Menu, X } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { MenuVertical } from "@/components/ui/menu-vertical"
import { asset, business, navLinks } from "@/lib/site-config"
import { cn } from "@/lib/utils"

type SiteNavProps = {
  concept: "midnight" | "stamp"
}

const ACCENT = {
  midnight: "#FF3B21",
  stamp: "#C4161C",
} as const

export function SiteNav({ concept }: SiteNavProps) {
  const [open, setOpen] = useState(false)
  const isDark = concept === "midnight"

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
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-[80]",
          isDark
            ? "border-b border-border bg-background/72 backdrop-blur-xl"
            : "bg-foreground",
        )}
      >
        <div className="mx-auto flex h-[70px] max-w-[1280px] items-center gap-5 px-6 sm:px-8">
          <Link
            href="/"
            className="relative size-11 shrink-0"
            aria-label={`${business.name} — home`}
          >
            <Image
              src={asset("/logo-white.png")}
              alt=""
              fill
              /* Oversized on purpose: the badge is dense line art, so a
                 44px source turns it to mush on any display. */
              sizes="128px"
              className="object-contain"
              priority
            />
          </Link>

          <span
            className={cn(
              "hidden leading-[1.3] uppercase sm:block",
              isDark
                ? "font-display text-[14px] font-medium tracking-[0.24em] text-foreground"
                : "font-mono text-[11px] font-semibold tracking-[0.2em] text-background",
            )}
          >
            Southern
            <br />
            Barbecue Boys
          </span>

          <div className="ml-auto flex items-center gap-6 lg:gap-8">
            {/* Site 1 only: swaps to the High Noon concept. Purely
                additive — nothing else about Midnight Pit changes. */}
            {isDark && <AnimatedThemeToggler className="order-2" />}

            <div className="hidden items-center gap-8 lg:flex">
              {inlineLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "uppercase transition-colors",
                    isDark
                      ? "font-display text-[13px] tracking-[0.2em] text-muted-foreground hover:text-foreground"
                      : "font-mono text-[11px] font-medium tracking-[0.16em] text-background/70 hover:text-background",
                  )}
                >
                  {l.label}
                </a>
              ))}
            </div>

            <a
              href={cta.href}
              className={cn(
                "hidden bg-red px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-all sm:inline-block",
                isDark
                  ? "hover:shadow-[0_0_26px_color-mix(in_srgb,var(--red)_55%,transparent)]"
                  : "hover:bg-red-hot",
              )}
            >
              {cta.label}
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={cn(
                "grid size-10 place-items-center transition-colors",
                isDark
                  ? "text-foreground hover:text-red-hot"
                  : "text-background hover:text-red-hot",
              )}
            >
              <Menu strokeWidth={2.5} className="size-6" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className={cn(
              "fixed inset-0 z-[120] flex flex-col",
              isDark ? "dark bg-background" : "dotgrid bg-background",
            )}
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex h-[70px] shrink-0 items-center justify-end px-6 sm:px-8">
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="grid size-10 place-items-center text-foreground transition-colors hover:text-red-hot"
              >
                <X strokeWidth={2.5} className="size-7" />
              </button>
            </div>

            {/* Scale the stock MenuVertical up to fullscreen proportions
                without editing the component itself. */}
            <div
              className={cn(
                "flex flex-1 items-center overflow-y-auto py-8",
                "[&_a]:!text-[clamp(32px,6.4vw,72px)] [&_a]:!leading-[1.05]",
                "[&_svg]:!size-[clamp(26px,4.6vw,52px)]",
                isDark
                  ? "[&_a]:font-display [&_a]:!font-bold [&_a]:uppercase [&_a]:tracking-tight"
                  : "[&_a]:font-slab [&_a]:!font-normal [&_a]:uppercase",
              )}
            >
              <MenuVertical
                menuItems={navLinks.map((l) => ({
                  label: l.label,
                  href: l.href,
                }))}
                color={ACCENT[concept]}
                skew={isDark ? 0 : -6}
                onNavigate={close}
              />
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border px-10 py-6 font-mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
              <a href={business.phoneHref} className="hover:text-red-hot">
                {business.phone}
              </a>
              <span>{business.serviceArea}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default SiteNav
