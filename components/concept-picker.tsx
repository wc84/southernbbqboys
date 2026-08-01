import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { asset, business } from "@/lib/site-config"

const concepts = [
  {
    href: "/midnight-pit",
    no: "Concept 01 · /southernbbqboys1",
    name: "Midnight Pit",
    line: "Black room, one red light source.",
    body: "Full-bleed dark, Antonio display caps, an ember glow that breathes under the fold, and a live pit-telemetry strip. Reads premium and nocturnal.",
    tone: "dark" as const,
  },
  {
    href: "/stamp-stencil",
    no: "Concept 02 · /southernbbqboys2",
    name: "Stamp & Stencil",
    line: "White stock, black ink, red rubber stamp.",
    body: "Butcher-paper white, Ultra slab headlines, hard 2px rules and offset drop shadows, anchored by a printed order ticket. Reads honest and hand-stamped.",
    tone: "light" as const,
  },
]

export default function ConceptPicker() {
  return (
    <div
      data-concept="midnight"
      className="grain dark flex min-h-dvh flex-col bg-background font-body text-foreground"
    >
      <header className="mx-auto flex w-full max-w-[1240px] items-center gap-4 px-6 py-8 sm:px-8">
        <div className="relative size-12 shrink-0">
          <Image
            src={asset("/logo-white.png")}
            alt=""
            fill
            sizes="144px"
            priority
            className="object-contain"
          />
        </div>
        <div className="font-mono text-[10px] leading-[1.6] tracking-[0.24em] uppercase text-muted-foreground">
          {business.name}
          <br />
          <span className="text-red">Concept Review</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-6 pb-20 sm:px-8">
        <h1 className="max-w-[900px] font-display text-[clamp(38px,7vw,88px)] leading-[0.92] font-bold uppercase">
          Two directions,
          <br />
          <span className="text-red">same fire.</span>
        </h1>
        <p className="mt-6 max-w-[520px] text-[17px] leading-[1.8] text-muted-foreground">
          Both are built in Next.js on the same content, the same components,
          and the same black / white / red palette. Open each, then tell me
          which one to take forward.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {concepts.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={`group relative flex flex-col justify-between overflow-hidden border p-8 transition-all duration-300 sm:p-10 ${
                c.tone === "dark"
                  ? "border-border bg-surface hover:border-[color-mix(in_srgb,var(--red)_50%,transparent)]"
                  : "border-white/15 bg-white text-[#0b0b0c] hover:border-white/40"
              }`}
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--red) 26%, transparent), transparent 62%)",
                }}
              />

              <div className="relative">
                <div
                  className={`font-mono text-[10px] tracking-[0.24em] uppercase ${
                    c.tone === "dark" ? "text-faint" : "text-[#8d8b88]"
                  }`}
                >
                  {c.no}
                </div>
                <h2
                  className={`mt-4 text-[clamp(30px,4.4vw,48px)] leading-none uppercase ${
                    c.tone === "dark"
                      ? "font-display font-semibold"
                      : "font-slab"
                  }`}
                >
                  {c.name}
                </h2>
                <p className="mt-3 font-mono text-[11px] tracking-[0.16em] uppercase text-red">
                  {c.line}
                </p>
                <p
                  className={`mt-6 max-w-[420px] text-[15px] leading-[1.75] ${
                    c.tone === "dark"
                      ? "text-muted-foreground"
                      : "text-[#56555a]"
                  }`}
                >
                  {c.body}
                </p>
              </div>

              <div className="relative mt-12 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase">
                <span className="transition-colors group-hover:text-red">
                  Open concept
                </span>
                <ArrowRight
                  strokeWidth={2.5}
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-red"
                />
              </div>
            </Link>
          ))}
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[1240px] border-t border-border px-6 py-6 sm:px-8">
        <div className="flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-faint">
          <span>© 2026 {business.name}</span>
        </div>
        <div className="pt-4 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-faint">
          Powered by{" "}
          <a
            href="https://dubcee.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-red-hot hover:underline"
          >
            dubcee.tech
          </a>
        </div>
      </footer>
    </div>
  )
}
