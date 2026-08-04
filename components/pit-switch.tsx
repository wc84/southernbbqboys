"use client"

import { useSyncExternalStore, type ReactNode } from "react"

import {
  getPitServerSnapshot,
  getPitSnapshot,
  subscribePit,
} from "@/components/pit-store"

/**
 * Mounts one of site 1's two concepts.
 *
 * Both arrive as already-rendered React elements from the server page, so
 * flipping between them is a synchronous swap with no fetch — which is
 * what lets the toggle wrap it in a view transition and wipe one design
 * over the other. Only the active concept is in the DOM, so there is never
 * a second fixed nav, a second intro loader fighting for body overflow, or
 * a duplicate set of gallery image requests.
 */
export function PitSwitch({
  midnight,
  highNoon,
}: {
  midnight: ReactNode
  highNoon: ReactNode
}) {
  const concept = useSyncExternalStore(
    subscribePit,
    getPitSnapshot,
    getPitServerSnapshot,
  )

  return <>{concept === "highnoon" ? highNoon : midnight}</>
}

export default PitSwitch
