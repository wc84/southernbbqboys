import { cn } from "@/lib/utils"

/* ── buttons ──────────────────────────────────────────────────
   Same shape as the other concepts' button language (2px edge,
   mono micro-caps, no radius) so this page still reads as the
   same shop.

   Red carries every primary action, because on this page RED IS
   INTERACTION and BLUE IS STATE — blue is worn only by a menu
   card you have actually chosen. A blue button would be claiming
   the colour that means "already picked". */

const btnBase =
  "inline-flex cursor-pointer items-center justify-center gap-2.5 border-2 px-7 py-4 text-center font-mono text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-40"

export const btnRed = cn(
  btnBase,
  "border-red bg-red text-white hover:border-red-deep hover:bg-red-deep",
)

export const btnGhost = cn(
  btnBase,
  "border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
)

/* ── checkerboard band ────────────────────────────────────────
   The flyer's only ornament, so it carries the page's structure
   instead of a rule: it opens the masthead, divides the two menu
   groups, and closes the footer. One painted gradient, no nodes
   — see `.checker` in globals.css.                             */

export function PSChecker({
  /** Small squares for the strip under the fixed nav; full size elsewhere. */
  compact = false,
  className,
}: {
  compact?: boolean
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn(
        // Square size and band height come from `.checker` /
        // `.checker-strip` in globals.css, not from utilities here — see the
        // note above those rules for why an arbitrary-property class cannot
        // set them. The band carries no rules of its own: the check IS the
        // edge, and an ink line above and below only fenced it in.
        "w-full checker",
        compact && "checker-strip",
        className,
      )}
    />
  )
}

/* ── section heading ──────────────────────────────────────────
   Centred stack lifted straight off the flyer: red script over
   heavy blue caps. The script sits ON the baseline of the caps
   rather than above them — a scripted word floating in its own
   band reads as a subtitle, which is not what it is.            */

export function PSSectionHead({
  script,
  title,
  note,
  id,
}: {
  script?: string
  title: string
  note?: string
  id?: string
}) {
  return (
    <div className="text-center">
      {script && (
        <p className="font-script text-[clamp(26px,4.6vw,44px)] leading-[1.1] text-red">
          {script}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "font-display text-[clamp(38px,7vw,84px)] leading-[0.86] font-bold tracking-[-0.015em] uppercase text-blue",
          script && "-mt-1",
        )}
      >
        {title}
      </h2>
      {note && (
        <p className="mx-auto mt-5 max-w-[540px] text-[15px] leading-[1.65] font-medium text-muted-foreground">
          {note}
        </p>
      )}
    </div>
  )
}

/** Page gutter + max width, shared by every section on the route. */
export function PSSection({
  id,
  className,
  children,
}: {
  id?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={cn("px-5 sm:px-8", className)}>
      <div className="mx-auto max-w-[1180px]">{children}</div>
    </section>
  )
}

/** `$46` / `$46.50` — plate sale prices are whole dollars, so hide `.00`. */
export function money(n: number) {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`
}
