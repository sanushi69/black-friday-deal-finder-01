[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sanushi69/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sanushi69/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# DealSleuth — Black Friday Deal Finder

A static deal-finder site of real Black Friday / Cyber Monday deals, built for the
[make.fun "Build the best real Black Friday deal finder" bounty](https://make.fun/c/black-friday-deal-finder-01).

**28 deals, each checked by hand on 28 Nov 2026** — every deal shows its store, a link to
the product at that store, sale price, usual price, discount, and the time its price was
checked. Three deals (Sony WH-1000XM5, Hisense 98″ QD5, LG C6 OLED) were verified directly
on Best Buy's own product pages; the rest were verified in a deals source that names the
store, and the source is shown on every card.

What makes it a finder, not a list:

- **Search + filters that work** — text search, category and store chips, a minimum-discount
  slider, sort by biggest % off / biggest $ saved / price, and shareable filtered views
  (`#/category/TVs`).
- **An honest "is it really a deal?" verdict on every deal** — True deal (40%+ off), Strong
  deal (20–39%), Fair price (10–19%), Routine sale (under 10%). Small cuts are labelled
  routine sales, never dressed up as bargains.
- **Same product, four stores** — AirPods Pro 3 compared across Amazon, Best Buy, Walmart
  and Target (three tie at $149.00).
- **Deal detail pages** (`#/deal/<id>`) with the verdict reasoning and how the price was checked.
- **Phone layout** — the whole finder works at 390px wide.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library. The site runs from static files with
no network request; every script, stylesheet and data file it loads lives under `app/`.
