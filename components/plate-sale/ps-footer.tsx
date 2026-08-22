import { MessageSquare } from "lucide-react"

import { PSChecker } from "@/components/plate-sale/ps-primitives"
import { event, social, terms, textLine } from "@/lib/plate-sale"
import { business } from "@/lib/site-config"

/**
 * Closes the frame the way the flyer does: the terms, the handles, and
 * a full check band running edge to edge under everything.
 */
export function PSFooter() {
  return (
    <footer className="border-t-2 border-foreground bg-surface">
      <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="text-center">
          <p className="font-script text-[clamp(30px,5.6vw,50px)] leading-[1.1] text-red">
            To order
          </p>
          <p className="mx-auto mt-2 max-w-[46ch] text-[15px] leading-[1.7] font-medium text-muted-foreground">
            Fill in the form above, or reach us at either handle. Payment
            details and pickup info go out by text once your order is in.
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {social.map((s) => (
              <li key={s.handle}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-foreground bg-elevated px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-foreground transition-colors hover:border-red hover:bg-red hover:text-white"
                >
                  {s.handle}
                </a>
              </li>
            ))}
            <li>
              {/* Opens the phone's own messaging app rather than showing a
                  number to copy. See `textLine` for why the +1 form and no
                  body prefill. */}
              <a
                href={textLine.href}
                className="inline-flex items-center gap-2 border-2 border-red bg-transparent px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-red transition-colors hover:bg-red hover:text-white"
              >
                <MessageSquare
                  aria-hidden
                  strokeWidth={2.5}
                  className="size-4"
                />
                {textLine.label}
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-12 grid gap-6 border-t-2 border-foreground pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="font-display text-[20px] leading-[1.15] font-semibold tracking-[0.1em] uppercase text-blue">
              {business.name}
            </p>
            <p className="mt-1.5 font-body text-[15px] leading-[1.5] font-light text-blue italic">
              Plate Sale · {event.dateLabel}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 sm:justify-end">
            {terms.map((t) => (
              <li
                key={t}
                className="font-mono text-[9.5px] font-medium tracking-[0.14em] uppercase text-faint"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 border-t border-rule pt-6 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-faint">
          Powered by{" "}
          <a
            href="https://dubcee.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground transition-colors hover:text-red hover:underline"
          >
            dubcee.tech
          </a>
        </p>
      </div>

      <PSChecker />
    </footer>
  )
}

export default PSFooter
