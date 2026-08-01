import type { Metadata } from "next"

import MidnightPit from "@/components/concepts/midnight-pit"
import { business } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Midnight Pit",
  description: business.tagline,
}

export default function MidnightPitPage() {
  return <MidnightPit />
}
