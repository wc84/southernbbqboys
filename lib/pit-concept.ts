/**
 * ─────────────────────────────────────────────────────────────
 *  SOUTHERNBBQBOYS1 — TWO CONCEPTS, ONE SITE
 *
 *  Site 1 ships both ends of the same fourteen-hour cook:
 *
 *    midnight  Midnight Pit — black room, one red light source,
 *              condensed caps, everything glowing.
 *    highnoon  High Noon — the same swagger printed on white
 *              stock: black mass, 2px rules, hard cast shadows,
 *              red as a solid fill, and the ember re-cut as a
 *              hard-edged sun.
 *
 *  Separate designs, not one design in two colourways. The toggle
 *  in the nav swaps which one is mounted.
 * ─────────────────────────────────────────────────────────────
 */

export type PitConcept = "midnight" | "highnoon"

export const PIT_STORAGE_KEY = "sbb:pit-concept"

/** Midnight is what site 1 was built as, so it stays the entry point. */
export const DEFAULT_PIT: PitConcept = "midnight"

export const pitNames: Record<PitConcept, string> = {
  midnight: "Midnight Pit",
  highnoon: "High Noon",
}

/**
 * Runs before first paint, inlined into <head>.
 *
 * It does NOT pick the concept — PitSwitch reads this attribute during
 * hydration and does that. This only stamps <html> so the page background
 * is already the right colour in the gap before hydration, which is the
 * difference between a returning High Noon visitor seeing white and
 * seeing a black flash.
 */
export const pitInitScript = `(function(){try{var c=localStorage.getItem(${JSON.stringify(
  PIT_STORAGE_KEY,
)});if(c==="highnoon"||c==="midnight"){document.documentElement.dataset.pit=c}}catch(e){}})()`
