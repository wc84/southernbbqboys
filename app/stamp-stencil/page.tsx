import type { Metadata } from "next"

import FoodGallery from "@/components/shared/food-gallery"
import IntroLoader from "@/components/shared/intro-loader"
import Marquee from "@/components/shared/marquee"
import OrderCountdown from "@/components/shared/order-countdown"
import Reveal from "@/components/shared/reveal"
import SiteFooter from "@/components/shared/site-footer"
import SiteNav from "@/components/shared/site-nav"
import { cuts, packages, steps } from "@/lib/content"
import { business } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Stamp & Stencil",
  description: business.tagline,
}

/* ── local primitives ─────────────────────────────────────── */

const btnBase =
  "inline-block cursor-pointer border-2 px-7 py-4 text-center font-mono text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-150"
const btnRed = `${btnBase} border-red bg-red text-white hover:border-red-deep hover:bg-red-deep`
const btnOut = `${btnBase} border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background`

function SectionHead({ title, note }: { title: string; note?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-10 border-b-[3px] border-foreground pb-5.5">
      <h2 className="font-slab text-[clamp(30px,4.6vw,56px)] leading-none tracking-[-0.01em] uppercase">
        {title}
      </h2>
      {note && (
        <p className="max-w-[360px] text-[14.5px] text-muted-foreground md:text-right">
          {note}
        </p>
      )}
    </div>
  )
}

function TicketLine({
  label,
  value,
  strong,
}: {
  label: string
  value: string
  strong?: boolean
}) {
  return (
    <div className="flex justify-between gap-3.5 py-2 font-mono text-[12.5px] text-muted-foreground">
      <span className={strong ? "font-medium text-foreground" : undefined}>
        {label}
      </span>
      <span className="-translate-y-1 flex-1 border-b border-dotted border-rule" />
      <span>{value}</span>
    </div>
  )
}

function OrderTicket() {
  return (
    <div className="relative border-2 border-foreground bg-surface shadow-[8px_8px_0_var(--foreground)]">
      <div className="flex items-center justify-between bg-foreground px-5.5 py-3.5 text-background">
        <b className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase">
          Order No. 1147
        </b>
        <span className="font-mono text-[10px] tracking-[0.14em] text-background/60">
          SAT · 05 SEP
        </span>
      </div>

      <div className="px-5.5 pt-6 pb-2">
        <TicketLine label="The Pit Boss" value="× 60 guests" strong />
        <TicketLine label="Brisket, ribs, pulled pork" value="incl." />
        <TicketLine label="Mac, collards, vinegar slaw" value="incl." />
        <TicketLine label="Extra rack, St. Louis ribs" value="$32.00" />
        <TicketLine label="Delivery · Brandon, FL" value="$0.00" />

        {/* Perforation. The band is padded out so the BOOKED stamp lands on
            clear paper instead of across the line items. */}
        <div className="relative my-9 h-0 border-t-2 border-dashed border-rule">
          <span className="absolute -top-[11px] -left-[13px] size-5 rounded-full border-2 border-foreground bg-background [clip-path:inset(0_0_0_50%)]" />
          <span className="absolute -top-[11px] -right-[13px] size-5 rounded-full border-2 border-foreground bg-background [clip-path:inset(0_50%_0_0)]" />

          <div className="pointer-events-none absolute -top-[27px] right-2 rotate-[-11deg] border-[3px] border-red bg-background/70 px-4 py-2 text-red opacity-90 sm:-right-7">
            <span className="block font-mono text-[15px] leading-none font-semibold tracking-[0.22em] uppercase">
              Booked
            </span>
            <small className="mt-1 block text-center font-mono text-[8px] leading-none tracking-[0.16em] uppercase opacity-85">
              72 hr notice
            </small>
          </div>
        </div>

        <TicketLine label="Subtotal" value="$2,072.00" />
        <TicketLine label="Tax" value="$145.04" />
      </div>

      <div className="flex items-end justify-between px-5.5 pt-1.5 pb-6">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-faint">
          Total due
        </span>
        <span className="font-slab text-[44px] leading-[0.9]">$2,217</span>
      </div>

      <div className="flex items-center justify-between gap-3.5 border-t-2 border-foreground px-5.5 py-4 font-mono text-[9px] tracking-[0.2em] uppercase text-faint">
        <span>Paid in full · card</span>
        <span>Setup 4:00 PM</span>
      </div>
    </div>
  )
}

/* ── page ─────────────────────────────────────────────────── */

export default function StampStencilPage() {
  const pit = cuts.filter((c) => c.group === "pit")
  const kitchen = cuts.filter((c) => c.group === "kitchen")

  return (
    <div
      data-concept="stamp"
      className="min-h-dvh bg-background font-grotesk text-[16px] leading-[1.7] text-foreground"
    >
      <IntroLoader concept="stamp" />
      <SiteNav concept="stamp" />

      {/* ── HERO ─────────────────────────────────────────── */}
      <header className="dotgrid px-6 pt-[132px] pb-[90px] sm:px-8">
        <div className="mx-auto grid max-w-[1240px] items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-6.5 inline-flex items-center gap-2.5 border-[1.5px] border-foreground px-3 py-1.5">
              <span className="size-[7px] bg-red" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
                Est. Tampa Bay · Catering Only
              </span>
            </div>

            <h1 className="font-slab text-[clamp(42px,6.6vw,92px)] leading-[0.94] tracking-[-0.015em] uppercase">
              Order the
              <br />
              <span className="text-red">whole</span>{" "}
              <span className="text-outline">pit</span>
              <br />
              online.
            </h1>

            <p className="mt-6.5 max-w-[460px] text-[17px] leading-[1.75] text-muted-foreground">
              Pick your meats, count your chairs, pay by card. We haul the
              smoker, the chafers, and fourteen hours of post oak brisket
              straight to your address.
            </p>

            <div className="mt-8.5 flex flex-wrap gap-3">
              <a href="#order" className={btnRed}>
                Build your order
              </a>
              <a href="#cuts" className={btnOut}>
                See the price sheet
              </a>
            </div>
          </div>

          <OrderTicket />
        </div>
      </header>

      <Marquee concept="stamp" />

      {/* ── COUNTDOWN ────────────────────────────────────── */}
      <section id="countdown" className="px-6 py-[110px] sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SectionHead
              title="Last Call"
              note="The books close at the time on the clock. After that the next available date moves out a week."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-14 flex justify-center">
              <OrderCountdown concept="stamp" size="lg" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PRICE SHEET ──────────────────────────────────── */}
      <section id="cuts" className="px-6 pb-[110px] sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SectionHead
              title="The Price Sheet"
              note="Building a custom order? Everything is sold by the pound, the rack, or the half pan. One pound feeds three to four."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-14 grid gap-11 md:grid-cols-2 md:gap-x-14 md:gap-y-0">
              {[
                { heading: "Off the Pit", rows: pit },
                { heading: "Out of the Kitchen", rows: kitchen },
              ].map((col) => (
                <div key={col.heading}>
                  <h3 className="mb-1.5 bg-foreground px-3.5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-background">
                    {col.heading}
                  </h3>
                  {col.rows.map((row) => (
                    <div
                      key={row.name}
                      className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-rule px-3.5 py-4 transition-colors duration-200 hover:bg-surface-2"
                    >
                      <div>
                        <div className="font-grotesk text-[17px] font-semibold tracking-[-0.01em]">
                          {row.name}
                          {row.tag && (
                            <span className="ml-2 inline-block bg-red px-1.5 py-0.5 align-[2px] font-mono text-[9px] font-semibold tracking-[0.14em] text-white uppercase">
                              {row.tag}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-[13.5px] leading-[1.6] text-muted-foreground">
                          {row.desc}
                        </div>
                      </div>
                      <div className="text-right font-mono text-[14px] font-semibold whitespace-nowrap">
                        {row.price}
                        <span className="mt-0.5 block text-[9px] font-normal tracking-[0.16em] uppercase text-faint">
                          {row.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PACKAGES ─────────────────────────────────────── */}
      <div className="border-y-[3px] border-foreground bg-surface-2">
        <section id="packages" className="px-6 py-[110px] sm:px-8">
          <div className="mx-auto max-w-[1240px]">
            <Reveal>
              <SectionHead
                title="Three Ways to Book"
                note="Delivery, setup, serving ware, and pickup are included in every package below."
              />
            </Reveal>

            <div className="mt-14 grid gap-6.5 lg:grid-cols-3">
              {packages.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.08}>
                  <div
                    className={`group flex h-full flex-col border-2 border-foreground bg-surface transition-[transform,box-shadow] duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] ${
                      p.featured
                        ? "shadow-[7px_7px_0_var(--red)] hover:shadow-[10px_10px_0_var(--red)]"
                        : "hover:shadow-[7px_7px_0_var(--foreground)]"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between px-5 py-3 text-background ${
                        p.featured ? "bg-red" : "bg-foreground"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-white">
                        {p.flag ?? p.name}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-white/60">
                        {p.no}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-6 pt-7 pb-6.5">
                      <h3 className="mb-1.5 font-slab text-[27px] leading-[1.05] uppercase">
                        {p.name}
                      </h3>
                      <div className="mb-6 font-mono text-[10px] tracking-[0.16em] uppercase text-faint">
                        {p.audience}
                      </div>

                      <div
                        className={`font-slab text-[60px] leading-[0.9] ${p.featured ? "text-red" : ""}`}
                      >
                        <sup className="align-super text-[22px]">$</sup>
                        {p.price}
                      </div>
                      <div className="mt-2 mb-6 font-mono text-[10px] tracking-[0.18em] uppercase text-faint">
                        {p.per}
                      </div>

                      <ul className="mb-6.5 flex-1 list-none border-t border-rule">
                        {p.features.map((f) => (
                          <li
                            key={f}
                            className="flex gap-2.5 border-b border-rule py-2.5 text-[14px] text-muted-foreground"
                          >
                            <span className="text-[12px] font-bold text-red">
                              ✓
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <a href="#order" className={p.featured ? btnRed : btnOut}>
                        Select
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── GALLERY ──────────────────────────────────────── */}
      <section id="gallery" className="px-6 py-[110px] sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SectionHead
              title="Proof of Work"
              note="Run your cursor over a print — it develops into full colour from the edge you entered."
            />
          </Reveal>
          <div className="mt-14">
            <FoodGallery concept="stamp" />
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section id="how" className="px-6 pb-[110px] sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SectionHead
              title="How It Works"
              note="Ten minutes from first click to a locked date."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-14 grid border-2 border-foreground md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <div
                  key={s.n}
                  className={`px-6 pt-7.5 pb-8 ${
                    i < steps.length - 1
                      ? "border-b-2 border-foreground md:border-b-0 lg:border-r-2"
                      : ""
                  } ${i === 0 ? "md:border-r-2 md:border-foreground" : ""} ${
                    i === 1 ? "md:border-b-2 md:border-foreground lg:border-b-0" : ""
                  } ${i === 2 ? "md:border-r-2 md:border-foreground" : ""}`}
                >
                  <div className="mb-3 font-slab text-[34px] leading-none text-red">
                    {s.n}
                  </div>
                  <h4 className="mb-2 font-grotesk text-[17px] font-bold uppercase">
                    {s.title}
                  </h4>
                  <p className="text-[14px] leading-[1.65] text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── ORDER ────────────────────────────────────────── */}
      <section
        id="order"
        className="relative overflow-hidden bg-foreground px-6 py-[120px] text-center text-background sm:px-8"
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 size-[min(460px,80vw)] -translate-x-1/2 -translate-y-1/2 rotate-[-16deg] rounded-full border-8 border-[color-mix(in_srgb,var(--red)_35%,transparent)]" />
        <div className="relative mx-auto max-w-[1240px]">
          <Reveal>
            <h2 className="font-slab text-[clamp(34px,6vw,74px)] leading-none uppercase">
              Get on the Calendar
            </h2>
            <p className="mx-auto mt-5 mb-9 max-w-[470px] text-[16px] text-background/60">
              Spring and fall dates fill three to four weeks out. Check yours
              before you plan around it.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="#" className={btnRed}>
                Start your order
              </a>
              <a
                href={business.phoneHref}
                className={`${btnBase} border-background/25 bg-transparent text-background hover:border-background hover:bg-background hover:text-foreground`}
              >
                Call the pit
              </a>
            </div>
            <div className="mt-8 font-mono text-[10px] tracking-[0.2em] uppercase text-background/40">
              {business.terms} · {business.serviceArea}
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter concept="stamp" />
    </div>
  )
}
