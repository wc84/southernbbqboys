import type { Metadata } from "next"

import StampStencil from "@/components/concepts/stamp-stencil"
import { business } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Stamp & Stencil",
  description: business.tagline,
}

export default function StampStencilPage() {
  return <StampStencil />
}
