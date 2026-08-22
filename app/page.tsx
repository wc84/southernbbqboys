import type { Metadata } from "next"

import ConceptPicker from "@/components/concept-picker"
import HighNoon from "@/components/concepts/high-noon"
import MidnightPit from "@/components/concepts/midnight-pit"
import StampStencil from "@/components/concepts/stamp-stencil"
import PitSwitch from "@/components/pit-switch"
import PlateSale from "@/components/plate-sale/plate-sale"
import { event } from "@/lib/plate-sale"
import {
  activeConcept,
  business,
  conceptNames,
  isPlateSale,
} from "@/lib/site-config"

export const metadata: Metadata = isPlateSale
  ? {
      title: "Plate Sale Menu",
      description: `${event.dateLabel}. ${event.includedLine}. Pickup only — order online and pay by text.`,
    }
  : {
      title: activeConcept ? conceptNames[activeConcept] : "Concept Review",
      description: business.tagline,
    }

/**
 * On a deployed site the build-time env vars pin this route, so each
 * dubcee.com prefix lands straight on the right thing. With none set
 * (local dev) you get the picker, and everything stays reachable at its
 * own named route.
 */
export default function Home() {
  // Site 4 — the live client page at dubcee.com/sbb. Checked first: it is
  // the only one of these that is not a catering concept, and its site
  // sets no NEXT_PUBLIC_CONCEPT at all.
  if (isPlateSale) return <PlateSale />
  // Site 1 carries both ends of the cook; the nav toggle picks between them.
  if (activeConcept === "midnight")
    return <PitSwitch midnight={<MidnightPit />} highNoon={<HighNoon />} />
  if (activeConcept === "stamp") return <StampStencil />
  return <ConceptPicker />
}
