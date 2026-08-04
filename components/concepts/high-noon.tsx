import Image from "next/image"

import HNCountdown from "@/components/high-noon/hn-countdown"
import HNFooter from "@/components/high-noon/hn-footer"
import HNGallery from "@/components/high-noon/hn-gallery"
import HNIntro from "@/components/high-noon/hn-intro"
import HNNav from "@/components/high-noon/hn-nav"
import HNTelemetry from "@/components/high-noon/hn-telemetry"
import Marquee from "@/components/shared/marquee"
import Reveal from "@/components/shared/reveal"
import { cuts, packages, steps } from "@/lib/content"
import { cutGroups, hero, sections } from "@/lib/high-noon-content"
import { asset, business } from "@/lib/site-config"

/* ── local primitives ─────────────────────────────────────────
   The system: black mass. Heavy display type, 2px ink rules,
   solid black bars, hard cast shadows, red only ever as a solid
   fill or a drawn edge. No soft gradients, no grey text — those
   are the two things that make a white page float.             */

const btnBase =
  "inline-block cursor-pointer border-2 px-7 py-4 text-center font-mono text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-150"
const btnRed = `${btnBase} border-red bg-red text-white hover:border-red-deep hover:bg-red-deep`
const btnInk = `${btnBase} border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background`

function Section({
  id,
  className = "",
  children,
}: {
  id?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`px-6 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-[1280px]">{children}</div>
    </section>
  )
}

/** Heading over a 3px rule, with the note set in ink beside it. */
function SectionHead({ title, note }: { title: string; note?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b-[3px] border-foreground pb-5">
      <h2 className="font-display text-[clamp(34px,5.6vw,72px)] leading-[0.9] font-bold tracking-[-0.015em] uppercase text-foreground">
        {title}
      </h2>
      {note && (
        <p className="max-w-[400px] text-[15px] leading-[1.6] font-medium text-muted-foreground md:text-right">
          {note}
        </p>
      )}
    </div>
  )
}

/* ── page ─────────────────────────────────────────────────────── */

export default function HighNoon({
  /**
   * Set on the direct /high-noon route, which renders this concept on its
   * own rather than through PitSwitch. The toggle reads its state from the
   * switch, so without one it would show the wrong icon and do nothing.
   */
  standalone = false,
}: {
  standalone?: boolean
} = {}) {
  const pit = cuts.filter((c) => c.group === "pit")
  const kitchen = cuts.filter((c) => c.group === "kitchen")
  const rowsFor = (key: "pit" | "kitchen") => (key === "pit" ? pit : kitchen)

  return (
    <div
      data-concept="highnoon"
      className="min-h-dvh bg-background font-grotesk text-[16px] leading-[1.7] text-foreground"
    >
      <HNIntro />
      <HNNav showToggle={!standalone} />

      {/* ── HERO ─────────────────────────────────────────── */}
      <header className="dotgrid relative overflow-hidden border-b-[3px] border-foreground px-6 pt-[128px] pb-16 sm:px-8">
        <div className="relative mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-[900px] text-center">
            {/* Centred badge-and-headline stack, straight out of Midnight. */}
            <div className="relative mx-auto mb-7 size-[92px]">
              <Image
                src={asset("/logo.png")}
                alt=""
                fill
                sizes="256px"
                priority
                className="object-contain"
              />
            </div>

            <div className="mb-7 inline-flex items-center gap-2.5 border-2 border-foreground bg-background px-3.5 py-2">
              <span className="size-[7px] bg-red" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-foreground">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-[clamp(44px,8vw,124px)] leading-[0.86] font-bold tracking-[-0.02em] uppercase text-foreground">
              {hero.line1}
              <br />
              {hero.line2a}
              <span className="text-red">{hero.line2b}</span>
            </h1>

            <p className="mx-auto mt-7 max-w-[520px] text-[17px] leading-[1.7] font-medium text-muted-foreground">
              {hero.body}
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="#order" className={btnRed}>
                Build your order
              </a>
              <a href="#cuts" className={btnInk}>
                See the price sheet
              </a>
            </div>
          </div>

          {/* Midnight's live pit strip, printed. */}
          <div className="mt-16">
            <HNTelemetry />
          </div>
        </div>
      </header>

      <Marquee concept="stamp" />

      {/* ── LAST CALL ────────────────────────────────────── */}
      <Section id="countdown" className="py-[100px]">
        <Reveal>
          <SectionHead {...sections.countdown} />
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-12 flex justify-center">
            <div className="w-full max-w-[820px]">
              <HNCountdown />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ── PRICE SHEET ──────────────────────────────────── */}
      <Section id="cuts" className="pb-[100px]">
        <Reveal>
          <SectionHead {...sections.cuts} />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-x-12">
            {cutGroups.map((group) => (
              <div key={group.key}>
                <div className="flex items-center justify-between border-2 border-foreground bg-foreground px-4 py-2.5">
                  <h3 className="font-display text-[17px] tracking-[0.14em] uppercase text-background">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-background/60">
                    {group.no}
                  </span>
                </div>

                {/* Numbered rows, Midnight's rhythm — the index column is
                    what makes this read as a list rather than a table. */}
                <div className="border-x-2 border-b-2 border-foreground">
                  {rowsFor(group.key).map((row, i) => (
                    <div
                      key={row.name}
                      className="grid grid-cols-[34px_1fr_auto] items-baseline gap-3 border-b border-rule px-3.5 py-4 transition-colors duration-150 last:border-b-0 hover:bg-surface"
                    >
                      <span className="font-mono text-[11px] font-semibold tracking-[0.1em] tabular-nums text-red">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <div className="font-display text-[21px] leading-[1.1] tracking-[0.02em] uppercase text-foreground">
                          {row.name}
                          {row.tag && (
                            <span className="ml-2 inline-block bg-red px-1.5 py-0.5 align-[3px] font-mono text-[9px] font-semibold tracking-[0.14em] text-white uppercase">
                              {row.tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[14px] leading-[1.55] font-medium text-muted-foreground">
                          {row.desc}
                        </p>
                      </div>

                      <div className="text-right whitespace-nowrap">
                        <div className="font-display text-[24px] leading-none font-bold text-foreground">
                          {row.price}
                        </div>
                        <div className="mt-1 font-mono text-[9px] tracking-[0.16em] uppercase text-faint">
                          {row.unit}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* ── PACKAGES ─────────────────────────────────────── */}
      <div className="border-y-[3px] border-foreground bg-surface">
        <Section id="packages" className="py-[100px]">
          <Reveal>
            <SectionHead {...sections.packages} />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div
                  className={`flex h-full flex-col border-2 border-foreground bg-background transition-[transform,box-shadow] duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] ${
                    p.featured
                      ? "cast-red hover:shadow-[10px_10px_0_var(--red)]"
                      : "hover:shadow-[7px_7px_0_var(--foreground)]"
                  }`}
                >
                  <div
                    className={`flex items-center justify-between px-4 py-2.5 ${
                      p.featured ? "bg-red" : "bg-foreground"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-white">
                      {p.flag ?? p.name}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/60">
                      {p.no}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-6 pt-7 pb-6">
                    <h3 className="font-display text-[30px] leading-[0.98] font-bold uppercase text-foreground">
                      {p.name}
                    </h3>
                    <div className="mt-1.5 mb-6 font-mono text-[10px] tracking-[0.16em] uppercase text-faint">
                      {p.audience}
                    </div>

                    <div
                      className={`font-display text-[64px] leading-[0.82] font-bold tracking-[-0.02em] ${
                        p.featured ? "text-red" : "text-foreground"
                      }`}
                    >
                      <sup className="align-super font-mono text-[19px] font-semibold">
                        $
                      </sup>
                      {p.price}
                    </div>
                    <div className="mt-2.5 mb-6 font-mono text-[10px] tracking-[0.18em] uppercase text-faint">
                      {p.per}
                    </div>

                    <ul className="mb-7 flex-1 list-none border-t-2 border-foreground">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className="flex gap-2.5 border-b border-rule py-2.5 text-[14.5px] leading-[1.5] font-medium text-muted-foreground"
                        >
                          <span className="mt-[7px] size-[6px] shrink-0 bg-red" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a href="#order" className={p.featured ? btnRed : btnInk}>
                      Select
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>

      {/* ── GALLERY ──────────────────────────────────────── */}
      <Section id="gallery" className="py-[100px]">
        <Reveal>
          <SectionHead {...sections.gallery} />
        </Reveal>
        <div className="mt-12">
          <HNGallery />
        </div>
      </Section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <Section id="how" className="pb-[100px]">
        <Reveal>
          <SectionHead {...sections.how} />
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-12 grid border-2 border-foreground md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className={`px-6 pt-7 pb-8 ${
                  i < steps.length - 1 ? "lg:border-r-2 lg:border-foreground" : ""
                } ${i < 2 ? "border-b-2 border-foreground lg:border-b-0" : ""} ${
                  i % 2 === 0 ? "md:border-r-2 md:border-foreground" : ""
                } ${i === 2 ? "border-b-2 border-foreground md:border-b-0" : ""}`}
              >
                <div className="mb-3 font-display text-[46px] leading-none font-bold text-red">
                  {s.n}
                </div>
                <h4 className="mb-2 font-display text-[20px] tracking-[0.03em] uppercase text-foreground">
                  {s.title}
                </h4>
                <p className="text-[14.5px] leading-[1.6] font-medium text-muted-foreground">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* ── ORDER ────────────────────────────────────────── */}
      <section
        id="order"
        className="relative overflow-hidden border-y-[3px] border-foreground bg-foreground px-6 py-[110px] text-center text-background sm:px-8"
      >
        {/* Sun at its highest — dead centre, hard edge, no bloom. */}
        <div
          aria-hidden
          className="sun-ring pointer-events-none absolute top-1/2 left-1/2 size-[min(500px,80vw)] -translate-x-1/2 -translate-y-1/2 [--sun-ring-w:16px]"
        />
        <div
          aria-hidden
          className="stripe-red pointer-events-none absolute inset-x-0 top-0 h-4"
        />

        <div className="relative mx-auto max-w-[1280px]">
          <Reveal>
            <h2 className="font-display text-[clamp(38px,7vw,92px)] leading-[0.88] font-bold tracking-[-0.02em] uppercase">
              {sections.order.title}
            </h2>
            <p className="mx-auto mt-5 mb-9 max-w-[480px] text-[16px] leading-[1.65] font-medium text-background/75">
              {sections.order.note}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="#" className={btnRed}>
                Start your order
              </a>
              <a
                href={business.phoneHref}
                className={`${btnBase} border-background bg-transparent text-background hover:bg-background hover:text-foreground`}
              >
                Call the pit
              </a>
            </div>
            <div className="mt-9 font-mono text-[10px] tracking-[0.2em] uppercase text-background/55">
              {business.terms} · {business.serviceArea}
            </div>
          </Reveal>
        </div>
      </section>

      <HNFooter />
    </div>
  )
}
