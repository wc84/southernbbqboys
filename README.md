# Southern Barbecue Boys

Standalone Next.js 16 app (App Router, Tailwind 4, TypeScript, shadcn structure).
Two design concepts built from the same content and components.

| Route             | Concept              | Look                                      |
| ----------------- | -------------------- | ----------------------------------------- |
| `/`               | Concept picker       | Side-by-side chooser                      |
| `/midnight-pit`   | Concept 2            | Black room, white type, one red light     |
| `/stamp-stencil`  | Concept 3            | White stock, black ink, red rubber stamp  |

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where to change things

| What                            | File                                        |
| ------------------------------- | ------------------------------------------- |
| **Order-cutoff countdown date** | `lib/site-config.ts` → `orderCutoff.target` |
| Phone / email / service area    | `lib/site-config.ts` → `business`           |
| Nav + footer links              | `lib/site-config.ts`                        |
| Menu items, packages, steps     | `lib/content.ts`                            |
| Food photos                     | `lib/content.ts` → `gallery`                |
| Colours (both concepts)         | `app/globals.css`                           |

### Countdown

`orderCutoff.target` is an ISO-8601 string **with an explicit UTC offset** —
the offset is what keeps the server render and the browser render identical,
so the clock never hydrates with a mismatch.

```ts
target: "2026-09-05T18:00:00-04:00"   // -04:00 EDT (Mar–Nov), -05:00 EST (Nov–Mar)
```

When it passes, the clock swaps itself for the `closedHeadline` / `closedNote`
state automatically. No code change needed.

## Components

`components/ui/` — the four integrated components, kept close to as-delivered:

- `loader-glitch-text.tsx` — added `aberrationA` / `aberrationB` / `scanline`
  props so the chromatic split stays red + white instead of the stock red + cyan.
  Keyframes moved to `globals.css`.
- `flip-clock.tsx` — added an `xs` size (narrow phones), `showLabels`,
  `onExpire`, and `targetDate` now also accepts an ISO string or epoch ms.
  Keyframes moved to `globals.css` (no styled-jsx). Renders all-zeros on the
  server and spins up on mount, so hydration always matches.
- `great-ui-image-hover-reveal.tsx` — imports from `motion/react`; added a
  `fallback` slot so a dead image URL degrades to the branded frame.
- `menu-vertical.tsx` — as delivered, plus an `onNavigate` callback to close
  the overlay.

`components/shared/` — the pieces both concepts use, each taking a
`concept="midnight" | "stamp"` prop: `intro-loader`, `order-countdown`,
`site-nav`, `site-footer`, `food-gallery`, `marquee`, `reveal`.

### Intro loader

4-second hold, **once per browser tab** (`sessionStorage`, key `sbb:intro-seen`).
Server-renders visible so there's no flash of the page behind it, and hides
before first paint when the visitor has already seen it. Drops to ~0.9s under
`prefers-reduced-motion`. Change the duration via the `duration` prop.

## Theming

Both concepts use the **same token names**, swapped by a `data-concept`
attribute on the page wrapper — that's why one set of components serves both.
Everything is black, white, or red.

## Assets

- `public/logo.png` — original mark, for light surfaces
- `public/logo-white.png` — reversed (RGB-inverted, alpha preserved), for dark
- `app/icon.png` — favicon, generated from the reversed mark

Regenerate the derived files from `southernbbqboys_logo.png` if the mark changes.

Gallery photos are Unsplash placeholders — swap `gallery[].src` in
`lib/content.ts` for the real shoot.

## Deploy

Its own Netlify site (same pattern as `rd60` and `simplesolutions`):
`npm run build`, publish `.next`, `@netlify/plugin-nextjs`. To surface it at
`dubcee.com/southernbbqboys`, add an exact-match redirect **before** the
wildcard in the root `netlify.toml` — see the `/simplesolutions` comment there
for why the order matters.

`_concepts/` and `files.zip` are the original HTML concepts, kept for reference
and excluded from the build.
