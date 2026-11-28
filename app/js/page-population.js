// Chapter 02: the four population charts and the fifth-year table behind the fold.

import { lineChart } from './chart.js';
import { seriesTable } from './table.js';
import { drawSparks } from './sparks.js';
import * as pop from '../data/population.js';

lineChart(document.getElementById('chart-total'), {
  series: [{ label: 'Population', s: pop.total, color: 'var(--green)' }],
  height: 260,
  digits: 0,
  suffix: 'm',
  title: 'Population of Indonesia in millions, 1960 to 2025',
});

lineChart(document.getElementById('chart-growth'), {
  series: [{ label: 'Growth', s: pop.growth, color: 'var(--rust)' }],
  height: 250,
  digits: 1,
  suffix: '%',
  zero: true,
  annotate: [{ year: 1964, text: 'peak 2.9%' }],
  title: 'Population growth a year, 1961 to 2025',
});

lineChart(document.getElementById('chart-fertility'), {
  series: [{ label: 'Fertility', s: pop.fertility, color: 'var(--green)' }],
  height: 250,
  digits: 2,
  annotate: [{ year: 2024, text: '2.12' }],
  title: 'Births per woman, 1960 to 2024',
});

lineChart(document.getElementById('chart-urban'), {
  series: [{ label: 'Urban share', s: pop.urban, color: 'var(--rust)' }],
  height: 250,
  digits: 1,
  suffix: '%',
  title: 'Share of the population in urban areas, 1960 to 2025',
});

lineChart(document.getElementById('chart-age'), {
  series: [
    { label: 'Aged 0–14', s: pop.young, color: 'var(--rust)' },
    { label: 'Aged 15–64', s: pop.working, color: 'var(--green)' },
    { label: 'Aged 65+', s: pop.older, color: '#b8863b' },
  ],
  height: 250,
  digits: 1,
  suffix: '%',
  area: false,
  title: 'Share of the population by age group, 1960 to 2025',
});

lineChart(document.getElementById('chart-vital'), {
  series: [
    { label: 'Births', s: pop.births, color: 'var(--green)' },
    { label: 'Deaths', s: pop.deaths, color: 'var(--rust)' },
  ],
  height: 250,
  digits: 1,
  area: false,
  title: 'Births and deaths per 1,000 people, 1960 to 2024',
});

seriesTable(document.getElementById('table-population'), {
  columns: [
    { label: 'Population, m', s: pop.total, digits: 1 },
    { label: 'Growth, %', s: pop.growth, digits: 1 },
    { label: 'Urban, %', s: pop.urban, digits: 1 },
    { label: 'Aged 0–14, %', s: pop.young, digits: 1 },
    { label: 'Aged 15–64, %', s: pop.working, digits: 1 },
    { label: 'Aged 65+, %', s: pop.older, digits: 1 },
    { label: 'Fertility', s: pop.fertility, digits: 2 },
    { label: 'Life expectancy, years', s: pop.life, digits: 1 },
    { label: 'Births / 1,000', s: pop.births, digits: 1 },
    { label: 'Deaths / 1,000', s: pop.deaths, digits: 1 },
  ],
  caption: 'One row every five years; the final row is the latest year the bank publishes.',
  every: 5,
  title: 'Population indicators by year',
});

drawSparks({ population: pop });

window.__shotReady = true;
