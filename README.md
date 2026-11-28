# StatistikNusa — National Statistics Explorer (v2)

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/DLiiMaGaming/national-stats-site-20261126-v2/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/DLiiMaGaming/national-stats-site-20261126-v2/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

**StatistikNusa** is a national statistics site for Indonesia, built for make.fun's
[“Make the best national statistics site”](https://make.fun/c/best-national-statistics-site-20261126-0539)
bounty. It runs entirely offline from static files — no network requests, no trackers, no cookies.
This is the v2 iteration: denser, with ten themed pages, year selectors, chart-type toggles,
a searchable/sortable province table with CSV download, and a world-comparison table.

## What it covers

- **Beranda** — headline indicators: population, GDP, GDP per capita, inflation, unemployment, poverty
- **Penduduk** — population 2015–2024 with a year selector, age structure, density
- **Ekonomi** — GDP growth and nominal GDP, sector shares, exports vs imports, bar/line toggle
- **Harga** — annual inflation 2015–2024 against Bank Indonesia's target, contributor breakdown
- **Tenaga Kerja** — open unemployment rate 2015–2024, formal vs informal split
- **Kemiskinan** — poverty rate and Gini 2015–2024, metric toggle, poverty line explainer
- **Pendidikan** — HDI 2015–2024, life expectancy, schooling, literacy
- **Provinsi** — all 38 provinces, searchable, filterable by island, sortable, CSV download
- **Dunia** — Indonesia vs 12 largest world economies (World Bank 2024), sortable
- **Sumber** — every source, how to read each indicator, and how to cite the site

Every figure is real and labelled with its source and year: BPS (Statistics Indonesia),
Bank Indonesia, and the World Bank WDI 2024. Figures are rounded for readability;
the Sources page says so and points at the original publications.

## How it works

- Plain static files under `app/` — no build step, no framework, no libraries.
- Charts are hand-drawn SVG by `app/charts.js` (line, bar, grouped bar, donut, horizontal bar).
- Data lives in `app/data.js`; pages in `app/views.js`; hash routing in `app/app.js`.
- Works on desktop and phone; responsive layout down to small screens.

## Run it locally

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
