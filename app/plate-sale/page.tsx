import type { Metadata } from "next"

import PlateSale from "@/components/plate-sale/plate-sale"
import { event } from "@/lib/plate-sale"

export const metadata: Metadata = {
  title: "Plate Sale Menu",
  description: `${event.dateLabel}. ${event.includedLine}. Pickup only — order online and pay by text.`,
}

/**
 * The dated plate sale, on its own named route.
 *
 * Not wired into PitSwitch: the other four designs are alternative
 * treatments of the same standing catering site, and this is a different
 * piece of business with its own menu, its own cutoff and its own palette.
 *
 * The page itself lives in components/plate-sale/plate-sale.tsx, because
 * the deploy that serves dubcee.com/sbb mounts the same thing at `/` —
 * see app/page.tsx and `isPlateSale` in lib/site-config.ts.
 */
export default function PlateSalePage() {
  return <PlateSale />
}
