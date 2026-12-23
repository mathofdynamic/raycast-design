---
name: raycast-design
description: A dark, precise design direction for landing pages, modeled on Raycast's marketing site and adapted to ANY brand and product. Near-black canvas, a floating glass navigation bar, one burst of diagonal grainy light derived from a single accent, light-grey keycap buttons with fine inner highlights, two-tone Inter headings, framed app windows and bento cells, blueprint line figures and very large quiet gaps. Covers homepages, feature, solution, pricing, FAQ, article and closing sections. Use when building a landing page, marketing site, product, pricing or campaign page and no other design system is specified, when the user wants a dark, premium, Raycast-like look, or when this skill is named. It produces the user's own brand and content in this style, never a copy of Raycast.
---

# Nightglass design direction (modeled on Raycast)

This skill borrows **how** Raycast's marketing pages are designed: structure, light, type, components and restraint. It never borrows what they say. The result is the user's brand, product, words and colour. A visitor should think "this is beautifully made", not "this is Raycast".

## Step 0: mode
Marketing pages only. There is no dashboard mode in this version. For screens inside a logged-in product, say so and use another system; do not stretch these files to cover it.

## Step 1: brand brief (write it down first)
- **Brand:** name, simple mark and wordmark, and **one accent** set as `--accent` in the BRAND block. It must be saturated and mid-light (oklch lightness .62 to .78) so it glows on black. Darken or brighten a brand colour that falls outside this.
- **Product and domain**, **audience and voice:** headlines of 2 to 6 plain words, sentence case; one concrete sentence under them; no exclamation marks.
- **Information architecture:** real nav items (max 8), one main action, plans, footer groups.
- **The object:** choose the thing this product's world is made of (keys, tickets, swatches, dishes, parts). It replaces keyboard keys in the tile field.

## Step 2: build
1. Copy `assets/template-home.html` to your output. For any other page type keep its head, sprite, nav, footer and scripts, and replace `<main>` using `references/sections.md`.
2. Keep the PASTE comments untouched; set `--accent`.
3. Choose a recipe; keep, drop or reorder sections by ROLE.
4. Rewrite every word and redraw every product panel for this product. Invented quotes, customers and numbers are not allowed in real work: use supplied facts or drop the section.
5. Keep an unbuilt source copy: `python3 <skill-dir>/scripts/build.py page.src.html page.html`. The build replaces the markers, so rebuild from the source.
6. Screenshot at 1440 and 390 and run the checklist.

`references/design-rules.md` holds every measured value. Read it before adding any component of your own.

## Page recipes
- **Homepage:** slat hero with announcement chip → product in the bezel → belief + object field → tinted rail → bento flagship → voices → automation cards → fading sentence → community cards → blueprint → closing ask over object field → footer.
- **Feature page:** product hero (`ng-h1--tight` or tag + `ng-h1`) → window → chips → bento → 2 or 3 splits with eyebrows → plans → FAQ.
- **Solution or enterprise page:** streak hero with one button and one grey text link → logo wall → six list panels → link strips + six short panels → three monochrome story cards → closing panel.
- **Pricing:** streaks + segmented control → joined plans → enterprise panel → compare table → FAQ → footer (no closing ask).
- **Local service, event, non-profit:** streak hero → photo or object in the bezel → three art cards → one voice → plans or price list → FAQ → closing panel.
- **Article index / article:** no art except the footer fins.

## Changes per brand / never changes
**Changes:** accent, mark, words, nav, plan names, object field, window contents, figures, photos, which sections appear.
**Never changes:**
- `#07080a` page with no light sections and no full-width coloured bands.
- One floating glass nav, 76px, with art or black behind it.
- One main light per view: hero art at the top, fins at the footer. Between them, light appears only inside frames and cards or softly behind one mid-page block, never two in the same view.
- Buttons are light keycaps with a 16px leading icon, or dark glass, 36px high. The accent never fills a button.
- Two-tone heads at 20 or 24px; only eyebrow sections use 32px.
- Every surface has a hairline plus a 1px inner top highlight.
- Every section has its own full padding, so the gaps add up: `ng-section` (168 top and bottom) stacks to about 336px of black between blocks on inner pages, `ng-section--home` (224) to about 450px on the homepage. Do not halve them.

## Imagery
Frames show the product itself. Software: draw its real UI with `ng-palette` and `ng-window`. Physical or local business: a dark, low-key photo supplied by the user in the bezel, or a panel of real information (today's schedule, menu, route) in the same window style, titled for that business. Drop the menu bar, traffic lights and dock when the product is not software. Figures are line drawings with one lit part. Icons are 16px, 1.5 stroke, round caps.

## Restraint
No gradient text in colour, no accent-filled buttons or cards (tinted rail excepted), no large drop shadows, no emoji, no stock illustrations, no second typeface, no rounded-pill buttons, no centred body text longer than three lines, no scroll-hidden content, no colour illustration inside story cards or capability panels, no mixed icons in a feature list. Headings in `ng-duo` and `ng-lead` stay small: do not enlarge them to fill space.
**Do not clone Raycast:** no command-launcher story, keyboard keys, slogans, names or logos unless the user's product truly needs them.

## Checklist
- [ ] Brief written; one accent; no other hard-coded colour.
- [ ] Built from the template; `build.py` run; no PASTE comments left.
- [ ] No template sentence, hotel content or Raycast wording remains.
- [ ] Hero light has crisp edges on one side and fades on the other; headline is readable on it.
- [ ] Light button shows a white top line, dark moat and faint halo.
- [ ] Section heads are 20, 24 or 32px, two-tone or eyebrow, never a mix in one head.
- [ ] Cards have the hairline and inner top line; bento visuals fade at the bottom.
- [ ] About 336px (inner) or 450px (home) of black between one section's last block and the next heading; no dividers.
- [ ] Prices, dates and notes in mono.
- [ ] Fins stand on the footer line.
- [ ] 1440 and 390 screenshots checked; no horizontal scroll, no overlapping text.
