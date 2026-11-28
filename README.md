# Bilangan — Indonesia in numbers

[![make.fun · best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/putrifransiska/bilangan/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/putrifransiska/bilangan/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An almanac of Indonesian statistics, built as a static site that opens from disk with no network
request: eight chapters, 43 World Bank indicators, every figure with its year and its source.

Open `app/index.html` in a browser, or serve the folder:

```
node serve.ts          # http://localhost:8080 serves app/
```

## What it is

| Chapter | Page | Holds |
| --- | --- | --- |
| 01 | `app/index.html` | Eight headline figures and four charts |
| 02 | `app/population.html` | Growth, urbanisation, age structure, fertility, vital rates |
| 03 | `app/economy.html` | Output, prices, the three sectors, trade, investment, poverty |
| 04 | `app/work.html` | Participation, unemployment by age and sex, employment by sector |
| 05 | `app/society.html` | Health, schooling, connectivity, energy, carbon, forest |
| 06 | `app/compare.html` | Indonesia beside five ASEAN neighbours, four measures |
| 07 | `app/explorer.html` | Any of the 43 series, a period and a chart, with the figures under it |
| 08 | `app/sources.html` | Every indicator's bank code, unit, coverage, and what the site omits |

The figures are the World Bank's World Development Indicators, read from the public API on
28 November 2026 and reproduced under CC BY 4.0, rounded for display. The design, the prose, the
charts and the code are this repository's own.

## How it is built

No framework, no build step, no webfont, no chart library.

```
main.ts                      hands app/ and screenshots/ to /output with dossier.json
serve.ts                     a five-line static server for local reading
vendor/makefun-frontend.ts   the kit's dossier library, unchanged
app/
  index.html … sources.html  eight pages, one chapter each
  css/site.css               the almanac's look: paper, one green, one rust, serif figures
  js/chart.js                SVG line, bar, share and spark charts, drawn by hand
  js/table.js                the data table under every chart
  js/format.js               numbers, percentages, changes, year arithmetic
  js/topics.js               the chapter and indicator register (43 entries)
  js/page-*.js               one module per page: the charts that page needs
  data/*.js                  the series, one line per indicator: { from, v: [...] }
screenshots/                 four renders of the site, the cover first
```

Each page imports only the data module it draws, so the front page loads eight series rather than
43, and `explorer.html` pulls the rest only when a reader asks for them. Charts are sized to the
element they sit in, so labels stay 11 px on a wide screen and on a phone, and every choice in the
explorer is kept in the address bar (`#i=work.youth&from=1990&chart=bar`) so a view can be linked.

The almanac has two editions: warm paper by day, warm charcoal by night. The switch in the nav strip
remembers the choice, and a first visit follows the reader's own screen setting. Only the colour
tokens change; the layout, the charts and the type are the same in both.

## Licence

MIT — see `LICENSE`. The data are the World Bank's, under CC BY 4.0.
