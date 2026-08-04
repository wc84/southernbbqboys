"use client"

import Reveal from "@/components/shared/reveal"
import ImageHoverReveal from "@/components/ui/great-ui-image-hover-reveal"
import { gallery } from "@/lib/content"

/**
 * Contact sheet.
 *
 * Every frame is a physical print: 2px rule, black caption bar, and a hard
 * red cast that snaps out on hover as the tile lifts. Colour still wipes
 * in from the edge the cursor entered, so the page holds black / white /
 * red until a visitor touches it.
 */
export function HNGallery() {
  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {gallery.map((shot, i) => (
        <Reveal key={shot.src} delay={(i % 3) * 0.07}>
          <figure className="group/tile border-2 border-foreground bg-background transition-[transform,box-shadow] duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0_var(--red)]">
            <div className="flex items-center justify-between border-b-2 border-foreground bg-foreground px-3.5 py-2">
              <span className="font-mono text-[9px] font-semibold tracking-[0.2em] uppercase text-background">
                {shot.frame}
              </span>
              <span className="size-[6px] bg-red" />
            </div>

            <ImageHoverReveal
              variant="directional"
              src={shot.src}
              alt={shot.alt}
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-surface p-6 text-center">
                  <span className="font-mono text-[10px] leading-[2] tracking-[0.18em] uppercase text-faint">
                    <b className="block font-semibold tracking-[0.22em] text-foreground">
                      {shot.frame}
                    </b>
                    {shot.caption}
                  </span>
                </div>
              }
              className="aspect-[4/5] w-full bg-surface"
            />

            <figcaption className="border-t-2 border-foreground px-3.5 py-3">
              <span className="font-display text-[16px] tracking-[0.03em] uppercase text-foreground">
                {shot.caption}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}

export default HNGallery
