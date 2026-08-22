/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO CHANGE THE SITE.
 *  Nothing here is duplicated inside components.
 * ─────────────────────────────────────────────────────────────
 */

export type Concept = "midnight" | "stamp"

/**
 * DEPLOY SHAPE
 * ------------
 * `basePath` can only hold one prefix per build, so each concept ships as
 * its own Netlify site off this one repo, distinguished by two build-time
 * env vars set in the Netlify UI:
 *
 *   site 1  NEXT_PUBLIC_BASE_PATH=/southernbbqboys1  NEXT_PUBLIC_CONCEPT=midnight
 *   site 2  NEXT_PUBLIC_BASE_PATH=/southernbbqboys2  NEXT_PUBLIC_CONCEPT=stamp
 *
 * dubcee.com proxies each prefix through to the matching site, so they
 * resolve at dubcee.com/southernbbqboys1 and /southernbbqboys2.
 *
 * With neither var set (local dev) `/` shows the concept picker instead and
 * both concepts stay reachable at their named routes.
 */
export const activeConcept =
  (process.env.NEXT_PUBLIC_CONCEPT as Concept | undefined) || null

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

/**
 * SITE 4 — THE PLATE SALE
 *
 *   site 4  NEXT_PUBLIC_BASE_PATH=/sbb  NEXT_PUBLIC_SITE=plate-sale
 *
 * resolving at dubcee.com/sbb. Set, `/` mounts the plate sale instead of
 * the concept picker, so the client gets dubcee.com/sbb rather than
 * dubcee.com/sbb/plate-sale.
 *
 * Deliberately its own variable rather than another `NEXT_PUBLIC_CONCEPT`
 * value: the plate sale is not a treatment of the catering site, it is a
 * different piece of business, and widening the `Concept` union would
 * force meaningless entries into `conceptUrls` and `conceptNames`.
 */
export const isPlateSale = process.env.NEXT_PUBLIC_SITE === "plate-sale"

/**
 * Prefix a /public asset with the deploy's basePath.
 *
 * next/image normally does this for you, but NOT when `images.unoptimized`
 * is set (which this app needs — see next.config.ts). Without it, the logo
 * resolves to dubcee.com/logo.png instead of
 * dubcee.com/southernbbqboys1/logo.png and 404s.
 */
export const asset = (path: string) => `${basePath}${path}`

/** Canonical public address of each concept, used for cross-links. */
export const conceptUrls: Record<Concept, string> = {
  midnight: "https://dubcee.com/southernbbqboys1",
  stamp: "https://dubcee.com/southernbbqboys2",
}

export const conceptNames: Record<Concept, string> = {
  midnight: "Midnight Pit",
  stamp: "Stamp & Stencil",
}

export const business = {
  name: "Southern Barbecue Boys",
  tagline: "Whole-hog and full-service barbecue catering across Broward County.",
  phone: "(954) 555-0142",
  phoneHref: "tel:9545550142",
  email: "orders@southernbbqboys.com",
  serviceArea: "Fort Lauderdale · Hollywood · Pompano Beach",
  terms: "Minimum 25 guests · 72 hours notice",
  instagram: "#",
} as const

/**
 * ORDER CUTOFF COUNTDOWN
 * ----------------------
 * The flip clock on both concepts counts down to this exact moment.
 * Use a full ISO-8601 string *including the UTC offset* — the offset is
 * what keeps the server render and the browser render identical, so the
 * clock never hydrates with a mismatch.
 *
 *   -04:00 = Eastern Daylight  (Mar–Nov)
 *   -05:00 = Eastern Standard  (Nov–Mar)
 *
 * When the clock reaches zero it flips to the `closedHeadline` state
 * automatically — no code change needed.
 */
export const orderCutoff = {
  target: "2026-09-05T18:00:00-04:00",
  /** Shown above the clock while the window is open. */
  label: "Ordering closes in",
  /** Human-readable restatement of `target`, shown under the clock. */
  targetLabel: "Saturday, September 5 · 6:00 PM ET",
  /** What the countdown is FOR. */
  note: "Last call for Labor Day weekend pickups and deliveries.",
  /** Replaces the clock once the target passes. */
  closedHeadline: "Ordering is closed",
  closedNote: "The next window opens Monday morning. Call the pit for same-week availability.",
} as const

export const navLinks = [
  { label: "The Cuts", href: "#cuts" },
  { label: "Packages", href: "#packages" },
  { label: "Gallery", href: "#gallery" },
  { label: "How It Works", href: "#how" },
  { label: "Start an Order", href: "#order" },
] as const

export const footerColumns = [
  {
    heading: "Order",
    links: [
      { label: "Packages", href: "#packages" },
      { label: "By the pound", href: "#cuts" },
      { label: "Check a date", href: "#order" },
      { label: "Custom quote", href: "#order" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "The pitmasters", href: "#" },
      { label: "Service area", href: "#" },
      { label: "Questions", href: "#" },
      { label: "Reviews", href: "#" },
    ],
  },
] as const
