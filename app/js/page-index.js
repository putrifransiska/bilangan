// The front page: four charts from the eight headline series. Everything else on the page is
// written into the HTML, so the numbers a reader scrolls past do not wait for a script.

import { lineChart, barChart } from './chart.js';
import { drawSparks } from './sparks.js';
import * as overview from '../data/overview.js';

lineChart(document.getElementById('chart-pop'), {
  series: [{ label: 'Population', s: overview.pop, color: 'var(--green)' }],
  height: 232,
  digits: 1,
  suffix: 'm',
  title: 'Population of Indonesia, millions, 1960 to 2025',
});

lineChart(document.getElementById('chart-gdppc'), {
  series: [{ label: 'GDP per person', s: overview.gdppc, color: 'var(--rust)' }],
  height: 232,
  digits: 0,
  zero: true,
  annotate: [{ year: 1998, text: '1998' }, { year: 2020, text: '2020' }],
  title: 'GDP per person in US dollars, 1967 to 2025',
});

barChart(document.getElementById('chart-growth'), {
  s: overview.growth,
  height: 232,
  digits: 1,
  suffix: '%',
  annotate: [{ year: 1998, text: '1998: −13.1%' }],
  title: 'Real GDP growth a year, 1961 to 2025',
});

lineChart(document.getElementById('chart-poverty'), {
  series: [{ label: 'Poverty rate', s: overview.poverty, color: 'var(--green)' }],
  height: 232,
  digits: 1,
  suffix: '%',
  zero: true,
  title: 'Share of people below $2.15 a day, 1984 to 2025',
});

// Tells the screenshot tool (and any reader of the console) that the charts are drawn.
drawSparks({ overview });

window.__shotReady = true;
