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
| Order email body                    | `lib/plate-sale-order.ts` → `formatOrderText` |

### Turning the order form on

The form posts **straight from the browser** to Web3Forms. One environment
variable, no DNS, no domain verification:

1. Go to <https://web3forms.com> and enter the destination inbox. The access
   key is emailed to that address. (Currently **wonchoe84@gmail.com**.)
2. `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=…` in `.env.local` for local dev, and
   the same variable on the Netlify site.

> **The key is public on purpose.** Web3Forms refuses server-side calls on
> the free plan — *"use our API in client side … Pro plan is required"* — so
> a route handler relaying the submission returns 403. There used to be one
> here; it was deleted because it cannot work. The key only names the
> destination inbox, and Web3Forms filters spam on top of the form's own
> honeypot.

> **Web3Forms mails to whichever address created the key.** There is no `to`
> field. Changing the recipient means issuing a new key, not editing code.

Without the key the form tells the visitor to text instead, and the TEXT
button in the footer opens their messaging app to the number in
`textLine` (`lib/plate-sale.ts`).

The email body is built by `formatOrderText` in `lib/plate-sale-order.ts`,
beside the pricing maths, so the email can never disagree with the totals
the visitor saw on screen.

### The selection language

Menu cards are toggle buttons, not checkboxes. Three states, and hover has to
be distinguishable from chosen at a glance, so they use different colours:

| State  | Edge     | Ground    | Cast shadow |
| ------ | -------- | --------- | ----------- |
| Rest   | ink      | white     | grey        |
| Hover  | ink kept | white     | **red**     |
| Chosen | blue     | pale blue | **red**     |

The page splits the palette by job: **red is interaction** — every hover
fill, every shadow a control throws, the prices — and **blue is state**, so
only a card you have actually chosen wears blue. The edge stays ink on
hover; turning it red merged it into the red ADD block and the red shadow,
and the card lost its outline exactly when it should feel most solid.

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

`.checker` / `.checker-strip` in `globals.css`, one painted
`repeating-conic-gradient` rather than a grid of nodes. Square size and row
count are set by **plain CSS custom properties in those rules**, not by
Tailwind arbitrary-property classes on the element: Tailwind ships utilities
inside `@layer utilities`, and unlayered rules outrank every layer, so a
`[--check-sq:11px]` in a class list would silently lose.

**Every `--check-sq` must be a multiple of 4.** Windows commonly runs at 125%
display scaling, and a square size that is not a multiple of 4 lands on a
half device-pixel there (10px × 1.25 = 12.5). The browser resamples the
tile, shaving the top row and fringing every edge — correct at 100%, visibly
broken at 125%. 4 is the smallest step that stays whole at both 1.25× and
1.5×.

### The order book (`/sbb/orders`)

Every submitted order is recorded as well as emailed. The page lists them
newest-first with a running total, and exports **CSV (opens in Excel)** or
raw JSON.

- **Storage:** Netlify Blobs, one blob per order. Not a single JSON array —
  two people ordering at the same moment would clobber each other.
- **Guard:** `ORDERS_PASSWORD` on the Netlify site, sent in an
  `x-orders-key` header and compared server-side. Server-only, never
  `NEXT_PUBLIC_`. The page is also `robots: noindex`.
- **Recording never blocks ordering.** `POST /api/orders` is fired without
  being awaited into the submit path, so if the store is unavailable the
  customer still gets their confirmation and the email still lands; the
  failure is logged in the function log instead.
- **Totals are re-derived server-side** from `lib/plate-sale.ts`. The
  browser only sends item ids, quantities and contact details, so a
  tampered payload cannot write a fake total into the book.
- The CSV prefixes any cell starting `=`, `+`, `-` or `@` with `'`, so
  Excel does not read a customer's note as a formula.

## Deploy

**Four steps. Follow them; do not re-derive them.**

1. **Create a Netlify site** for the path. One site per path — `basePath`
   holds one prefix per build, which is the whole reason this repo has four
   sites.
2. **Set its build env vars** with the Netlify *API*, not `env:set`:
   `NEXT_PUBLIC_BASE_PATH=/<path>`, plus `NEXT_PUBLIC_CONCEPT` or
   `NEXT_PUBLIC_SITE`. Read them back to confirm.
3. **Build on Netlify**, not locally: `netlify api createSiteBuild`.
4. **Add a redirect pair** to the root `netlify.toml` and `git push`.

| Path                | Netlify site        | Env                                              |
| ------------------- | ------------------- | ------------------------------------------------ |
| `/southernbbqboys1` | `southernbbqboys1`  | `BASE_PATH=/southernbbqboys1`, `CONCEPT=midnight` |
| `/southernbbqboys2` | `southernbbqboys2`  | `BASE_PATH=/southernbbqboys2`, `CONCEPT=stamp`    |
| `/southernbbqboys3` | `southernbbqboys3`  | `BASE_PATH=/southernbbqboys3`                     |
| `/sbb`              | `dubcee-sbb`        | `BASE_PATH=/sbb`, `SITE=plate-sale`               |

### Traps, each of which cost real time once

- **`dubcee.com` IS git-connected** — `wc84/dubcee`, branch **`master`**.
  Step 4 is a plain `git push`; never `netlify deploy` that repo. The
  per-path sites are *not* git-connected (`build_settings: {}`) — do not
  generalise from a leaf site to the root.
- **`netlify env:set --site <id>` silently ignores `--site`** and writes to
  whatever `.netlify/state.json` points at. This once put `/sbb` onto
  `southernbbqboys1`. Use `netlify api createEnvVars` / `updateEnvVar` with
  `accountId` + `siteId`.
- **`netlify deploy --build` fails on Windows** ("Failed publishing static
  content", `@netlify/plugin-nextjs`). Build on Netlify instead.
- **Git Bash rewrites `/sbb` into `C:/Program Files/Git/sbb`.** Export
  `MSYS_NO_PATHCONV=1` before any netlify command carrying a leading-slash
  value.
- In the root `netlify.toml` an **exact match must precede its wildcard
  sibling** — `/path/*` also matches bare `/path`, and the wrong order
  causes a same-path redirect loop.

`_concepts/` and `files.zip` are the original HTML concepts, kept for reference
and excluded from the build.
