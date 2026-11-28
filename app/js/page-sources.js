// Chapter 08: the definition table, built from the same metadata the explorer uses, with each
// series' real coverage read from the data module itself.

import { indicators, groupTitles } from './topics.js';
import { downloadCsv } from './table.js';

const files = [...new Set(indicators.map((d) => d.file))];
const modules = Object.fromEntries(
  await Promise.all(files.map(async (file) => [file, await import(`../data/${file}.js`)])),
);

const rows = indicators.map((meta) => {
  const s = modules[meta.file][meta.key];
  const last = s.from + s.v.length - 1;
  const held = s.v.filter((v) => v !== null && v !== undefined).length;
  const missing = s.v.length - held;
  return {
    group: groupTitles[meta.group] ?? meta.group,
    label: meta.label,
    code: meta.code,
    unit: meta.unit,
    def: meta.def,
    span: `${s.from}–${last}`,
    held: missing === 0 ? `${held}` : `${held} of ${s.v.length}`,
  };
});

const host = document.getElementById('table-definitions');
host.innerHTML = `
  <div class="tablewrap"><table>
    <caption>43 indicators: bank code, unit, coverage in this snapshot, and how many years carry a value.</caption>
    <thead><tr>
      <th scope="col">Chapter</th><th scope="col">Indicator</th><th scope="col">WDI code</th>
      <th scope="col">Unit</th><th scope="col">Years</th><th scope="col">Values</th>
    </tr></thead>
    <tbody>${rows
      .map(
        (r) => `<tr><td class="y">${r.group}</td><td>${r.label}<em class="reg-def">${r.def}</em></td><td class="y">${r.code}</td><td class="y">${r.unit}</td><td>${r.span}</td><td>${r.held}</td></tr>`,
      )
      .join('')}</tbody>
  </table></div>`;

// One CSV of everything: a long table, one row per series per year, so the whole almanac can be
// opened in a spreadsheet or joined to other data without scraping the pages.
document.getElementById('dl-all').addEventListener('click', () => {
  const rows = [['Chapter', 'Indicator', 'WDI code', 'Unit', 'Year', 'Value']];
  for (const meta of indicators) {
    const s = modules[meta.file][meta.key];
    s.v.forEach((value, i) => {
      if (value === null || value === undefined) return;
      rows.push([groupTitles[meta.group] ?? meta.group, meta.label, meta.code, meta.unit, s.from + i, value]);
    });
  }
  downloadCsv('bilangan-all-series.csv', rows);
});

window.__shotReady = true;
