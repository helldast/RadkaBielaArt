# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Classic static site: hand-written HTML, CSS and vanilla JS, with no framework and no build step. It will most likely be hosted on GitHub Pages with a custom domain (domain not yet chosen). Painting and exhibition data should live in simple data files (e.g. a JS/JSON file) so new entries are added by editing data, not markup.

## Users

- **Primary:** Czech-speaking art buyers and admirers who find Radka's work and want to see the paintings, learn about her, and possibly buy an original.
- **Secondary:** people following her exhibitions (past and upcoming).
- **Maintainer:** the site owner (comfortable with code) adds new paintings and exhibitions by editing files and pushing to GitHub.

## Product Purpose

An artist website for Radka Biela, an oil painter. It presents her paintings, lets visitors express interest in buying through a submit form, tells her story, lists past and upcoming exhibitions, and provides contact details. Success means a visitor can browse the work, understand what a painting costs and whether it's available, and send a purchase inquiry without friction.

## Positioning

These are original works by a single named painter, presented as her own studio site. Purchases are personal inquiries handled directly by the artist, not an anonymous shop checkout.

## Operating Context

- **Language:** Czech only.
- **Buying flow:** an inquiry or submit form. There is no cart, no online payment and no checkout. The artist follows up personally.
- **Pricing model:**
  - Prices are never printed next to or under individual paintings.
  - A separate **price list page** defines **price categories** (e.g. A/B/C), each with its price or range.
  - The artist sets a painting's category from a coefficient based on time spent, canvas size, and technique (oil only vs. oil + acrylic, etc.). The coefficient logic itself is internal; the public sees categories.
  - Each painting is tagged with its category, so visitors can map any painting to the price list and filter the gallery accordingly.
- **Painting attributes (each work carries):** title, dimensions, technique/type, year, availability status (available / reserved / sold), size class, subject, and price category.
- **Gallery filters:** availability, technique, size, subject (and price category, which follows from the model above).

## Capabilities and Constraints

- Pages/sections: gallery (with filters and painting detail), price list, about Radka, exhibitions (past and upcoming), contact, purchase inquiry form.
- Static hosting means the form needs a static-compatible handler (e.g. Formspree/Netlify-style endpoint or mailto). **Open decision:** which form service.
- **Open decision:** the actual price categories and their amounts.
- **Open decision:** custom domain name.

## Brand Commitments

- Name: **Radka Biela**, with the brand lockup "RADKA BIELA / ART".
- The logo set already exists in `logo/` (horizontal, stacked and symbol versions plus favicon; black and white variants; SVG and PNG). It must be used as-is. The symbol is three flowing lines.
- Paintings carry the hand signature "Biela '26".

## Evidence on Hand

- Paintings: `paintings/1.jpg` to `paintings/4.jpg` are oil works from 2026: riverbank with purple loosestrife, vineyard below wooded hills, garden path under a rose pergola, and a still life with peonies in a white vase. Titles, dimensions and other metadata are **not yet in the project**.
- Bio and portrait, painting details, the exhibition list, and contact details **exist but have not been supplied yet**. The owner will add them later. Until then, use clearly marked placeholders and never invent bio facts, exhibition venues or dates, prices, contact details, testimonials, or press.

## Product Principles

1. **The paintings come first.** The site exists to show the work; everything else supports seeing it well.
2. **Price is transparent but kept apart.** Visitors can always find out what a painting costs through its category and the price list, but no number sits on the artwork itself.
3. **Buying is a personal conversation.** The inquiry form should feel like writing to the artist, not checking out of a store.
4. **The maintainer can update everything from data.** Adding a painting or exhibition is a data-file edit, never a layout change.
