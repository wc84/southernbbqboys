import Image from "next/image"
import Link from "next/link"

import { PSChecker } from "@/components/plate-sale/ps-primitives"
import { event } from "@/lib/plate-sale"
import { asset, business } from "@/lib/site-config"

/**
 * Fixed masthead: paper bar over a single row of check.
 *
 * The other concepts close their nav with a 2–3px rule. Here the check
 * band does that job instead — it is the flyer's signature, so stating
 * it once at the top edge means every screenful of the page carries it
 * without the big 2-row bands having to repeat down the layout.
 *
 * Deliberately not a client component: there is no menu overlay and no
 * scroll state, so the whole header ships as HTML.
 */
export function PSNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-[80]">
      <div className="bg-background/95 backdrop-blur-[6px]">
        <div className="mx-auto flex h-[66px] max-w-[1180px] items-center gap-4 px-5 sm:h-[70px] sm:px-8">
          <Link
            href="/"
            className="relative size-10 shrink-0 sm:size-11"
            aria-label={`${business.name} — home`}
          >
            {/* Oversized source on purpose: the badge is dense line art
                and a 44px file turns to mush on any display. */}
            <Image
              src={asset("/logo.png")}
              alt=""
              fill
              sizes="128px"
              className="object-contain"
              priority
            />
          </Link>

          <span className="font-display text-[13px] leading-[1.15] font-semibold tracking-[0.14em] uppercase text-blue sm:text-[15px]">
            Southern
            <br />
            Barbecue Boys
          </span>

          <span
            aria-hidden
            className="ml-auto hidden items-center gap-2.5 border-2 border-blue px-3 py-2 md:inline-flex"
          >
            <span className="size-[7px] bg-red" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-blue">
              {event.kicker}
            </span>
          </span>

          <a
            href="#menu"
            className="ml-auto border-2 border-red bg-red px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap text-white uppercase transition-colors hover:border-red-deep hover:bg-red-deep sm:px-5 sm:py-3 sm:text-[11px] md:ml-6"
          >
            Order now
          </a>
        </div>
      </div>

      <PSChecker compact />
    </header>
  )
}

export default PSNav
