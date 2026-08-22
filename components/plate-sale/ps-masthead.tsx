import Image from "next/image"

import {
  PSSection,
  btnGhost,
  btnRed,
} from "@/components/plate-sale/ps-primitives"
import { event, terms } from "@/lib/plate-sale"
import { asset } from "@/lib/site-config"

/**
 * The flyer's type stack, set properly.
 *
 * Three faces doing three jobs, exactly as the printed sheet does it:
 * condensed blue caps for the shop, a red script for the occasion, a
 * light serif italic for the date. The one change is hierarchy — on the
 * flyer the shop name is the largest thing in the frame, but a visitor
 * who followed a link already knows whose page this is. Here the script
 * line is set nearly as large, because "Plate Sale Menu" is the news.
 *
 * Server component. Nothing above the fold animates or hydrates, so the
 * masthead paints on the first frame.
 */
export function PSMasthead() {
  return (
    <PSSection className="pt-[132px] pb-14 sm:pt-[148px] sm:pb-20">
      <div className="mx-auto max-w-[860px] text-center">
        <div className="relative mx-auto mb-6 size-[76px] sm:size-[88px]">
          <Image
            src={asset("/logo.png")}
            alt=""
            fill
            sizes="256px"
            priority
            className="object-contain"
          />
        </div>

        <h1>
          <span className="block font-display text-[clamp(40px,10.2vw,112px)] leading-[0.84] font-bold tracking-[-0.02em] uppercase text-blue">
            Southern BBQ Boys
          </span>
          {/* Pulled up into the caps' shoulder line. A script word set in
              its own clear band reads as a subtitle; overlapped, it reads
              as part of the same lockup — which is how the flyer draws it. */}
          <span className="-mt-[0.06em] block font-script text-[clamp(38px,9vw,96px)] leading-[1.06] text-red">
            Plate Sale Menu
          </span>
        </h1>

        <p className="mt-4 font-body text-[clamp(19px,3.2vw,28px)] leading-[1.3] font-light text-blue italic">
          <time dateTime={event.dateISO}>{event.dateLabel}</time>
        </p>

        <p className="mx-auto mt-7 max-w-[440px] border-y-2 border-foreground py-4 font-grotesk text-[clamp(15px,2.4vw,18px)] leading-[1.45] font-bold text-foreground">
          {event.includedLine}
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#menu" className={btnRed}>
            Build your plate
          </a>
          <a href="#order" className={btnGhost}>
            Order form
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2.5">
          {terms.map((t) => (
            <li
              key={t}
              className="inline-flex items-center gap-2 border border-rule bg-elevated px-3 py-2 font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-faint"
            >
              <span aria-hidden className="size-[5px] shrink-0 bg-blue-mid" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </PSSection>
  )
}

export default PSMasthead
