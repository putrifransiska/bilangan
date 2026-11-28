// Chapter 03: output, prices, the three sectors, trade and poverty in charts.

import { lineChart, barChart } from './chart.js';
import { seriesTable } from './table.js';
import { since } from './format.js';
import { drawSparks } from './sparks.js';
import * as eco from '../data/economy.js';

lineChart(document.getElementById('chart-gdp'), {
  series: [{ label: 'GDP', s: eco.gdp, color: 'var(--green)' }],
  height: 280,
  digits: 0,
  suffix: 'bn',
  log: true,
  title: 'Gross domestic product in current US dollars, 1967 to 2025, log scale',
});

lineChart(document.getElementById('chart-gdppc'), {
  series: [{ label: 'GDP per person', s: eco.gdppc, color: 'var(--rust)' }],
  height: 250,
  digits: 0,
  zero: true,
  annotate: [{ year: 1998, text: '1998' }, { year: 2020, text: '2020' }],
  title: 'GDP per person in current US dollars, 1967 to 2025',
});

barChart(document.getElementById('chart-growth'), {
  s: eco.growth,
  height: 250,
  digits: 1,
  suffix: '%',
  annotate: [{ year: 1998, text: '1998: −13.1%' }],
  title: 'Real GDP growth a year, 1961 to 2025',
});

lineChart(document.getElementById('chart-sectors'), {
  series: [
    { label: 'Agriculture', s: eco.agriculture, color: 'var(--rust)' },
    { label: 'Industry', s: eco.industry, color: '#b8863b' },
    { label: 'Services', s: eco.services, color: 'var(--green)' },
  ],
  height: 250,
  digits: 1,
  suffix: '%',
  area: false,
  title: 'Agriculture, industry and services as a share of GDP, 1983 to 2025',
});

barChart(document.getElementById('chart-inflation'), {
  s: since(eco.inflation, 1980),
  height: 250,
  digits: 1,
  suffix: '%',
  title: 'Consumer price inflation, 1980 to 2025',
});

lineChart(document.getElementById('chart-trade'), {
  series: [
    { label: 'Exports', s: eco.exports, color: 'var(--green)' },
    { label: 'Imports', s: eco.imports, color: 'var(--rust)' },
  ],
  height: 250,
  digits: 1,
  suffix: '%',
  area: false,
  title: 'Exports and imports as a share of GDP, 1960 to 2025',
});

lineChart(document.getElementById('chart-poverty'), {
  series: [{ label: 'Poverty rate', s: eco.poverty, color: 'var(--green)' }],
  height: 250,
  digits: 1,
  suffix: '%',
  zero: true,
  title: 'Share of people below $2.15 a day, 1984 to 2025',
});

seriesTable(document.getElementById('table-economy'), {
  columns: [
    { label: 'GDP, $bn', s: eco.gdp, digits: 1 },
    { label: 'GDP per person, $', s: eco.gdppc, digits: 0 },
    { label: 'Growth, %', s: eco.growth, digits: 1 },
    { label: 'Inflation, %', s: eco.inflation, digits: 1 },
    { label: 'Agriculture, %', s: eco.agriculture, digits: 1 },
    { label: 'Industry, %', s: eco.industry, digits: 1 },
    { label: 'Services, %', s: eco.services, digits: 1 },
    { label: 'Exports, %', s: eco.exports, digits: 1 },
    { label: 'Poverty, %', s: eco.poverty, digits: 1 },
  ],
  caption: 'One row every five years from 1983; the final row is 2025.',
  every: 5,
  title: 'Economic indicators by year',
});

drawSparks({ economy: eco });

window.__shotReady = true;
