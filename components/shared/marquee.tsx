import { marqueeItems } from "@/lib/content"
import { cn } from "@/lib/utils"

export function Marquee({ concept }: { concept: "midnight" | "stamp" }) {
  const isDark = concept === "midnight"
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <div
      className={cn(
        "overflow-hidden py-4",
        isDark
          ? "border-y border-border bg-surface"
          : "border-y-2 border-foreground bg-foreground",
      )}
    >
      <div className="marquee-track flex w-max whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={cn(
              "inline-flex items-center gap-6 px-6 font-mono text-[11px] font-medium tracking-[0.24em] uppercase",
              isDark ? "text-foreground" : "text-background",
            )}
          >
            {item}
            <span className="size-1.5 shrink-0 bg-red" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
