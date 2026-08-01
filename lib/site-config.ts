/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO CHANGE THE SITE.
 *  Nothing here is duplicated inside components.
 * ─────────────────────────────────────────────────────────────
 */

export const business = {
  name: "Southern Barbecue Boys",
  tagline: "Whole-hog and full-service barbecue catering across the Tampa Bay area.",
  phone: "(813) 555-0142",
  phoneHref: "tel:8135550142",
  email: "orders@southernbbqboys.com",
  serviceArea: "Hillsborough · Pinellas · Polk",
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
