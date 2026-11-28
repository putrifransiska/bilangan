// Chapter 05: health, schooling, connectivity and the environment.

import { lineChart } from './chart.js';
import { seriesTable } from './table.js';
import { since } from './format.js';
import { drawSparks } from './sparks.js';
import * as soc from '../data/society.js';

lineChart(document.getElementById('chart-life'), {
  series: [{ label: 'Life expectancy', s: soc.life, color: 'var(--green)' }],
  height: 270,
  digits: 1,
  annotate: [{ year: 2021, text: '2021: 67.5' }],
  title: 'Life expectancy at birth in years, 1960 to 2024',
});

lineChart(document.getElementById('chart-mortality'), {
  series: [
    { label: 'Under 5', s: soc.under5, color: 'var(--rust)' },
    { label: 'Infants', s: soc.infant, color: 'var(--green)' },
  ],
  height: 250,
  digits: 1,
  area: false,
  title: 'Infant and under-5 mortality per 1,000 live births, 1960 to 2024',
});

lineChart(document.getElementById('chart-school'), {
  series: [
    { label: 'Secondary', s: soc.secondary, color: 'var(--green)' },
    { label: 'Tertiary', s: soc.tertiary, color: '#b8863b' },
    { label: 'Primary complete', s: soc.primary, color: 'var(--rust)' },
  ],
  height: 250,
  digits: 1,
  suffix: '%',
  area: false,
  title: 'School enrolment, per cent gross, 1970 to 2025',
});

lineChart(document.getElementById('chart-access'), {
  series: [
    { label: 'Internet users', s: soc.internet, color: 'var(--green)' },
    { label: 'Electricity access', s: soc.power, color: 'var(--rust)' },
  ],
  height: 250,
  digits: 1,
  suffix: '%',
  area: false,
  title: 'Internet users and electricity access as a share of the population, 1990 to 2024',
});

lineChart(document.getElementById('chart-spending'), {
  series: [
    { label: 'Health', s: since(soc.health, 1994), color: 'var(--green)' },
    { label: 'Education', s: soc.spending, color: 'var(--rust)' },
  ],
  height: 250,
  digits: 2,
  suffix: '%',
  area: false,
  title: 'Health and education spending as a share of GDP, 1994 to 2023',
});

lineChart(document.getElementById('chart-co2'), {
  series: [{ label: 'CO2', s: soc.co2, color: 'var(--rust)' }],
  height: 250,
  digits: 2,
  zero: true,
  title: 'Carbon dioxide emissions in tonnes per person, 1970 to 2024',
});

lineChart(document.getElementById('chart-forest'), {
  series: [{ label: 'Forest', s: soc.forest, color: 'var(--green)' }],
  height: 250,
  digits: 1,
  suffix: '%',
  title: 'Forest area as a share of land, 1990 to 2024',
});

seriesTable(document.getElementById('table-society'), {
  columns: [
    { label: 'Life expectancy, years', s: soc.life, digits: 1 },
    { label: 'Infant deaths / 1,000', s: soc.infant, digits: 1 },
    { label: 'Under-5 deaths / 1,000', s: soc.under5, digits: 1 },
    { label: 'Maternal deaths / 100,000', s: soc.maternal, digits: 0 },
    { label: 'Literacy, %', s: soc.literacy, digits: 1 },
    { label: 'Secondary, %', s: soc.secondary, digits: 1 },
    { label: 'Internet, %', s: soc.internet, digits: 1 },
    { label: 'Electricity, %', s: soc.power, digits: 1 },
    { label: 'CO2, tonnes per person', s: soc.co2, digits: 2 },
    { label: 'Forest, % of land', s: soc.forest, digits: 1 },
  ],
  caption: 'One row every fifth year from 1990; the final row is the latest year each column has.',
  every: 5,
  title: 'Social and environmental indicators by year',
});

drawSparks({ society: soc });

window.__shotReady = true;
