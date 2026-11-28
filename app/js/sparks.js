// A sparkline in every stat card: the shape of the series behind the number, so a headline figure
// reads as a trend rather than a box of type. The card names its series as data-spark="file.key",
// and the page hands in the data module it has already loaded, so a sparkline costs no extra request.

import { sparkline } from './chart.js';

const YEARS = 24;

export function drawSparks(modules) {
  for (const card of document.querySelectorAll('.stat[data-spark]')) {
    const [file, key] = card.dataset.spark.split('.');
    const s = modules[file]?.[key];
    if (!s || !s.v) continue;
    let end = s.v.length - 1;
    while (end >= 0 && (s.v[end] === null || s.v[end] === undefined)) end -= 1;
    const from = Math.max(0, end - YEARS + 1);
    const windowed = { from: s.from + from, v: s.v.slice(from, end + 1) };
    if (windowed.v.filter((v) => v !== null && v !== undefined).length < 3) continue;
    const host = document.createElement('div');
    host.className = 'spark-host';
    host.setAttribute('aria-hidden', 'true');
    card.append(host);
    sparkline(host, { s: windowed, stretch: true, height: 26, color: 'var(--green)' });
  }
}
