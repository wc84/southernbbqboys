import type { Metadata } from "next"

import HighNoon from "@/components/concepts/high-noon"
import MidnightPit from "@/components/concepts/midnight-pit"
import PitSwitch from "@/components/pit-switch"
import { business } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Midnight Pit",
  description: business.tagline,
}

/**
 * Site 1's route. It ships both ends of the same cook — Midnight Pit and
 * High Noon — and the toggle in the nav decides which is mounted. Both
 * render on the server so the swap is instant and can be wiped between.
 */
export default function MidnightPitPage() {
  return <PitSwitch midnight={<MidnightPit />} highNoon={<HighNoon />} />
}
