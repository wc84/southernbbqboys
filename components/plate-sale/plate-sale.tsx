import PSCountdown from "@/components/plate-sale/ps-countdown"
import PSFooter from "@/components/plate-sale/ps-footer"
import PSMasthead from "@/components/plate-sale/ps-masthead"
import PSNav from "@/components/plate-sale/ps-nav"
import PSOrder from "@/components/plate-sale/ps-order"
import { PSChecker, PSSection } from "@/components/plate-sale/ps-primitives"
import Reveal from "@/components/shared/reveal"

/**
 * The whole plate sale page.
 *
 * Lives here rather than inside the route file because two routes render
 * it: `/plate-sale` for local review, and `/` on the deploy that sets
 * NEXT_PUBLIC_SITE=plate-sale, which is what puts it at dubcee.com/sbb
 * rather than dubcee.com/sbb/plate-sale.
 *
 * `data-concept="platesale"` is the only thing the token layer needs to
 * swap the entire palette — see app/globals.css.
 */
export function PlateSale() {
  return (
    <div
      data-concept="platesale"
      className="min-h-dvh bg-background font-grotesk text-[16px] leading-[1.7] text-foreground"
    >
      <PSNav />

      <main>
        <PSMasthead />

        <PSSection className="pb-16 sm:pb-20">
          <Reveal className="mx-auto max-w-[820px]">
            <PSCountdown />
          </Reveal>
        </PSSection>

        <PSChecker />

        {/* Menu, order form and the pinned total — one client island. */}
        <PSOrder />
      </main>

      <PSFooter />
    </div>
  )
}

export default PlateSale
