import type { Metadata } from "next"

import HighNoon from "@/components/concepts/high-noon"
import { business } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "High Noon",
  description: business.tagline,
}

/** Direct route for reviewing High Noon on its own, without the toggle. */
export default function HighNoonPage() {
  return <HighNoon standalone />
}
