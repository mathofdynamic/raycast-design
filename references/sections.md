# Section patterns
Copy a snippet, keep the classes, rewrite all copy. Icons: `<svg width="16" height="16"><use href="#check"/></svg>`; ids in the template sprite: mark menu tick seal arrow out chev right check plus cal bed key chat bolt user clock card grid search link. Add your own 16px, 1.5 stroke symbols for the domain.
Homepage sections (bezel, belief, tinted rail, bento, voice, automation cards, fading sentence, community, blueprint, closing ask) are in `assets/template-home.html`, each with a ROLE comment.

## Inner-page hero
Use on feature, solution, pricing and lead pages. Art starts at the top edge and passes under the nav.
```html
<header class="ng-hero"><canvas class="ng-art" data-art="top"></canvas>
  <h1 class="ng-h1">Acme for clinics</h1>
  <p class="ng-body" style="max-width:400px;margin:12px auto 40px">One or two lines, about 40 characters each.</p>
  <div class="ng-actions"><a class="ng-btn">Book a demo</a><a class="ng-link ng-link--dim">Contact us <svg width="16" height="16"><use href="#arrow"/></svg></a></div>
  <p style="font-size:15px;font-weight:400;color:var(--fg3);margin-top:34px">Quiet helper line with <a class="ng-link">one link</a></p></header>
```
The sub line stays grey, the second action is a grey text link with an arrow, and the headline sits below the light, not on it. On pricing pages drop the headline block: put an `h1` with class `ng-sr`, keep the top light, start at `padding-top:156px`, and lead with the segmented control directly on the art.

## Logo wall
Directly under a hero. The section that follows keeps its normal 168px top padding and nothing more: about 195px to the next heading, the one tighter gap on the page. 7 to 11 names in two centred rows (6 then 5, `gap:56px 80px`). Only real customers; otherwise drop it or name the kinds of customer.
```html
<section class="ng-wrap" style="padding:64px 0 0;text-align:center"><p class="ng-body">Used by teams at</p>
  <div class="ng-logos" style="margin:48px 0"><span>Northwind</span><span>Halden</span></div><p class="ng-body">and 200 more</p></section>
```

## Two-tone head + capability panels (3 or 6)
```html
<section class="ng-section"><div class="ng-wrap"><div class="ng-head" style="margin-bottom:88px"><h2 class="ng-duo">Built for practices<span>Controls that fit the whole building.</span></h2></div>
  <div class="ng-grid"><article class="ng-panel"><div class="ng-panel__top"><span class="ng-icon"><svg width="18" height="18"><use href="#key"/></svg></span><h3>Access</h3></div>
    <ul class="ng-list"><li><svg width="16" height="16"><use href="#check"/></svg><span>Single sign-on</span></li></ul></article></div></div></section>
```
Short text variant: `ng-panel ng-panel--flat` (no outer haze), icon tile on top, `h3`, then `ng-small`; gap 16. Close a panel grid with one centred grey line or link, 64px below, when there is something true to add.

## Link strips
```html
<div class="ng-grid ng-grid--2" style="gap:16px;margin-bottom:64px"><a class="ng-strip"><svg width="20" height="20"><use href="#key"/></svg><span><b>Yearly audit report</b>Checked by an outside firm.</span><svg width="16" height="16"><use href="#arrow"/></svg></a></div>
```
Bare icon, no tile. Leave 64px before the panel grid that follows.

## Customer story cards
Monochrome and compact. No illustration, no colour, no chips.
```html
<div class="ng-grid"><a class="ng-panel ng-story"><b>Northwind</b><h3>How Northwind cut missed visits in half</h3><span>Read story <svg width="14" height="14"><use href="#right"/></svg></span></a></div>
```

## Art cards (3)
`ng-card` with `ng-card__art` (270px drawing: line diagram, heat grid, dot field, each in one derived tone), then `<p class="ng-lead ng-lead--inline">Stay in step.<span> Rest of the sentence.</span></p>` and an `ng-tag`.

## Split feature
`display:grid;grid-template-columns:1fr 1fr;gap:96px;align-items:center` in `ng-wrap` with class `ng-two`: `ng-duo` or `ng-h2`, body, 2x2 icon notes; at the other side an `ng-palette` or `ng-window` whose far edge is masked away. Alternate sides.

## Pricing
```html
<div style="text-align:center"><div class="ng-seg" data-tabs><button aria-selected="false" data-set="monthly">Monthly</button><button aria-selected="true" data-set="yearly">Yearly <em>-20%</em></button></div></div>
<div class="ng-plans">
  <article class="ng-plan"><strong>Free</strong><span>For one person.</span><div class="ng-plan__slot"></div>
    <div class="ng-price">$0 <small>/ month</small></div><p class="ng-bill"></p><a class="ng-btn ng-btn--glass ng-btn--block">Start</a>
    <ul class="ng-list"><li><svg width="16" height="16"><use href="#check"/></svg><span><b>Everything basic</b>One grey line of detail.</span></li></ul></article>
  <article class="ng-plan ng-plan--main"><strong>Plus</strong><span>For busy places.</span>
    <div class="ng-plan__slot"><div class="ng-seg ng-seg--sm" data-tabs><button aria-selected="true" data-level="">Plus</button><button aria-selected="false" data-level="max">Max</button></div></div>
    <div class="ng-price"><span data-monthly="$20" data-yearly="$16" data-max-monthly="$40" data-max-yearly="$32">$16</span> <small>/ month</small></div><p class="ng-bill"><s data-monthly="" data-yearly="$240" data-max-yearly="$480">$240</s> <span data-monthly="billed monthly" data-yearly="$192 billed yearly" data-max-yearly="$384 billed yearly">$192 billed yearly</span></p><a class="ng-btn ng-btn--block">Choose Plus</a></article>
  <article class="ng-plan">...</article></div>
```
Paid plans carry `<svg class="ng-seal" width="36" height="36"><use href="#seal"/></svg>` at top right, a 16px icon inside their button, and an `ng-new` pill after a genuinely new feature. Every bullet uses the same `#check` icon (the "Everything in ..." row uses `#plus` and `<li class="mute">`). Mix the rows: some single lines, some with a two or three line description, one or two with an inline arrow link. For two plans use `ng-plans ng-plans--2`. Leave out `ng-plan__slot` on all plans when none has levels. Below: `<p class="ng-more"><a class="ng-link ng-link--dim">Compare all features</a></p>`.

Enterprise panel: even charcoal, never fading to black, no icon tile.
```html
<div class="ng-ent"><div><h2>Acme for enterprise</h2><p class="ng-small">For advanced control</p><div class="ng-ent__cols"><ul class="ng-list"><li><svg width="16" height="16"><use href="#check"/></svg><span>Single sign-on</span></li></ul><ul class="ng-list">...</ul></div></div>
  <div><h2>Custom pricing</h2><p class="ng-note" style="font-size:12px">Billed yearly</p><a class="ng-btn ng-btn--glass ng-btn--block">Contact us</a></div></div>
```
Compare table, 200px or more below: header holds plan names only; groups are split only by the band row, never by label rows; light buttons with icons go in the last row; paid plan names in the header carry a 20px `#seal`. Table text is Inter, not mono.
```html
<div class="ng-wrap ng-scroll"><table class="ng-table"><thead><tr><th></th><th>Free</th><th>Plus</th></tr></thead><tbody>
  <tr><td>Inboxes<small>Grey detail line</small></td><td class="no"></td><td><svg class="tick" width="16" height="16"><use href="#tick"/></svg></td></tr>
  <tr class="band"><td colspan="3"></td></tr></tbody>
  <tfoot><tr><td></td><td><a class="ng-btn ng-btn--block">Start</a></td><td><a class="ng-btn ng-btn--block">Choose Plus</a></td></tr></tfoot></table></div>
```
Then the FAQ (110px less space above it than a normal section), then straight to the footer: no closing ask and no object field on a pricing page.

## Rating rows
Table without borders; mono 12px column names; bars: `<div class="ng-meter"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div>`.

## FAQ
```html
<section class="ng-section"><div class="ng-wrap--text ng-faq"><h2 class="ng-lead ng-lead--dim" style="text-align:center;margin-bottom:80px">Questions<span>Straight answers.</span></h2>
  <details><summary>Can I cancel?<svg width="16" height="16"><use href="#chev"/></svg></summary><p>Yes, any day.</p></details></div></section>
```

## Closing panel
One light button, one or two grey text links, four one-line items with `#check`. No form fields, no second line under items. About 355px tall. Wrap in a section with `padding:168px 0 96px`.
```html
<div class="ng-wrap ng-panel ng-close"><div><h2 class="ng-h2 ng-h2--bold" style="font-weight:600;line-height:1.2">Bring Acme to your whole team.</h2><p class="ng-body" style="margin:24px 0 32px">One or two short lines.</p><div class="ng-actions" style="justify-content:flex-start;gap:24px;font-size:14px"><a class="ng-btn">Book a demo</a><a class="ng-link ng-link--dim">Contact us <svg width="16" height="16"><use href="#arrow"/></svg></a></div></div>
  <ul class="ng-list"><li><svg width="16" height="16"><use href="#check"/></svg><span>Works with your directory</span></li></ul></div>
```

## Tile wall (optional)
Only for products that are a set of small labelled things. Shape it like that set (shelf, seating plan, chart, pegboard): vary rows and gaps, and light the one tile that matters. Do not place a wide lit bar in the bottom row; that reads as a keyboard.
```html
<div class="ng-keys" style="height:476px;justify-content:center"><div><span class="ng-key ng-key--c">A1</span><span class="ng-key ng-key--c">A2</span></div><div><span class="ng-key ng-key--c ng-key--on">B1</span><span class="ng-key ng-key--c">B2</span></div></div>
```

## Article index and article
Index: 1000px wide, `ng-h1` left, filter chips, 3-column `ng-post` grid with 24px gap, mono date bottom right. Article: 714px, `ng-h1` left at 200px from top, 18px grey standfirst, mono byline row, hairline, then `ng-prose` (accent links).
