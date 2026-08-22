/**
 * ─────────────────────────────────────────────────────────────
 *  PLATE SALE — the one-day menu.
 *
 *  Everything the /plate-sale page sells lives here. Prices are
 *  NUMBERS, not strings, because the page adds them up live and
 *  the order email restates the arithmetic — a "$23" would have
 *  to be parsed back out in two places to do that.
 *
 *  The other concepts read lib/content.ts (the standing catering
 *  price sheet). This is a separate, dated event with its own
 *  rules, so it gets its own file rather than a `group` flag on
 *  the shared one.
 * ─────────────────────────────────────────────────────────────
 */

export type Plate = {
  id: string
  name: string
  desc: string
  /** Dollars. Every plate arrives with the included sides + cornbread. */
  price: number
  tag?: string
}

export type Side = {
  id: string
  name: string
  desc: string
}

export const event = {
  /** Printed on the masthead, exactly as it reads on the flyer. */
  dateLabel: "Saturday, September 5th",
  /** Machine-readable twin of `dateLabel`, for <time dateTime>. */
  dateISO: "2026-09-05",
  kicker: "One day only",
  /** The rule under the masthead. Repeated in the order email. */
  includedLine: "Every plate comes with 2 sides and cornbread",
} as const

/**
 * ORDER CUTOFF
 * -------------
 * Its own target rather than the `orderCutoff` in lib/site-config, which times
 * the standing catering books. This one closes the plate sale.
 *
 * Full ISO-8601 WITH the UTC offset — that offset is what keeps the server
 * render and the browser render identical, so FlipClock never hydrates
 * with a mismatch. -04:00 is Eastern Daylight (Mar–Nov).
 */
export const cutoff = {
  target: "2026-09-04T20:00:00-04:00",
  label: "Ordering closes in",
  targetLabel: "Friday, September 4 · 8:00 PM ET",
  note: "Plates are cooked to the count, so late orders cannot be squeezed in.",
  closedHeadline: "Ordering is closed",
  closedNote:
    "This plate sale is done. Follow @southernbbqboys for the next date.",
} as const

export const plates: Plate[] = [
  {
    id: "ribs-half",
    name: "Smoked St. Louis Ribs",
    desc: "Trimmed spare ribs, dry rub, finished over cherry wood. Half rack.",
    price: 23,
  },
  {
    id: "ribs-whole",
    name: "Whole Rack Ribs",
    desc: "The full slab. Same rub, same wood, twice the ribs.",
    price: 40,
    tag: "Feeds two",
  },
  {
    id: "leg-quarter",
    name: "Smoked Leg Quarter",
    desc: "Brined overnight, smoked slow until the skin snaps.",
    price: 18,
  },
  {
    id: "leg-and-ribs",
    name: "Leg Quarter & Ribs",
    desc: "A leg quarter alongside a half rack. The one people come back for.",
    price: 30,
    tag: "Best value",
  },
]

export const sides: Side[] = [
  {
    id: "dirty-rice",
    name: "Louisiana Dirty Rice",
    desc: "Cooked down with the trinity, sausage, and liver gravy.",
  },
  {
    id: "fried-cabbage",
    name: "Fried Cabbage & Peppers",
    desc: "Hit hard in cast iron with bell pepper and bacon fat.",
  },
  {
    id: "mac-cheese",
    name: "Mac & Cheese",
    desc: "Three cheeses, baked until the top goes brown.",
  },
  {
    id: "bbq-beans",
    name: "Loaded BBQ Baked Beans",
    desc: "Molasses, brown sugar, and chopped ends stirred through.",
  },
]

/**
 * PRICING RULES
 * -------------
 * Each plate carries `includedSidesPerPlate` sides. Sides beyond that
 * allowance bill at `extraSidePrice` each. `components/plate-sale/
 * ps-order.tsx` is the only place this maths runs; the email restates
 * the result rather than recomputing it.
 */
export const rules = {
  includedSidesPerPlate: 2,
  extraSidePrice: 5,
} as const

export const terms = [
  "Pickup only — no delivery",
  "Payment details and pickup info sent by text",
  "Orders close when the plates run out",
] as const

/** Small print under the order form. */
export const fulfilment = {
  heading: "After you send this",
  body: "Jay texts you back with the pickup window, the address, and how to pay. Nothing is charged through this page.",
} as const

/** The two handles printed at the foot of the flyer. */
export const social = [
  { handle: "@chefjperk", href: "https://instagram.com/chefjperk" },
  { handle: "@southernbbqboys", href: "https://instagram.com/southernbbqboys" },
] as const

/**
 * The number orders are texted to.
 *
 * Deliberately NOT `business.phone` from lib/site-config — that is still the
 * (954) 555-0142 placeholder the other four concepts show, and 555 numbers
 * are unroutable by design. This one is real, so it lives with the real
 * event data rather than being quietly swapped into the shared config.
 *
 * `sms:` with the +1 country code is the form both iOS and Android open
 * without argument. No `?body=` / `&body=` prefill: the two platforms
 * disagree on the separator, and getting it wrong drops the recipient.
 */
export const textLine = {
  href: "sms:+19546436310",
  label: "Text",
} as const
