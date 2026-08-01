"use client"

import ImageHoverReveal from "@/components/ui/great-ui-image-hover-reveal"
import { Reveal } from "@/components/shared/reveal"
import { gallery } from "@/lib/content"
import { cn } from "@/lib/utils"

type FoodGalleryProps = {
  concept: "midnight" | "stamp"
}

/**
 * Food photography grid. Every tile sits grayscale until the pointer
 * crosses it, then full colour wipes in from whichever edge the pointer
 * entered — so the page holds black/white/red until a visitor touches it.
 */
export function FoodGallery({ concept }: FoodGalleryProps) {
  const isDark = concept === "midnight"

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {gallery.map((shot, i) => (
        <Reveal key={shot.src} delay={(i % 3) * 0.08}>
          <figure className="group/tile">
            <ImageHoverReveal
              variant="directional"
              src={shot.src}
              alt={shot.alt}
              fallback={
                <div
                  className={cn(
                    "flex h-full w-full items-center justify-center p-6 text-center",
                    isDark
                      ? "bg-surface-2"
                      : "bg-[repeating-linear-gradient(45deg,var(--surface-2)_0_9px,var(--surface)_9px_18px)]",
                  )}
                >
                  <span className="font-mono text-[10px] leading-[2] tracking-[0.18em] uppercase text-muted-foreground">
                    <b className="block font-semibold tracking-[0.22em] text-foreground">
                      {shot.frame}
                    </b>
                    {shot.caption}
                  </span>
                </div>
              }
              className={cn(
                "aspect-[4/5] w-full transition-shadow duration-300",
                isDark
                  ? "border border-border bg-surface-2 group-hover/tile:shadow-[0_0_0_1px_color-mix(in_srgb,var(--red)_50%,transparent),0_24px_60px_-34px_color-mix(in_srgb,var(--red)_80%,transparent)]"
                  : "border-2 border-foreground bg-surface-2 group-hover/tile:shadow-[7px_7px_0_var(--red)]",
              )}
            />
            <figcaption
              className={cn(
                "mt-3 flex items-baseline justify-between gap-3",
                isDark ? "border-t border-border pt-3" : "border-t-2 border-foreground pt-3",
              )}
            >
              <span
                className={cn(
                  "uppercase",
                  isDark
                    ? "font-display text-[15px] tracking-[0.06em] text-foreground"
                    : "font-grotesk text-[14px] font-bold tracking-[0.02em] text-foreground",
                )}
              >
                {shot.caption}
              </span>
              <span className="shrink-0 font-mono text-[9px] tracking-[0.2em] uppercase text-muted-foreground">
                {shot.frame}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}

export default FoodGallery
