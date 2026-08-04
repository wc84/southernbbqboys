import Image from "next/image"

import { asset, business, footerColumns } from "@/lib/site-config"

/**
 * Footer as the back of the price sheet: black rule across the top, the
 * columns ruled off from each other, and the fine print set in a solid
 * ink band at the bottom.
 */
export function HNFooter() {
  return (
    <footer className="border-t-[3px] border-foreground bg-background">
      <div className="mx-auto max-w-[1280px] px-6 pt-14 pb-0 sm:px-8">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="relative mb-5 size-[84px]">
              <Image
                src={asset("/logo.png")}
                alt={business.name}
                fill
                sizes="256px"
                className="object-contain"
              />
            </div>
            <p className="max-w-[300px] text-[15px] leading-[1.65] text-muted-foreground">
              {business.tagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2.5 border-2 border-foreground px-3 py-1.5">
              <span className="size-[7px] bg-red" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-foreground">
                {business.terms}
              </span>
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h5 className="mb-4 bg-foreground px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-background">
                {col.heading}
              </h5>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label} className="border-b border-rule">
                    <a
                      href={l.href}
                      className="block py-2.5 text-[15px] font-medium text-muted-foreground transition-colors hover:text-red"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5 className="mb-4 bg-foreground px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-background">
              Reach Us
            </h5>
            <ul>
              <li className="border-b border-rule">
                <a
                  href={business.phoneHref}
                  className="block py-2.5 text-[15px] font-medium text-muted-foreground transition-colors hover:text-red"
                >
                  {business.phone}
                </a>
              </li>
              <li className="border-b border-rule">
                <a
                  href={`mailto:${business.email}`}
                  className="block py-2.5 text-[15px] font-medium break-all text-muted-foreground transition-colors hover:text-red"
                >
                  {business.email}
                </a>
              </li>
              <li className="border-b border-rule">
                <a
                  href={business.instagram}
                  className="block py-2.5 text-[15px] font-medium text-muted-foreground transition-colors hover:text-red"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t-[3px] border-foreground bg-foreground">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-4 font-mono text-[10px] tracking-[0.2em] uppercase text-background sm:px-8">
          <span>© 2026 {business.name}</span>
          <span className="text-background/60">{business.serviceArea}</span>
          <span className="text-background/60">
            Powered by{" "}
            <a
              href="https://dubcee.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background transition-colors hover:text-red-hot hover:underline"
            >
              dubcee.tech
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default HNFooter
