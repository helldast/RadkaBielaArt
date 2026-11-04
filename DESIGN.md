---
name: Radka Biela Art
description: An oil painter's studio site where every painting arrives with the palette it was mixed on.
colors:
  ground: "#F3F4F0"
  linen: "#E8EAE3"
  ink: "#1E2A23"
  ink-2: "#445148"
  ink-3: "#5B675E"
  rule: "#C9CFC4"
  rule-strong: "#9AA397"
  accent: "#7D6E22"
  error: "#9B2C2C"
  ok: "#2F5D3A"
  status-reserved: "#B28A2E"
typography:
  display:
    fontFamily: "Marcellus, Times New Roman, serif"
    fontSize: "clamp(2.6rem, 4.6vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Marcellus, Times New Roman, serif"
    fontSize: "clamp(2.1rem, 3.6vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Marcellus, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.1
  statement:
    fontFamily: "Marcellus, Times New Roman, serif"
    fontSize: "clamp(1.3rem, 1.8vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.45
  lede:
    fontFamily: "Jost, Segoe UI, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Jost, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Jost, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.14em"
  label-small:
    fontFamily: "Jost, Segoe UI, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  dot: "50%"
spacing:
  s1: "8px"
  s2: "16px"
  s3: "24px"
  s4: "40px"
  s5: "64px"
  s6: "clamp(72px, 9vw, 128px)"
  gutter: "clamp(16px, 4.4vw, 64px)"
  maxw: "1440px"
  cm: "clamp(3.4px, .38vw + 1px, 6.4px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 26px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 26px"
  button-ghost-hover:
    backgroundColor: "{colors.linen}"
  step-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "44px"
  step-button-hover:
    backgroundColor: "{colors.linen}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
    height: "40px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 0 12px"
  textarea:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "6px 0"
---

# Design System: Radka Biela Art

## Overview

**Creative North Star: "The Plein-Air Palette"**

Every painting arrives with the palette it was mixed on. The site is a cool, gesso-primed ground on which the paintings sit unframed and large; real macro crops of each painting's brushwork, cut into irregular paint-pile shapes, act as the site's colour, its navigation and its zoom. Whichever painting is in view lends the page its accent: one value re-tints links, rules, focus rings, selection and numerals, so the whole surface belongs to the work being shown.

The material is flat and quiet: sap-green-black ink on primed ground and linen, thin ink rules, square-cornered ink-filled buttons, no shadows and no gradients. Depth is avoided; nothing overlaps the paintings. Typography pairs Marcellus, an inscriptional serif for titles and statements, with Jost, a geometric sans for reading text and tracked uppercase labels. Density is low and generous; the paintings take the width and the text keeps to narrow measures.

The world refuses the white-cube slideshow-plus-thumbnail-grid portfolio: works are shown as a closed, numbered set, and in the gallery at their true relative size.

**Key Characteristics:**
- Cool primed ground and linen bands, sap-green-black ink, one borrowed accent per painting.
- Dabs: organic crops of the painting itself, never flat swatches or icons.
- Flat surfaces; no shadows, no gradients, nothing laid over a painting.
- Square corners everywhere except the dabs and the status dot.
- Thin hairline rules for structure; a heavier 2px rule tinted by the painting opens each list.
- Paintings in the gallery are sized from their real canvas dimensions.

## Colors

A low-chroma green-grey studio palette that steps aside for one colour borrowed from the painting on show.

### Primary
- **Borrowed Pigment** (`accent`, default the Vinice ochre-olive): not a fixed brand colour but a slot. Each painting in `data.js` carries its own `accent` sampled from the canvas (Vinice ochre-olive, a loosestrife violet, a rose crimson, a peony mauve), and the script sets it on the root while that painting is shown. It drives the active nav underline, link hover underlines, the `.more` link rule, focus outlines, caret, text selection tint (28% over ground), the active dab outline, the stage counter number and the price-category letters.
- **Tinted Rule Line** (`--rule-line`, derived as 65% accent mixed into ink): the heavier 2px rule that opens each list (the set, process stations, exhibition strata, detail facts, pager) and the hero counter line. Because it is derived, it re-tints with the painting automatically. Process numerals use a sibling mix (72% accent into ink).

### Neutral
- **Gesso Ground** (`ground`): the page surface, form field fill, button text on ink and the 5px ring around each dab.
- **Linen** (`linen`): the secondary ground for alternate full-width sections, the detail-page stage, notices, form status panels, ghost/step/chip hover fill and the frame behind gallery images while they load.
- **Sap Ink** (`ink`): text, primary button fill, selected chip fill, the 1px top rule on filter blocks and price tables.
- **Ink 2** (`ink-2`): secondary text, ledes, metadata, labels.
- **Ink 3** (`ink-3`): tertiary text: set numbers, past exhibitions, footer base, placeholders, unset prices.
- **Rule** (`rule`): hairline dividers between rows and columns.
- **Rule Strong** (`rule-strong`): control borders (chips, step buttons, mobile nav toggle, field underlines), link underlines in the contact lines, nav hover underline, scrollbar thumb.

### Status
- **Available** (`ok`): the default status dot ("Lze rezervovat").
- **Reserved** (`status-reserved`): the reserved dot.
- **Sold / Error** (`error`): the sold dot, invalid field underline, error text and failed form status.
- **In progress**: a hollow dot with a 1.5px ink-3 ring, no fill.
Status is always a 9px dot plus a tracked uppercase word in ink-2; colour never carries the meaning alone.

### Named Rules
**The Borrowed Pigment Rule.** The accent belongs to the painting, not to the brand. Never hard-code a fixed accent into a component; read `--accent` (or `--rule-line`) so the component re-tints when the painting changes. New paintings must supply their own accent sampled from the canvas, and it must reach at least 4.5:1 against the ground (the four shipped accents range 4.6 to 6.2:1).

**The Small-Dose Rule.** The accent appears as lines, outlines, numerals and single words, never as a large fill. Ink is the only filled colour for controls.

## Typography

**Display Font:** Marcellus (with Times New Roman, serif), self-hosted, weight 400 only.
**Body Font:** Jost (with Segoe UI, system-ui, sans-serif), self-hosted variable 400 to 500.

**Character:** Marcellus is carved and calm, like a title card beside a hung canvas; Jost is clean and geometric, and in tracked uppercase it becomes the voice of labels and controls.

### Hierarchy
- **Display** (Marcellus 400, clamp(2.6rem, 4.6vw, 4.25rem), 1.1): the one page-opening line on the home hero and painting detail (detail tops out at 4rem). Measure about 10ch on the hero.
- **Headline** (Marcellus 400, clamp(2.1rem, 3.6vw, 3.25rem), 1.1): section and page titles. The invite band runs larger, up to 3.75rem.
- **Title** (Marcellus 400, 1.5rem to 2rem): station, factor and exhibition names; set-list painting titles (clamp(1.5rem, 2.2vw, 2rem)); gallery captions and pager titles at 1.375rem.
- **Statement** (Marcellus 400, clamp(1.3rem, 1.8vw, 1.6rem), 1.45): the artist's voice in first person, max 36ch. Prose `.big` paragraphs use the same role up to 1.75rem.
- **Numerals** (Marcellus 400): exhibition dates up to 2.4rem, process numbers at 3rem, price-category letters clamp(3.5rem, 6vw, 5rem) at line-height 0.9 in the accent.
- **Lede** (Jost 400, 1.125 to 1.1875rem, 1.65): one opening paragraph per page in ink-2, max 58ch.
- **Body** (Jost 400, 1.0625rem, 1.65): reading text, max 66ch in prose, narrower (30 to 46ch) in columns.
- **Label** (Jost 500, 0.8125rem, 0.14em, uppercase): nav, buttons, stage counter, field labels (0.1em). The small variant (0.75rem, 0.12 to 0.14em) carries status words, filter legends, fact terms, pager hints and footer column heads.

All numbers that align (counter, dates, dimensions) use tabular lining figures.

### Named Rules
**The Two Voices Rule.** Marcellus speaks (titles, statements, numerals); Jost informs (reading, labels, controls). Never set Marcellus in uppercase or bold, and never set reading paragraphs in Marcellus except the first-person statement role.

**The Label Is Not A Headline Rule.** Tracked uppercase Jost labels name data and controls (status, filter group, fact term, footer column). They are never placed above a headline as a decorative tag line.

## Layout

A single centred column capped at 1440px with a fluid gutter (clamp(16px, 4.4vw, 64px)). The dominant split is 7fr / 5fr (hero, set list with sticky preview, painting detail, invite band), with 4fr / 7fr for statement and contact, and 5fr / 6fr for about. Columns gap at clamp(32px, 5vw, 80px) to clamp(32px, 6vw, 96px).

Vertical rhythm follows the spacing scale (8, 16, 24, 40, 64, and a fluid 72 to 128px section pad). Sections alternate ground and full-bleed linen bands; there are no boxed cards.

The hero fills the first viewport (min-height 100svh minus the header) with the painting plate bottom-right aligned in its column, capped at 720px tall.

**The True-Scale Wall.** In the gallery, each work's width is its real canvas width in centimetres multiplied by the `--cm` token (one centimetre of canvas on screen, clamp(3.4px, .38vw + 1px, 6.4px)), and its frame takes the real aspect ratio. Works sit on a bottom-aligned, wrapping wall, and a 10 cm scale bar drawn with the same token sits above the wall. Never normalise gallery thumbnails to a uniform size or crop.

Responsive: the split layouts collapse to one column between 900px and 760px; the header nav becomes a bordered "menu" toggle opening a ruled dropdown at 900px; process stations go 4, then 2 (900px), then 1 (560px) columns; the set-list preview is hidden below 800px.

## Elevation & Depth

The system is flat. No element casts a shadow and nothing uses a gradient. The paintings are never covered: the dabs sit beside the plate in the copy column, clear of the canvas (owner decision: overlapping the painting clashed with it). Hover lift is limited to a 3px rise on dabs and a 4px arrow nudge on text links. Structure comes from rules and from ground/linen alternation, not from layered surfaces.

The only `box-shadow` in the stylesheet is a 1px accent line under a focused text field (a full 1px ring on the textarea), used as a focus stroke, not as elevation.

### Named Rules
**The Clear-Canvas Rule.** Never shadow, blur behind, fade with a gradient, or lay controls over a painting; UI sits beside the work.

**The Plate Is Unframed Rule.** Paintings are shown edge to edge with no border, mat, shadow or rounded corner. On the detail page the plate sits on a linen field instead of a frame.

## Shapes

Every rectangle is square-cornered: buttons, chips, fields, step buttons, notices, image frames (radius 0). Borders are 1px hairlines; the only heavier line is the 2px tinted rule that opens a list. Text fields are bottom-rule only; the textarea is the one fully outlined field.

The two exceptions are deliberate. The status dot is a 9px circle. The dabs are irregular paint piles: each of the five carries its own eight-value elliptical border-radius (for example 64% 36% 58% 42% / 42% 61% 39% 58%) and a slightly different width or height (0.9 to 1.12 of the base size), so no two match and none is a circle.

### Named Rules
**The Dab Is The Painting Rule.** A dab is always a magnified crop of the painting it belongs to (the painting image at 1100% background size, positioned on a chosen point), with the sampled colour only as a loading fallback. Never render a dab as a flat colour swatch, an icon or a perfect circle.

## Components

### Buttons
Ink-filled rectangles that read like a gallery label.
- **Shape:** square corners (0), 1px ink border.
- **Primary:** ink fill, ground text, label type, padding 16px 26px, optional 18px trailing arrow with a 12px gap.
- **Hover:** fill shifts toward the painting (82% ink mixed with accent) over 0.35s on the house ease.
- **Focus:** 2px accent outline, 3px offset (global).
- **Ghost:** transparent with ink text and ink border; hovers to linen.
- **Disabled:** 55% opacity, progress cursor.
- **Text link (`more`):** Jost 500 with a 1px accent underline 3px below and a 16px arrow that slides 4px on hover.
- **Step buttons:** 44px square, 1px rule-strong border, 18px arrow icon; hover to linen with an ink border.

### Chips
- **Style:** transparent, 1px rule-strong border, 0.9375rem Jost, min height 40px, padding 8px 14px, with a small count at 75% opacity.
- **State:** hover darkens the border to ink; selected (`aria-pressed`) fills ink with ground text; options with zero results are disabled at 45% opacity.

### Cards / Containers
There are no cards. Content sits in ruled rows (set list, strata, facts, price categories) and ruled columns (stations, factors) separated by hairlines. The only filled containers are linen panels (notice, form status, form success) with 24 to 40px padding and no border or radius.

### Inputs / Fields
- **Style:** ground fill, no box, a 1px rule-strong underline, padding 10px 0 12px, radius 0. Labels sit above in the label style; optional markers drop to sentence case in ink-3. Select uses a drawn ink chevron. Textarea is fully outlined, padding 12px 14px, min height 9rem.
- **Hover:** border darkens to ink-2.
- **Focus:** border turns accent with a matching 1px accent line beneath (full ring on textarea); no outline.
- **Error:** underline turns error red with a 0.875rem error message below.
- **Checkbox:** native 20px checkbox with ink accent-color.

### Navigation
Logo (horizontal black SVG, 200 to 300px wide) at left, links at right in the label style with 18 to 36px gaps. Hover draws a rule-strong underline; the current page carries an accent underline. Below 900px a bordered "menu" toggle opens a full-width ground panel with hairline-separated links at 0.875rem.

### Status Mark
A 9px dot followed by a small tracked uppercase word in ink-2; dot colours follow the Status palette, and in-progress is a hollow ring.

### The Palette (signature)
The hero stage: an unframed painting plate, under it a 1px tinted counter line ("02 / 04 · title · size", count in accent) with two step buttons, and beside it a row of five dabs (54 to 70px) in the copy column, clear of the painting. Clicking a dab zooms the plate into that point (scale 2.6 to 3.2 over 1.1s) and shows a ground-filled "back" chip on the plate; stepping through the set cross-fades the plate and re-tints the accent for the whole page.

### Ruled Lists (signature)
The closed numbered set, the four process stations, exhibition strata (past entries shrink and fade to ink-3) and the price categories all open with a 2px tinted rule (or a 1px ink rule on price tables and filters) and divide with 1px hairlines. Set rows indent 12px on hover.

### Motion
One ease (cubic-bezier(.16, 1, .3, 1)). State changes run 0.3 to 0.45s; dab shape changes 0.6s; image zoom and gallery hover scale (1.035) 1 to 1.1s. Under reduced motion all transitions collapse to near zero.

## Do's and Don'ts

### Do:
- **Do** route every accent use through `--accent` or `--rule-line` so it re-tints with the painting.
- **Do** give each new painting its own accent sampled from the canvas, at 4.5:1 or better against the ground.
- **Do** cut dabs from the painting's own image with irregular eight-value radii and a 5px ground ring.
- **Do** size gallery works with `--cm` from their real dimensions and keep their real aspect ratio.
- **Don't** place dabs or other UI over a painting; keep them beside it.
- **Do** keep controls square-cornered and ink-filled, with a 2px accent focus outline at 3px offset.
- **Do** pair every status colour with its word.

### Don't:
- **Don't** add box shadows, drop shadows or gradients anywhere.
- **Don't** frame, mat, round or shadow a painting.
- **Don't** render dabs as flat swatches, icons or perfect circles.
- **Don't** fix a brand accent into a component or use the accent as a large fill.
- **Don't** normalise gallery thumbnails into a uniform grid.
- **Don't** round the corners of buttons, chips, fields or panels.
- **Don't** place tracked uppercase tag lines above headlines.
- **Don't** print a price next to a painting; prices live only on the price list as categories.
