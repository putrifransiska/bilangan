// Chapter 06: six ASEAN countries on four measures, in one frame.

import { lineChart } from './chart.js';
import * as peers from '../data/peers.js';

const ink = {
  IDN: 'var(--green)',
  MYS: 'var(--rust)',
  THA: '#b8863b',
  VNM: '#3b6ea5',
  PHL: '#7a4b8f',
  SGP: '#4a4a4a',
};

function lines(key, extra = {}) {
  const s = peers[key];
  return {
    series: peers.countries.map((c) => ({ label: c.name, s: { from: s.from, v: s[c.code] }, color: ink[c.code] })),
    ...extra,
  };
}

function legend(id) {
  const host = document.getElementById(id);
  if (!host) return;
  host.innerHTML = peers.countries
    .map((c) => `<span><i style="background:${ink[c.code]}"></i>${c.name}</span>`)
    .join('');
}

lineChart(document.getElementById('chart-gdppc'), lines('gdppc', {
  height: 300,
  digits: 0,
  log: true,
  area: false,
  title: 'GDP per person, six ASEAN countries, 1990 to 2025, log scale',
}));
legend('legend-gdppc');

lineChart(document.getElementById('chart-life'), lines('life', {
  height: 260,
  digits: 1,
  area: false,
  title: 'Life expectancy at birth, six ASEAN countries, 1980 to 2024',
}));
legend('legend-life');

lineChart(document.getElementById('chart-internet'), lines('internet', {
  height: 260,
  digits: 1,
  suffix: '%',
  zero: true,
  area: false,
  title: 'Internet users as a share of the population, six ASEAN countries, 1995 to 2024',
}));
legend('legend-internet');

lineChart(document.getElementById('chart-urban'), lines('urban', {
  height: 260,
  digits: 1,
  suffix: '%',
  area: false,
  title: 'Urban population as a share of the total, six ASEAN countries, 1980 to 2025',
}));
legend('legend-urban');

// The ranked table: one row per country, one column per measure, each with its own year.
const latest = (v, from) => {
  for (let i = v.length - 1; i >= 0; i--) if (v[i] !== null && v[i] !== undefined) return { year: from + i, value: v[i] };
  return { year: null, value: null };
};
const measures = [
  { label: 'Income per person, $', key: 'gdppc', digits: 0 },
  { label: 'Life expectancy, years', key: 'life', digits: 1 },
  { label: 'Urban, %', key: 'urban', digits: 1 },
  { label: 'Internet, %', key: 'internet', digits: 1 },
];
const rows = peers.countries.map((c) => {
  const cells = measures.map((m) => latest(peers[m.key][c.code], peers[m.key].from));
  return { name: c.name, cells };
});
// Indonesia first, then the rest by income per person.
const indonesia = rows.shift();
rows.sort((a, b) => b.cells[0].value - a.cells[0].value);

const number = (v, digits) => (v === null ? '—' : v.toLocaleString('en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits }));
const table = document.getElementById('table-latest');
table.innerHTML = `
  <div class="tablewrap"><table>
    <caption>Latest figure each country reports; the year is in the second line of each cell.</caption>
    <thead><tr><th scope="col">Country</th>${measures.map((m) => `<th scope="col">${m.label}</th>`).join('')}</tr></thead>
    <tbody>
      ${[indonesia, ...rows]
        .map(
          (r) =>
            `<tr><td>${r.name}</td>${r.cells
              .map((cell, i) => `<td>${number(cell.value, measures[i].digits)}<br><span class="y">${cell.year ?? '—'}</span></td>`)
              .join('')}</tr>`,
        )
        .join('')}
    </tbody>
  </table></div>`;

// Every fifth year, one small table per measure, so a reader can check a line's shape.
const host = document.getElementById('table-peers');
host.innerHTML = measures
  .map((m) => {
    const s = peers[m.key];
    const years = [];
    for (let y = Math.ceil(s.from / 5) * 5; y <= s.from + s[peers.countries[0].code].length - 1; y += 5) years.push(y);
    return `<div class="tablewrap" style="margin-bottom:18px"><table>
      <caption>${m.label}</caption>
      <thead><tr><th scope="col">Country</th>${years.map((y) => `<th scope="col">${y}</th>`).join('')}</tr></thead>
      <tbody>${peers.countries
        .map(
          (c) =>
            `<tr><td>${c.name}</td>${years
              .map((y) => {
                const v = s[c.code][y - s.from];
                return `<td>${v === null || v === undefined ? '—' : number(v, m.digits)}</td>`;
              })
              .join('')}</tr>`,
        )
        .join('')}</tbody>
    </table></div>`;
  })
  .join('');

window.__shotReady = true;
