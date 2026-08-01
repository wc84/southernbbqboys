"use client"

import { useEffect, useState } from "react"

const START_SECONDS = 13 * 3600 + 47 * 60 + 22
const pad = (n: number) => String(n).padStart(2, "0")
const fmt = (total: number) =>
  `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`

/**
 * The live strip under the hero. Renders deterministic values on the server
 * and only starts drifting after mount, so hydration always matches.
 */
export function PitTelemetry() {
  const [seconds, setSeconds] = useState(START_SECONDS)
  const [temp, setTemp] = useState(228)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const id = setInterval(() => {
      setSeconds((s) => {
        const next = s + 1
        if (next % 7 === 0) setTemp(224 + Math.floor(Math.random() * 9))
        return next
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const cells = [
    { value: `${temp}°F`, label: "Pit temperature", live: true },
    { value: fmt(seconds), label: "On the brisket" },
    { value: "Post Oak", label: "Burning tonight" },
    { value: "6", label: "Dates left this month" },
  ]

  return (
    <div className="relative z-[2] mt-[76px] border-y border-border bg-surface/60">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 px-6 sm:px-8 md:grid-cols-4">
        {cells.map((c, i) => (
          <div
            key={c.label}
            className={`py-6 text-center ${
              i < 3 ? "md:border-r md:border-border" : ""
            } ${i === 0 ? "border-r border-border" : ""} ${
              i < 2 ? "border-b border-border md:border-b-0" : ""
            } ${i === 2 ? "border-r border-border" : ""}`}
          >
            <div className="font-mono text-[20px] font-medium tracking-[0.02em] text-foreground tabular-nums sm:text-[22px]">
              {c.live && (
                <span className="live-dot mr-2 inline-block size-1.5 rounded-full bg-red align-middle" />
              )}
              <span className={c.live ? "text-red" : undefined}>{c.value}</span>
            </div>
            <div className="mt-1.5 font-mono text-[9px] tracking-[0.22em] uppercase text-faint">
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PitTelemetry
