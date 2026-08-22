# Southern Barbecue Boys

Standalone Next.js 16 app (App Router, Tailwind 4, TypeScript, shadcn structure).
Four design concepts built from the same content and components, plus a
dated plate sale that stands on its own.

| Route             | Concept              | Look                                      |
| ----------------- | -------------------- | ----------------------------------------- |
| `/`               | Concept picker       | Side-by-side chooser                      |
| `/midnight-pit`   | Concept 2            | Black room, white type, one red light     |
| `/stamp-stencil`  | Concept 3            | White stock, black ink, red rubber stamp  |
| `/high-noon`      | Concept 4            | Concept 2 printed on white stock          |
| `/plate-sale`     | Plate sale           | The dated flyer, blue + red on warm paper |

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
| **Plate sale menu + prices**    | `lib/plate-sale.ts`                          |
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

## Plate Sale (`/plate-sale`)

A dated, one-day plate sale built from the printed flyer. It is deliberately
**not** part of the concept toggle: the other four routes are alternative
treatments of the same standing catering site, this is a different piece of
business with its own menu, cutoff and palette.

| What                                | File                                  |
| ----------------------------------- | ------------------------------------- |
| Menu, prices, date, terms, handles  | `lib/plate-sale.ts`                   |
| Side-allowance and total maths      | `lib/plate-sale-order.ts`             |
| Colours                             | `app/globals.css` → `[data-concept="platesale"]` |
| Order email                         | `app/api/plate-sale/route.ts`         |

### Turning the order form on

The form posts to `/api/plate-sale`, which relays to **Web3Forms**. One
environment variable, no DNS, no domain verification:

1. Go to <https://web3forms.com> and enter **mrjperk@gmail.com** as the
   destination. The access key is emailed to that address.
2. Put it in `.env.local` as `WEB3FORMS_ACCESS_KEY=…` for local dev.
3. Add the same variable in the Netlify UI (Site settings → Environment
   variables) for the deploy.

> **Web3Forms mails to whichever address the key was created under.** There is
> no `to` field to set. Changing the recipient means issuing a new key — not
> editing the route.

Until the key is set, the route answers `503` with a message telling the
visitor to call instead, and writes the full order to the function log so
nothing submitted during setup is lost.

The route never trusts the browser's arithmetic. It re-derives item names,
unit prices, the side allowance and the total from `lib/plate-sale.ts`; the
browser only chooses ids and quantities. A honeypot field catches scripted
posts.

### The selection language

Menu cards are toggle buttons, not checkboxes. Three states, and hover has to
be distinguishable from chosen at a glance, so they use different colours:

| State  | Edge | Ground     | Cast shadow |
| ------ | ---- | ---------- | ----------- |
| Rest   | ink  | white      | grey        |
| Hover  | blue | white      | pale blue   |
| Chosen | blue | pale blue  | **red**     |

`aria-pressed` carries the same fact to a screen reader that the colour
carries visually. The stepper is a **sibling** of the card button, never
nested — a button inside a button is invalid, and the inner one becomes
unreachable by keyboard.

### Order rules

Every plate includes `rules.includedSidesPerPlate` sides plus cornbread.
Sides past that allowance bill at `rules.extraSidePrice`. A live region above
the sides grid states the allowance as it changes, because that rule is a
relationship between two sections rather than a property of any one item.

### Checkerboard

`.checker` / `.checker-thin` in `globals.css`, one painted
`repeating-conic-gradient` rather than a grid of nodes. Square size and row
count are set by **plain CSS custom properties in those rules**, not by
Tailwind arbitrary-property classes on the element: Tailwind ships utilities
inside `@layer utilities`, and unlayered rules outrank every layer, so a
`[--check-sq:11px]` in a class list would silently lose.

## Deploy

Its own Netlify site (same pattern as `rd60` and `simplesolutions`):
`npm run build`, publish `.next`, `@netlify/plugin-nextjs`. To surface it at
`dubcee.com/southernbbqboys`, add an exact-match redirect **before** the
wildcard in the root `netlify.toml` — see the `/simplesolutions` comment there
for why the order matters.

`_concepts/` and `files.zip` are the original HTML concepts, kept for reference
and excluded from the build.
