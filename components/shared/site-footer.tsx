import Image from "next/image"
import Link from "next/link"

import {
  activeConcept,
  asset,
  business,
  conceptNames,
  conceptUrls,
  footerColumns,
  type Concept,
} from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function SiteFooter({ concept }: { concept: Concept }) {
  const isDark = concept === "midnight"
  const other: Concept = concept === "midnight" ? "stamp" : "midnight"

  return (
    <footer
      className={cn(
        "px-6 pt-[76px] pb-10 sm:px-8",
        isDark ? "border-t border-border bg-surface" : "bg-background",
      )}
    >
      <div className="mx-auto max-w-[1280px]">
        <div
          className={cn(
            "grid gap-11 pb-11 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]",
            isDark ? "border-b border-border" : "border-b-2 border-foreground",
          )}
        >
          <div>
            <div className="relative mb-5 size-[88px]">
              <Image
                src={asset(isDark ? "/logo-white.png" : "/logo.png")}
                alt={business.name}
                fill
                sizes="256px"
                className="object-contain"
              />
            </div>
            <p className="max-w-[290px] text-[14.5px] text-muted-foreground">
              {business.tagline}
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h5 className="mb-4 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-foreground">
                {col.heading}
              </h5>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[14.5px] text-muted-foreground transition-colors hover:text-red-hot"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5 className="mb-4 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-foreground">
              Reach Us
            </h5>
            <ul className="space-y-3">
              <li>
                <a
                  href={business.phoneHref}
                  className="text-[14.5px] text-muted-foreground transition-colors hover:text-red-hot"
                >
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="break-all text-[14.5px] text-muted-foreground transition-colors hover:text-red-hot"
                >
                  {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.instagram}
                  className="text-[14.5px] text-muted-foreground transition-colors hover:text-red-hot"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-6 font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          <span>© 2026 {business.name}</span>
          {/* Deployed, each concept is its own site, so point at the sibling's
              public URL. Locally there is no env var and `/` is the picker. */}
          {activeConcept ? (
            <a
              href={conceptUrls[other]}
              className="transition-colors hover:text-red-hot"
            >
              View {conceptNames[other]}
            </a>
          ) : (
            <Link href="/" className="transition-colors hover:text-red-hot">
              Switch concept
            </Link>
          )}
        </div>

        <div className="pt-4 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground/60">
          Powered by{" "}
          <a
            href="https://dubcee.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-red-hot hover:underline"
          >
            dubcee.tech
          </a>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
