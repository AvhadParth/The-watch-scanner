# The Watch Scanner — design system and direction

This file is the reference for anyone changing the site: designers, developers and coding agents. Read it before you add a section or restyle a page. The tokens live in `src/app/globals.css`; this document explains why they are what they are and how to use them.

---

## 1. The idea

**A Dubai flagship boutique, online.** The site should feel like standing at the counter at Nikki Beach while a watchmaker puts a piece on the tray. It is precise and calm, and it is confident about the watches.

Three ideas carry it:

1. **The scan.** The name is *Scanner*. Our signature is a soft reveal that turns a technical drawing into a photograph (hero), plus graduated bezel rings and inspection points (six-point check). Keep it restrained: no visible beam line, no hard edges, no sci-fi glow or HUD clutter.
2. **Navy rooms and light rooms.** The page alternates deliberately between deep navy "night" sections and cool, light "day" sections. Each section has its own identity, but all of them use the same tokens.
3. **The watch is the hero.** Real product cut-outs from the store's catalogue, centred, large and well lit. Decoration never competes with the watch.

---

## 2. Non-negotiables

- **Logo:** use `public/images/brand/logo-navy.png` unchanged. On dark grounds it is inverted with the `.logo-on-dark` filter. Never redraw, recolour or replace it.
- **Brand colours:** navy `#002366` is the logo colour and the primary ink. Deep navies and champagne are the supporting brand tones.
- **Real content only:**
  - Products, prices, references, conditions and images come from `src/data/catalog.json`, synced from the live Shopify store (`npm run sync:catalog`).
  - Never invent specs, prices, discounts, stock, reviews, partnerships or countdowns.
  - Reviews are verbatim Google reviews. Shortened ones end in an ellipsis at a full sentence.
- **Commerce stays on Shopify:** checkout hands the bag to the live store via the cart permalink. Never present a simulated purchase as real.
- **Currency:** prices are stored and charged in **AED**. USD (at the 3.6725 peg) and EUR (daily ECB rate via `/api/rates`) are display conversions only. They are marked "≈" and announced as "Approximately" to screen readers.

---

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `navy` / `ink` | `#002366` | Logo, primary text on light, primary buttons |
| `deep` | `#001a4e` | Sell & Trade ground, dark panels |
| `midnight` | `#001030` | Hero, Vault, footer: the "night" rooms |
| `champagne` | `#d2c09c` | Fine accents on dark only (brand line, step numbers, focus ring on dark) |
| `ivory` | `#f7f7f5` | Page base (cool white) |
| `mist` | `#f0f4fa` | Light section ground, card fill |
| `sky` | `#dfe7f3` | Alternate light ground |
| `sand` | `#eef0f3` | Card fill, image wells |
| `stone` | `#e2e5ea` | Hairlines and borders |
| `ink-soft` / `ink-faint` | navy at 72% / 50% | Secondary and tertiary text |

Rules:

- No gradients as decoration. The only gradients are light (a soft spotlight behind a watch) and legibility scrims over photographs.
- No new accent colours. Champagne is used sparingly and never as large type on light grounds.
- **Do not go back to a warm cream base with gold type.** That direction was rejected as generic.
- Text contrast meets WCAG AA on every ground. On navy, secondary text uses ivory at 65% opacity or more.

---

## 4. Typography

| Role | Face | Setting | Utility |
|---|---|---|---|
| Display | Archivo (variable, `wdth` axis) | width 125%, weight 300, tracking −0.045em, line height 0.94 | `.display` |
| Headings | Archivo | width 118%, weight 400, tracking −0.025em | `.heading` |
| Body | Archivo | width 100%, 16px, line height 1.55 | default |
| Technical labels | Archivo | 12px, tracking +0.04em, tabular figures, sentence case | `.spec` |
| Quotes (rare) | Cormorant Garamond | 400, no italic | `.quote` |

Rules:

- The expanded light grotesk is the brand voice, with dial-like, engraved proportions. Serif is an accent only: use it for an excerpt or a pull quote, never for headings.
- **Keep display sizes moderate.** Use `text-5xl` (max 3.6rem) for section titles and `text-6xl` (max 4.75rem) for page titles. Oversized type everywhere was flagged as eye-straining. Only the hero ("Look closer.") and the Vault go larger.
- No all-caps labels and no tracked-out eyebrows above headings. The one exception is outline brand words used as texture (hero, Vault).
- Archivo is loaded without italics. Never use `italic` on it, because the browser fakes a slant.
- Use `.tnum` for every price, reference and count.
- Keep body text measure at or below `.measure` (34rem).

---

## 5. Layout

- **Container:** `.shell`, max width 96rem, with a fluid gutter `clamp(1.25rem, 3.2vw, 3rem)`.
- **Grid:** `.grid-12`, a 12-column grid using the same gutter.
- **Header height:** `--header-h` is 4.5rem. Sections that sit under the header add it to their top padding.
- **Section rhythm:** `py-24 lg:py-32`. The reviews ribbon is deliberately compact at `py-14 lg:py-16`.
- **Breakpoints:** Tailwind defaults plus `xs` (30rem) and `3xl` (112rem). Check every change at 390, 768, 1024, 1440 and 1920. There must be no horizontal scroll at any width.
- **Avoid repeating layouts:** no two neighbouring sections share a layout. Avoid the "big heading left, paragraph right" pattern on every section. Avoid rows of identical rectangular cards.
- **No arches:** the arched "window" frames were removed at the client's request. `.arch` remains only on the Visit us page and should not spread.

---

## 6. The homepage, section by section

| # | Section | Ground | Identity |
|---|---|---|---|
| 1 | **Hero: "The Scan"** (`Hero.tsx`) | midnight | Line drawing of the watch, melting into the photograph through a soft, feathered mask that spans *only the watch and its shadow*, with no visible beam. The readout fills in as the reveal completes; four pieces rotate; you can scan with the pointer or by dragging. Bezel ring behind. Pausable. |
| 2 | Proof strip | midnight | One slim band of trust facts. |
| 3 | **Collector's Edit** | white | One tall feature card with two horizontal support cards, in a locked grid. Watches centred, never cropped. No hover scan line. |
| 4 | **Shop by collection** | changes per collection | A list on the left. On the right, a *glass shelf*: three real watches standing on a hairline with reflections, and the stock count in outline type behind. The whole section takes each collection's ground (mist, sky, grey, navy, midnight). On mobile, a rail of cards. |
| 5 | **Shop by brand** | ivory | A display tray: 12 houses in a hairline grid. Each shows the brand, its stock count, its most coveted piece (a second piece appears on hover) and the price "From". Below is an official UAE retailer row (Valusis, Valuchi, Venezianico, Awake) and an A–Z letter strip to `/brands`. |
| 6 | **Collector's Vault** | midnight | Pinned horizontal scroll with a movement photo behind, each watch centred in a bezel ring, an outline brand name, a counter and a progress bar. The most immersive moment on the page. |
| 7 | **Six-point inspection** | white | A navy technical drawing with six numbered inspection hotspots that light up on scroll, followed by the guarantees certificate. |
| 8 | **Sell & Trade** | deep | Headline plus a four-step process (a real sequence, so it is numbered). On the right, a *valuation slip*: an ivory card with a perforated tear-off stub. A real watch rests on it. A Sell / Consign / Trade in toggle changes the copy. Continue goes to `/sell-your-watch?intent=&brand=&ref=`, or the customer can use WhatsApp. |
| 9 | **Boutique** | photo, then ivory | A full-bleed boutique photograph that settles into frame on scroll (scroll-driven CSS). It carries a live "Open now / Closed" line and the local time in Dubai, plus the film. Below is a four-column practical row: where, hours, phone, WhatsApp. |
| 10 | **Google reviews** | mist | A compact header (5.0, stars, 507 reviews, link) with a slow horizontal ribbon of review cards in normal-sized text. It pauses on hover, on focus or with the button, and becomes a plain scroller when motion is reduced. |
| 11 | **Journal** | white | A magazine masthead with topic chips, then a cover story (image beside the title and a serif excerpt), three features and an "Also worth reading" index. Articles are picked by `pickVaried` so the same house never repeats. |
| 12 | FAQ | — | Plain disclosure list. |

---

## 7. Imagery

- **Product cut-outs** come from Shopify, are portrait (about 2:3), and sit low on their canvas: the watch's centre is at about 55.5% of the height. Always apply **`.watch-fit`** (shift up 5.5%) to Shopify cut-outs that should look centred, in rings, cards or wells.
- **Local cut-outs** in `public/images/products/` have been re-centred with `scripts/centre-cutouts.mjs`. Run it on any new local cut-out. Regenerate line drawings with `scripts/make-blueprints.mjs`.
- **Rings and dials:** a watch inside a `BezelRing` must be optically centred in it. Check this in a screenshot every time.
- **Photography:** only the store's own boutique and product photography. No stock photos of people wearing watches.
- **Formats:** local images are WebP or AVIF through `next/image`. Shopify images go through the CDN loader (`ShopifyImage`). Load only the first hero image eagerly; lazy-load below the fold.

---

## 8. Components

- **Buttons:**
  - `.btn` + `.btn-primary` (navy) or `.btn-light` (on dark).
  - Outline variants: `.btn-outline` and `.btn-outline-light`.
  - `.btn-sm` for compact buttons.
  - Pill shape. The label says exactly what happens ("Continue to valuation", "Book a private viewing").
- **Links:** `.link-line` (underline that draws in).
- **Fields:** `.field`, plus `.field-dark` on navy. Errors appear only after the customer has interacted (`useFieldErrors`).
- **Product card:** the image well is the hero. It shows brand, model, reference, condition, price and Tabby where eligible. Hover reveals a second image and quick view.
- **Dialogs and drawers:** native `<dialog>` with `showModal()`, animated in the top layer, with scroll lock. Used for the cart, quick view, search and the mobile menu.
- **Currency switch:** in the header, a round flag before a native select (AED / USD / EUR). Uses `CurrencySwitch.tsx` and the `usePrefs` store.

---

## 9. Motion

- **GSAP + ScrollTrigger** only where they add something: the hero scan timeline, the Vault pinned scroll and the six-point hotspots.
- **CSS for the rest:** scroll-driven `animation-timeline: view()` for the boutique photo, transitions for hover and state changes.
- **Easing:** `--ease-out-quint` for nearly everything.
- **Restraint:**
  - One orchestrated moment per section at most.
  - No fade-and-slide-up on every block.
  - No scan lines on cards (rejected).
  - No scroll hijacking beyond the Vault pin.
- **Timing:**
  - Never reveal an image with a hard `clip-path` edge if it has a shadow or glow: use a feathered `mask-image`. Any image a reveal uncovers must already be decoded. The hero waits for `img.decode()` before scanning.
  - Anything that moves on its own for more than five seconds has a pause control.
- **`prefers-reduced-motion`:** every animation has a static fallback.

---

## 10. Accessibility and performance checklist

- Semantic sections with `aria-labelledby`, one `h1` per page, and headings in order.
- Visible focus everywhere (champagne on dark). Every control is reachable by keyboard.
- Decorative images use `alt=""`; meaningful ones have real alt text.
- No horizontal scroll from 320px up. Touch targets are at least 40px.
- Fonts come from `next/font` with `display: swap`. Keep JavaScript minimal and add no unused dependencies.
- Before calling anything done:
  - Run `npx tsc --noEmit`, `npx eslint src scripts` and `npm run build`.
  - Take Playwright screenshots at 390 and 1440 (plus 1024 and 1920 for the hero).
  - Check the console for errors and click through: search, filter, quick view, add to bag, checkout handoff, wishlist and the currency switch.

---

## 11. Decisions log (client feedback)

| Date | Decision |
|---|---|
| Draft 1 | Cream + Bodoni editorial look **rejected** as generic. Moved to navy/midnight lead, cool white and expanded Archivo. |
| Draft 2 | "The Scan" hero approved. The Vault is the favourite section. |
| Round 3 | Collector's Edit: watches centred, no golden hover scan line. Collections: arch windows removed and replaced by the glass shelf. Brands: redesigned from a type wall into the display tray. Sell & Trade, Boutique and Journal redesigned. |
| Round 3 | Reviews: oversized quotes felt fake and were tiring to read. Replaced with the compact ribbon. Display sizes reduced site-wide. |
| Round 3 | Hero glitch: the hard clip cut the photo's shadow into a dark sliding panel. The beam is removed; the reveal is now a feathered mask over the watch only, and it waits for images to decode. |
| Round 3 | Added EUR alongside AED and USD, with flags in the header switcher. AED stays the base. |

---

## 12. Known gaps before launch

- Checkout handoff to Shopify needs one real end-to-end test order.
- The valuation form needs `VALUATION_WEBHOOK_URL` to send enquiries online; until then it offers WhatsApp.
- The catalogue is a snapshot. Re-run `npm run sync:catalog`, or connect the Storefront API for live inventory.
- Product videos and power reserve are not in the store data, so they are not shown.
