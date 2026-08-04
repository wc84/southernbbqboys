"use client"

import { DEFAULT_PIT, PIT_STORAGE_KEY, type PitConcept } from "@/lib/pit-concept"

/**
 * Which of site 1's two concepts is mounted.
 *
 * Deliberately an external store rather than React state:
 *
 * - The source of truth is `<html data-pit>`, which the inline script in
 *   app/layout.tsx has already set from localStorage before first paint.
 *   useSyncExternalStore reads that during hydration, so a returning First
 *   Light visitor never sees a frame of Midnight.
 * - `setPit` notifies subscribers SYNCHRONOUSLY. The toggle runs it inside
 *   flushSync inside a view transition, and the transition snapshots the
 *   DOM the moment that callback returns — a MutationObserver or an effect
 *   would land a microtask too late and the wipe would capture the old
 *   concept.
 */
const listeners = new Set<() => void>()

const read = (): PitConcept =>
  document.documentElement.dataset.pit === "highnoon"
    ? "highnoon"
    : "midnight"

export function subscribePit(onChange: () => void) {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

/** Returns a primitive, so repeated calls never trip React's identity check. */
export const getPitSnapshot = (): PitConcept => read()

export const getPitServerSnapshot = (): PitConcept => DEFAULT_PIT

export function setPit(next: PitConcept) {
  document.documentElement.dataset.pit = next
  try {
    window.localStorage.setItem(PIT_STORAGE_KEY, next)
  } catch {
    // private mode / storage disabled — the choice just won't persist
  }
  listeners.forEach((l) => l())
}
