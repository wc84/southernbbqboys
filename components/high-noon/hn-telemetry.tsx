"use client"

import { useEffect, useState } from "react"

const START_SECONDS = 13 * 3600 + 47 * 60 + 22
const pad = (n: number) => String(n).padStart(2, "0")
const fmt = (total: number) =>
  `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(
    total % 60,
  )}`

/**
 * The live pit readout — Midnight Pit's signature element, printed.
 *
 * Midnight floats this as a translucent strip lit from behind. Here the
 * same four readings are a bordered instrument panel with a solid black
 * header, 2px rules between cells and a hard cast shadow: the reading is
 * identical, the object it is printed on is not.
 *
 * Renders deterministic values on the server and only starts drifting
 * after mount, so hydration always matches.
 */
export function HNTelemetry() {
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
    { value: `${temp}°`, label: "Pit temperature", live: true },
    { value: fmt(seconds), label: "On the brisket" },
    { value: "Post Oak", label: "Burning today" },
    { value: "06", label: "Dates left this month" },
  ]

  return (
    <div className="cast border-2 border-foreground bg-background">
      <div className="flex items-center justify-between border-b-2 border-foreground bg-foreground px-5 py-3">
        <span className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-background">
          <span className="live-dot size-[7px] rounded-full bg-red" />
          Pit Log · Live
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-background/60">
          Sheet 00
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4">
        {cells.map((c, i) => (
          <div
            key={c.label}
            className={`px-5 py-6 ${
              i < 3 ? "md:border-r-2 md:border-foreground" : ""
            } ${i === 0 ? "border-r-2 border-foreground" : ""} ${
              i < 2 ? "border-b-2 border-foreground md:border-b-0" : ""
            } ${i === 2 ? "border-r-2 border-foreground" : ""}`}
          >
            <div
              className={`font-display text-[clamp(28px,3.4vw,44px)] leading-[0.9] font-bold tracking-[-0.01em] uppercase tabular-nums ${
                c.live ? "text-red" : "text-foreground"
              }`}
            >
              {c.value}
            </div>
            <div className="mt-2.5 font-mono text-[9px] tracking-[0.2em] uppercase text-faint">
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HNTelemetry
