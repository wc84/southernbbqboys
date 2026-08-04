/**
 * ─────────────────────────────────────────────────────────────
 *  HIGH NOON — concept-specific copy.
 *
 *  Menu, packages, steps, gallery and marquee all come from
 *  lib/content.ts, shared with the other concepts so a price change
 *  lands everywhere at once. Only what this concept invents lives here.
 * ─────────────────────────────────────────────────────────────
 */

export const hero = {
  eyebrow: "Est. Broward County · Catering only",
  /* Deliberately the other half of Midnight Pit's line. Same campaign,
     read at the opposite end of the clock. */
  line1: "Cooked all night.",
  line2a: "Served at ",
  line2b: "high noon.",
  body: "Pick your meats, count your chairs, pay by card. We haul the smoker, the chafers, and fourteen hours of post oak straight to your address.",
} as const

export const sections = {
  cuts: {
    title: "The Price Sheet",
    note: "Sold by the pound, the rack, or the half pan. One pound feeds three to four guests.",
  },
  packages: {
    title: "Three Ways to Book",
    note: "Delivery, setup, serving ware and pickup are included in every package below.",
  },
  countdown: {
    title: "Last Call",
    note: "The books close at the time on the clock. After that the next open date moves out a week.",
  },
  gallery: {
    title: "Proof of Work",
    note: "Run your cursor over a print — it develops into full colour from the edge you entered.",
  },
  how: {
    title: "How It Works",
    note: "Ten minutes from first click to a locked date.",
  },
  order: {
    title: "Get on the calendar",
    note: "Spring and fall dates fill three to four weeks out. Check yours before you plan around it.",
  },
} as const

/** Column headings for the price sheet, split on `Cut.group`. */
export const cutGroups = [
  { key: "pit" as const, no: "Sheet A", title: "Off the Pit" },
  { key: "kitchen" as const, no: "Sheet B", title: "Out of the Kitchen" },
]
