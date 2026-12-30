---
name: qrgen
description: A calm, light page with neutral paper surfaces, one blue accent, and one clear action.
colors:
  bg: "#f5f5f4"
  surface: "#ffffff"
  surface-subtle: "#fafafa"
  surface-muted: "#f0f0ee"
  ink: "#171717"
  ink-soft: "#383838"
  muted: "#5c5c58"
  faint: "#70706c"
  border: "#e2e2df"
  border-strong: "#c6c6c1"
  accent: "#1f49d6"
  accent-hover: "#1738aa"
  accent-soft: "#eef2ff"
  danger: "#b3261e"
  danger-soft: "#fcf0ee"
  danger-border: "#f0c9c5"
  white: "#ffffff"
typography:
  display:
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif'
    fontSize: "clamp(2.15rem, 5.4vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.08
  body:
    fontFamily: '"Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: '"Cascadia Mono", ui-monospace, "SFMono-Regular", Consolas, monospace'
    fontWeight: 400
    lineHeight: 1.45
  scale:
    xs: "11.5px"
    sm: "12px"
    sm-plus: "12.5px"
    caption: "13px"
    label: "13.5px"
    small: "14px"
    small-plus: "14.5px"
    body: "15px"
    body-lg: "16px"
    lede: "17px"
    title: "clamp(2.15rem, 5.4vw, 3.4rem)"
rounded:
  sm: "6px"
  md: "8px"
  mark: "9px"
  lg: "14px"
  pill: "999px"
---

# Design System: qrgen

## Overview

One light page. Neutral paper surfaces carry the layout, ink carries the text, and a single blue
accent marks the primary action and the brand mark. The design stays out of the way so the form
and the QR code are the focus.

## Colors

- **Paper and ink.** Page background is `bg`, the card is `surface`, and secondary panels are
  `surface-subtle` or `surface-muted`. Text uses `ink`, `ink-soft`, `muted`, or `faint`.
- **The accent is for action.** `accent` fills the primary button and the brand mark. It is text
  color only for the accent word in the headline and the focus outline. `accent-soft` backs the
  text selection and the focus ring.
- **Danger is for errors only.** `danger` text on `danger-soft` with `danger-border` marks the
  inline error message.

All text pairs clear 4.5:1 contrast on their surfaces. The lowest pair is `faint` on `bg` at
4.56:1.

## Typography

The hero headline uses `display` (Iowan Old Style / Palatino stack). All body copy and controls
use `body` (Segoe UI stack). The entered link in the result panel uses `mono` so long addresses
stay easy to compare. Headings step from 15 to 17px in sections, 16px in the card, and up to
3.4rem in the hero. Line length stays near 34em for the lede.

## Layout

The page is centered in a 980px header and footer and a 680px main column. The generator is one
bordered card. Below it, two plain sections explain the steps and list notes. Small screens
under 560px drop the header note and stack the result actions.

## Elevation

Flat by default. The card has one soft drop shadow, `0 1px 2px rgba(23, 23, 23, 0.04)`. Focus
rings use a 2px accent outline with 2px offset, or a 3px `accent-soft` halo around the input.

## Shapes

Small radii only: `sm` on icon buttons, `md` on buttons and inputs, `lg` on the generator card,
`mark` on the brand tile. `pill` is used for the card chip only. The step numbers use a circle.

## Components

- **Primary button.** `accent` fill with white text, `accent-hover` on hover, arrow icon that
  shifts 3px on hover.
- **Secondary button.** `surface` fill with a `border-strong` border, darkening on hover.
- **Text field.** Bordered box with a leading link icon, a clear button, and an error state.
- **Panel swap.** On generate, the form slides up and fades out over 170ms, then the result
  rises and fades in over 360ms. The QR image pops in after the panel lands.
- **Page enter.** Each block rises and fades in with a 70ms stagger.
- **Motion rules.** Under `prefers-reduced-motion: reduce`, movement stops and only fades stay.

## Do's and Don'ts

### Do

- Use the tokens in `src/styles.css` instead of typing new colors or sizes.
- Keep the accent for actions and the focus ring.
- Keep the button height at 44px or more on touch screens.
- Keep the error text next to the field, with a recovery instruction.

### Don't

- Don't add gradients, glass effects, or extra accent colors.
- Don't add a kicker or pill label above a heading. The heading carries itself.
- Don't set `faint` or `muted` text below 13px.
- Don't use motion that moves content without a reduced-motion fallback.
