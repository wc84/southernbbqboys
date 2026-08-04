import type { Metadata } from "next"

import ConceptPicker from "@/components/concept-picker"
import HighNoon from "@/components/concepts/high-noon"
import MidnightPit from "@/components/concepts/midnight-pit"
import StampStencil from "@/components/concepts/stamp-stencil"
import PitSwitch from "@/components/pit-switch"
import { activeConcept, business, conceptNames } from "@/lib/site-config"

export const metadata: Metadata = {
  title: activeConcept ? conceptNames[activeConcept] : "Concept Review",
  description: business.tagline,
}

/**
 * On a deployed site NEXT_PUBLIC_CONCEPT pins this route to one concept, so
 * dubcee.com/southernbbqboys1 and /southernbbqboys2 each land straight on
 * their design. With no env var set (local dev) you get the picker.
 */
export default function Home() {
  // Site 1 carries both ends of the cook; the nav toggle picks between them.
  if (activeConcept === "midnight")
    return <PitSwitch midnight={<MidnightPit />} highNoon={<HighNoon />} />
  if (activeConcept === "stamp") return <StampStencil />
  return <ConceptPicker />
}
