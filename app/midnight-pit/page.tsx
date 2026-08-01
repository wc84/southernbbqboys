import type { Metadata } from "next"
import Image from "next/image"

import FoodGallery from "@/components/shared/food-gallery"
import IntroLoader from "@/components/shared/intro-loader"
import OrderCountdown from "@/components/shared/order-countdown"
import Reveal from "@/components/shared/reveal"
import SiteFooter from "@/components/shared/site-footer"
import SiteNav from "@/components/shared/site-nav"
import PitTelemetry from "@/components/midnight/pit-telemetry"
import { cuts, packages, steps } from "@/lib/content"
import { business } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Midnight Pit",
  description: business.tagline,
}

/* ── local primitives ─────────────────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3.5">
      <span className="h-0.5 w-8 bg-red" />
      <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-red">
        {children}
      </span>
    </div>
  )
}

function SectionHead({
  eyebrow,
  title,
  note,
  center,
}: {
  eyebrow: string
  title: React.ReactNode
  note?: string
  center?: boolean
}) {
  return (
    <div className={center ? "mx-auto max-w-[760px] text-center" : "max-w-[760px]"}>
      <div className={center ? "flex justify-center" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="font-display text-[clamp(34px,6vw,76px)] leading-[0.94] font-semibold uppercase">
        {title}
      </h2>
      {note && (
        <p className={`mt-4 max-w-[520px] text-[16px] text-muted-foreground ${center ? "mx-auto" : ""}`}>
          {note}
        </p>
      )}
    </div>
  )
}

const btnBase =
  "inline-block cursor-pointer border border-transparent px-8 py-4 text-center font-display text-[15px] tracking-[0.2em] uppercase transition-all duration-200"
const btnEmber = `${btnBase} bg-red text-white hover:shadow-[0_0_34px_color-mix(in_srgb,var(--red)_60%,transparent)]`
const btnOutline = `${btnBase} border-border text-foreground hover:border-foreground hover:bg-foreground/5`

/* ── page ─────────────────────────────────────────────────── */

export default function MidnightPitPage() {
  return (
    <div
      data-concept="midnight"
      className="grain dark min-h-dvh bg-background font-body text-[16px] leading-[1.75] font-light text-foreground"
    >
      <IntroLoader concept="midnight" />
      <SiteNav concept="midnight" />

      {/* ── HERO ─────────────────────────────────────────── */}
      <header className="relative flex min-h-dvh flex-col justify-center overflow-hidden pt-[130px]">
        <div
          className="ember-glow pointer-events-none absolute bottom-[-42%] left-1/2 h-[900px] w-[min(1400px,150vw)] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--red) 42%, transparent) 0%, color-mix(in srgb, var(--red) 16%, transparent) 26%, color-mix(in srgb, var(--red-hot) 6%, transparent) 46%, transparent 68%)",
          }}
        />

        <div className="relative z-[2] mx-auto w-full max-w-[1280px] px-6 text-center sm:px-8">
          <div className="relative mx-auto mb-10 size-[104px] opacity-90">
            <Image
              src="/logo-white.png"
              alt=""
              fill
              sizes="288px"
              priority
              className="object-contain"
            />
          </div>

          <h1 className="font-display text-[clamp(52px,10.4vw,148px)] leading-[0.86] font-bold tracking-[-0.005em] uppercase">
            <span className="font-normal text-muted-foreground">We cook</span>
            <br />
            all{" "}
            <span className="text-red [text-shadow:0_0_42px_color-mix(in_srgb,var(--red)_50%,transparent)]">
              night
            </span>
            <br />
            <span className="font-normal text-muted-foreground">so you don&rsquo;t</span>
          </h1>

          <p className="mx-auto mt-8 max-w-[500px] text-[17px] leading-[1.8] text-muted-foreground">
            Full-service barbecue catering across Tampa Bay. Fourteen hours over
            post oak, delivered hot to your door.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3.5">
            <a href="#order" className={btnEmber}>
              Build your order
            </a>
            <a href="#cuts" className={btnOutline}>
              See the cuts
            </a>
          </div>
        </div>

        <PitTelemetry />
      </header>

      {/* ── COUNTDOWN ────────────────────────────────────── */}
      <section id="countdown" className="px-6 py-[110px] sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <SectionHead
              center
              eyebrow="Order deadline"
              title={
                <>
                  The fire goes on
                  <br />
                  whether you order or not
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-14 flex justify-center">
              <OrderCountdown concept="midnight" size="lg" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CUTS ─────────────────────────────────────────── */}
      <section id="cuts" className="px-6 pb-[130px] sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <SectionHead
              eyebrow="The Menu"
              title={
                <>
                  Everything comes off
                  <br />
                  the same fire
                </>
              }
              note="Priced by the pound for custom orders. One pound feeds three to four guests."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-16 border-t border-border">
              {cuts.map((cut, i) => (
                <div
                  key={cut.name}
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border px-3 py-6 transition-[padding,background] duration-300 hover:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--red)_8%,transparent),transparent_60%)] hover:pl-6 sm:grid-cols-[60px_1fr_auto] sm:gap-6"
                >
                  <div className="hidden font-mono text-[11px] tracking-[0.1em] text-faint sm:block">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-display text-[26px] leading-[1.1] font-medium uppercase transition-colors duration-300 group-hover:text-red-hot sm:text-[29px]">
                      {cut.name}
                      {cut.tag && (
                        <span className="ml-2.5 inline-block bg-red px-1.5 py-0.5 align-middle font-mono text-[9px] font-semibold tracking-[0.14em] text-white">
                          {cut.tag}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 max-w-[620px] text-[14.5px] text-muted-foreground">
                      {cut.desc}
                    </p>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <div className="font-mono text-[16px] text-foreground">
                      {cut.price}
                    </div>
                    <div className="mt-1 font-mono text-[9px] tracking-[0.2em] uppercase text-faint">
                      {cut.unit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PACKAGES ─────────────────────────────────────── */}
      <div className="border-y border-border bg-surface">
        <section id="packages" className="px-6 py-[130px] sm:px-8">
          <div className="mx-auto max-w-[1280px]">
            <Reveal>
              <SectionHead
                eyebrow="Packages"
                title="Priced by the guest"
                note="Delivery, setup, serving ware, and pickup are included in every package."
              />
            </Reveal>

            <div className="mt-16 grid gap-5 lg:grid-cols-3">
              {packages.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.08}>
                  <div
                    className={`relative flex h-full flex-col border bg-surface-2 px-8 pt-11 pb-9 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 ${
                      p.featured
                        ? "border-[color-mix(in_srgb,var(--red)_50%,transparent)] shadow-[0_0_0_1px_color-mix(in_srgb,var(--red)_20%,transparent),0_22px_60px_-30px_color-mix(in_srgb,var(--red)_70%,transparent)]"
                        : "border-border hover:border-elevated"
                    }`}
                  >
                    {p.featured && (
                      <>
                        <span
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--red) 14%, transparent), transparent 62%)",
                          }}
                        />
                        <span className="absolute -top-px right-5 bg-red px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] uppercase text-white">
                          {p.flag}
                        </span>
                      </>
                    )}

                    <h3 className="relative font-display text-[32px] font-semibold uppercase">
                      {p.name}
                    </h3>
                    <div className="relative mt-2 mb-7 font-mono text-[10px] tracking-[0.2em] uppercase text-faint">
                      {p.audience}
                    </div>

                    <div
                      className={`relative font-display text-[70px] leading-none font-normal ${
                        p.featured ? "text-red-hot" : ""
                      }`}
                    >
                      <sup className="align-super text-[24px] text-muted-foreground">
                        $
                      </sup>
                      {p.price}
                    </div>
                    <div className="relative mt-2.5 mb-7 font-mono text-[10px] tracking-[0.2em] uppercase text-faint">
                      {p.per}
                    </div>

                    <ul className="relative mb-8 flex-1 list-none">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className="relative border-b border-border py-2.5 pl-5 text-[14.5px] text-muted-foreground"
                        >
                          <span className="absolute top-[19px] left-0 h-px w-1.5 bg-red" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#order"
                      className={`relative ${p.featured ? btnEmber : btnOutline}`}
                    >
                      Select
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── GALLERY ──────────────────────────────────────── */}
      <section id="gallery" className="px-6 py-[130px] sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <SectionHead
              eyebrow="Gallery"
              title="Straight off the fire"
              note="Move your cursor across a frame — colour wipes in from whichever edge you came from."
            />
          </Reveal>
          <div className="mt-16">
            <FoodGallery concept="midnight" />
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section id="how" className="px-6 pb-[130px] sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <SectionHead eyebrow="Ordering" title="Four steps, ten minutes" />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <div key={s.n} className="bg-background px-7 pt-8 pb-10">
                  <div className="mb-3.5 font-display text-[44px] leading-none font-bold text-border">
                    {s.n}
                  </div>
                  <h4 className="mb-2.5 font-display text-[20px] font-medium uppercase">
                    {s.title}
                  </h4>
                  <p className="text-[14px] leading-[1.7] text-muted-foreground">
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
        className="relative overflow-hidden px-6 py-[150px] text-center sm:px-8"
      >
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-[620px] w-[min(1100px,130vw)] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(ellipse at center, color-mix(in srgb, var(--red) 22%, transparent), transparent 66%)",
          }}
        />
        <div className="relative mx-auto max-w-[1280px]">
          <Reveal>
            <div className="flex justify-center">
              <Eyebrow>Book the pit</Eyebrow>
            </div>
            <h2 className="font-display text-[clamp(40px,7vw,88px)] leading-[0.94] font-semibold uppercase">
              The fire is already lit
            </h2>
            <p className="mx-auto mt-5 mb-10 max-w-[500px] text-muted-foreground">
              Spring and fall dates fill three to four weeks out. Check yours
              before you plan around it.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <a href="#" className={btnEmber}>
                Start your order
              </a>
              <a href={business.phoneHref} className={btnOutline}>
                Call the pit
              </a>
            </div>
            <div className="mt-9 font-mono text-[10px] tracking-[0.2em] uppercase text-faint">
              {business.terms} · {business.serviceArea}
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter concept="midnight" />
    </div>
  )
}
