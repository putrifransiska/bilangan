// Chapter 04: unemployment, participation and the three sectors of employment.

import { lineChart } from './chart.js';
import { seriesTable } from './table.js';
import { drawSparks } from './sparks.js';
import * as work from '../data/work.js';

lineChart(document.getElementById('chart-sectors'), {
  series: [
    { label: 'Agriculture', s: work.agriculture, color: 'var(--rust)' },
    { label: 'Industry', s: work.industry, color: '#b8863b' },
    { label: 'Services', s: work.services, color: 'var(--green)' },
  ],
  height: 270,
  digits: 1,
  suffix: '%',
  area: false,
  title: 'Employment by sector as a share of total employment, 1991 to 2025',
});

lineChart(document.getElementById('chart-unemp'), {
  series: [{ label: 'Unemployment', s: work.unemp, color: 'var(--green)' }],
  height: 250,
  digits: 1,
  suffix: '%',
  zero: true,
  annotate: [{ year: 2007, text: 'peak 8.1%' }, { year: 2020, text: '2020' }],
  title: 'Unemployment rate, 1991 to 2025',
});

lineChart(document.getElementById('chart-youth'), {
  series: [
    { label: 'Aged 15–24', s: work.youth, color: 'var(--rust)' },
    { label: 'All ages', s: work.unemp, color: 'var(--green)' },
  ],
  height: 250,
  digits: 1,
  suffix: '%',
  zero: true,
  area: false,
  title: 'Youth and overall unemployment, 1991 to 2025',
});

lineChart(document.getElementById('chart-participation'), {
  series: [{ label: 'Participation', s: work.participation, color: 'var(--rust)' }],
  height: 250,
  digits: 1,
  suffix: '%',
  annotate: [{ year: 2006, text: 'low 64.2%' }],
  title: 'Labour force participation, 1990 to 2025',
});

lineChart(document.getElementById('chart-female'), {
  series: [{ label: 'Female unemployment', s: work.female, color: 'var(--green)' }],
  height: 250,
  digits: 1,
  suffix: '%',
  zero: true,
  title: 'Female unemployment rate, 1991 to 2025',
});

seriesTable(document.getElementById('table-work'), {
  columns: [
    { label: 'Unemployment, %', s: work.unemp, digits: 1 },
    { label: 'Youth, %', s: work.youth, digits: 1 },
    { label: 'Female, %', s: work.female, digits: 1 },
    { label: 'Participation, %', s: work.participation, digits: 1 },
    { label: 'Farm jobs, %', s: work.agriculture, digits: 1 },
    { label: 'Industry jobs, %', s: work.industry, digits: 1 },
    { label: 'Service jobs, %', s: work.services, digits: 1 },
  ],
  caption: 'One row every fifth year; the final row is 2025.',
  every: 5,
  title: 'Labour indicators by year',
});

drawSparks({ work });

window.__shotReady = true;
