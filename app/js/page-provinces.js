// Chapter 06: the 38 provinces, side by side. One ranked chart, one comparison of any two
// provinces, and a table of every figure on the page.
// The choice lives in the address bar (#m=hdi&a=jakarta&b=highland-papua) so a view can be linked,
// and so the screenshot tool can photograph a chosen state.

import { provinces } from '../data/provinces.js';
import { num, signed } from './format.js';
import { downloadCsv } from './table.js';

// `floor` starts the bars above zero for an index that never approaches it: HDI runs 0.55 to 0.86,
// so a zero-based bar would make 38 different places look identical.
const measures = {
  pop: { label: 'Population', unit: 'thousand people, mid 2025', short: 'residents', digits: 0 },
  dens: { label: 'Density', unit: 'residents per km²', short: 'per km²', digits: 0 },
  grdp: { label: 'GRDP per person', unit: 'thousand rupiah, 2025', short: 'thousand Rp', digits: 0 },
  hdi: { label: 'Human Development Index', unit: 'index, 2026, bars from 0.5', short: 'index', digits: 3, floor: 0.5 },
  pov: { label: 'Poverty, $2.15 a day', unit: 'per cent of population, 2022', short: '%', digits: 1 },
};

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function figure(key, value) {
  if (value === null || value === undefined) return '—';
  if (key === 'pop' || key === 'dens' || key === 'grdp' || key === 'spend') return num(value, 0);
  if (key === 'hdi' || key === 'gini') return num(value, 3);
  if (key === 'life' || key === 'school') return num(value, 2);
  return num(value, measures[key]?.digits ?? 1);
}

function chartFigure(key, value) {
  if (value === null || value === undefined) return '—';
  if (key === 'pop') return `${num(value / 1000, value >= 10000 ? 1 : 2)}m`;
  if (key === 'hdi') return num(value, 3);
  return num(value, measures[key].digits);
}

/** The next round step up from `raw`, so the axis is labelled 20,000 rather than 18,387. */
function niceStep(raw) {
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * mag >= raw) return m * mag;
  return 10 * mag;
}

/** A province as a horizontal bar, longest first: the whole ladder in one picture. */
function rankBars(host, key) {
  const rows = provinces
    .filter((p) => p[key] !== null && p[key] !== undefined)
    .sort((a, b) => b[key] - a[key]);
  const W = Math.max(360, host.clientWidth || 880);
  const rowH = 15.5;
  const top = 6;
  const left = W < 620 ? 104 : 150;
  const right = 60;
  const H = top + rows.length * rowH + 26;
  const innerW = W - left - right;
  const floor = measures[key].floor ?? 0;
  const max = rows[0][key] || 1;
  const step = niceStep((max - floor) / 4 || 1);
  const ticks = Math.ceil((max - floor) / step);
  const ceiling = floor + ticks * step;
  const slot = innerW - 46; // leave room for the value printed at the end of the longest bar
  const of = (value) => ((value - floor) / (ceiling - floor || 1)) * slot;
  const parts = [];
  for (let t = 0; t <= ticks; t++) {
    const x = left + (t / ticks) * slot;
    parts.push(`<line class="grid-line" x1="${x.toFixed(1)}" y1="${top}" x2="${x.toFixed(1)}" y2="${(top + rows.length * rowH).toFixed(1)}"></line>`);
    parts.push(`<text x="${x.toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle">${chartFigure(key, floor + t * step)}</text>`);
  }
  rows.forEach((p, i) => {
    const y = top + i * rowH;
    const w = Math.max(1.5, of(p[key]));
    parts.push(`<text x="${left - 8}" y="${(y + rowH - 4.5).toFixed(1)}" text-anchor="end">${p.name}</text>`);
    parts.push(`<rect x="${left}" y="${(y + 1).toFixed(1)}" width="${w.toFixed(1)}" height="${(rowH - 4).toFixed(1)}" fill="var(--green)" fill-opacity="0.82" rx="1"></rect>`);
    parts.push(`<text x="${(left + w + 6).toFixed(1)}" y="${(y + rowH - 4.5).toFixed(1)}">${chartFigure(key, p[key])}</text>`);
  });
  parts.push(`<line class="axis-line" x1="${left}" y1="${top}" x2="${left}" y2="${(top + rows.length * rowH).toFixed(1)}"></line>`);
  host.innerHTML = `<svg class="chart" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" role="img" aria-label="${measures[key].label} by province, ranked">${parts.join('')}</svg>`;
}

/** The seven island groups, largest population first, as a share of the country. */
function regionRollup(host) {
  const groups = new Map();
  for (const p of provinces) {
    const g = groups.get(p.group) ?? { name: p.group, pop: 0, provinces: 0, hdi: 0, grdp: 0 };
    g.pop += p.pop;
    g.provinces += 1;
    g.hdi += p.hdi * p.pop;
    g.grdp += p.grdp * p.pop;
    groups.set(p.group, g);
  }
  const rows = [...groups.values()].sort((a, b) => b.pop - a.pop);
  const total = rows.reduce((sum, g) => sum + g.pop, 0);
  const W = Math.max(360, host.clientWidth || 880);
  const rowH = 22;
  const left = 160;
  const slot = W - left - 64;
  const rowOf = (g) => {
    const y = rows.indexOf(g) * rowH;
    const w = Math.max(1.5, (g.pop / total) * slot);
    return (
      `<text x="${left - 8}" y="${(y + rowH - 6).toFixed(1)}" text-anchor="end">${g.name}</text>` +
      `<rect x="${left}" y="${(y + 4).toFixed(1)}" width="${w.toFixed(1)}" height="${rowH - 9}" fill="var(--green)" fill-opacity="0.82" rx="1"></rect>` +
      `<text x="${(left + w + 8).toFixed(1)}" y="${(y + rowH - 6).toFixed(1)}">${num((g.pop / total) * 100, 1)}%</text>`
    );
  };
  host.innerHTML = `<svg class="chart" viewBox="0 0 ${W.toFixed(0)} ${(rows.length * rowH + 6).toFixed(0)}" role="img" aria-label="Population by island group, share of the country">${rows.map(rowOf).join('')}</svg>`;
  document.getElementById('region-table').innerHTML = `
    <div class="tablewrap"><table>
      <caption>Island groups, mid 2025. Averages are weighted by each province's population.</caption>
      <thead><tr><th scope="col">Island group</th><th scope="col">Provinces</th><th scope="col">People (thousand)</th><th scope="col">Share</th><th scope="col">GRDP per person</th><th scope="col">HDI</th></tr></thead>
      <tbody>${rows
        .map(
          (g) => `<tr><td>${g.name}</td><td class="y">${g.provinces}</td><td>${num(g.pop, 0)}</td><td class="y">${num((g.pop / total) * 100, 1)}%</td><td>${num(g.grdp / g.pop, 0)}</td><td>${num(g.hdi / g.pop, 3)}</td></tr>`,
        )
        .join('')}</tbody>
    </table></div>`;
}

/** The country as a grid of 38 equal tiles: one column per island group, west to east. Shading follows
 * the chosen measure on a log scale for counts (Jakarta would flatten every other tile otherwise), and
 * the pair being compared below carries the outline. A click makes a tile the first province, an
 * Alt-click the second. */
const islandOrder = ['Sumatra', 'Java', 'Kalimantan', 'Sulawesi', 'Bali and Nusa Tenggara', 'Maluku', 'Papua'];

/** Long names shortened for a 90-pixel tile: the compass word becomes a letter, and the two names
 * that are longer than their column lose the words a reader can infer. */
const shortName = (name) =>
  name
    .replace('Bangka Belitung Islands', 'Bangka Belitung')
    .replace('Bali and Nusa Tenggara', 'Bali & Nusa Tenggara')
    .replace('Southeast ', 'SE. ')
    .replace('Southwest ', 'SW. ')
    .replace('North ', 'N. ')
    .replace('South ', 'S. ')
    .replace('East ', 'E. ')
    .replace('West ', 'W. ')
    .replace('Central ', 'C. ');

function gridMap(host, key, a, b) {
  const values = provinces.map((p) => p[key]).filter((v) => v !== null && v !== undefined);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const logarithmic = key === 'pop' || key === 'grdp' || key === 'dens' || key === 'area';
  const share = (value) => {
    if (value === null || value === undefined) return null;
    if (value <= min) return 0;
    const t = logarithmic
      ? (Math.log(value) - Math.log(min)) / (Math.log(max) - Math.log(min) || 1)
      : (value - min) / (max - min || 1);
    return Math.max(0, Math.min(1, t));
  };
  const tile = (p) => {
    const t = share(p[key]);
    const shade = t === null ? '' : `background: color-mix(in srgb, var(--green) ${(10 + t * 78).toFixed(0)}%, var(--card))`;
    const on = p.name === a.name || p.name === b.name;
    const invert = t !== null && t > 0.42 ? ' is-dark' : '';
    return `<button type="button" class="gm-tile${invert}" data-province="${slug(p.name)}" aria-pressed="${on}" style="${shade}" title="${p.name}: ${measures[key].label}, ${figure(key, p[key])}">` +
      `<b>${shortName(p.name)}</b><span>${chartFigure(key, p[key])}</span></button>`;
  };
  const columns = islandOrder
    .map((group) => {
      const rows = provinces.filter((p) => p.group === group);
      return `<div class="gm-col"><h4>${group.replace(' and ', ' & ')}</h4>${rows.map(tile).join('')}</div>`;
    })
    .join('');
  const stops = [0, 0.25, 0.5, 0.75, 1].map((t) => `<i style="background: color-mix(in srgb, var(--green) ${(10 + t * 78).toFixed(0)}%, var(--card))"></i>`).join('');
  host.innerHTML = `<div class="gridmap">${columns}</div>
    <div class="gm-legend"><span>${chartFigure(key, min)}</span><span class="gm-scale">${stops}</span><span>${chartFigure(key, max)}</span><span>· ${measures[key].label}, ${measures[key].unit}</span></div>`;
  document.getElementById('map-note').innerHTML = mapNote(key, a, b);
  for (const button of host.querySelectorAll('.gm-tile')) {
    button.addEventListener('click', (event) => {
      const picked = slug(button.dataset.province);
      const state = { ...readHash(), m: key };
      if (event.altKey) {
        if (picked !== state.a) state.b = picked;
      } else if (picked !== state.b) {
        state.a = picked;
      }
      paint(state);
    });
  }
}

/** The pair the map has outlined, in one sentence: the comparator's headline without its table. */
function mapNote(key, a, b) {
  const va = a[key];
  const vb = b[key];
  if (va === null || vb === null || va === undefined || vb === undefined) {
    return `<b>${a.name}</b> against <b>${b.name}</b>: the source publishes no ${measures[key].label} for one of the two.`;
  }
  const index = ['hdi', 'pov', 'life', 'school', 'gini'].includes(key);
  const gap = index ? `${signed(va - vb, key === 'pov' ? 1 : key === 'life' || key === 'school' ? 1 : 3)}` : `${num(va / vb, 1)}×`;
  return `<b>${a.name}</b> against <b>${b.name}</b> — ${measures[key].label}: ${figure(key, va)} against ${figure(key, vb)}, ${index ? 'a gap of ' : 'a ratio of '}${gap.replace(/^-/, '−')}. Click a tile for the first province, Alt-click for the second.`;
}

/** Two provinces, measure by measure, with the gap spelled out. */
function compare(a, b) {
  const keys = ['pop', 'dens', 'grdp', 'hdi', 'life', 'school', 'spend', 'pov', 'gini'];
  const names = {
    pop: ['People (thousand)', 'mid 2025'],
    dens: ['Density, per km²', 'mid 2025'],
    grdp: ['GRDP per person', 'thousand Rp, 2025'],
    hdi: ['Human Development Index', '2026'],
    life: ['Life expectancy', 'years, 2026'],
    school: ['Mean years of schooling', 'years, 2026'],
    spend: ['Spending per person a year', 'thousand Rp, 2026'],
    pov: ['Below $2.15 a day', '% of people, 2022'],
    gini: ['Gini coefficient', 'consumption, 2022'],
  };
  const rows = keys.map((k) => {
    const va = a[k];
    const vb = b[k];
    let gap = '—';
    if (va !== null && vb !== null && va !== undefined && vb !== undefined) {
      if (k === 'pov' || k === 'gini' || k === 'life' || k === 'school' || k === 'spend' || k === 'dens' || k === 'hdi') {
        const digits = { gini: 3, hdi: 3, school: 2, life: 2, spend: 0, dens: 0, pov: 1 }[k];
        gap = signed(va - vb, digits);
      } else {
        gap = vb ? `${num(va / vb, 1)}×` : '—';
      }
    }
    return `<tr><td>${names[k][0]}<small> · ${names[k][1]}</small></td><td>${figure(k, va)}</td><td>${figure(k, vb)}</td><td class="y">${gap}</td></tr>`;
  });
  document.getElementById('compare-table').innerHTML = `
    <div class="tablewrap"><table>
      <caption>${a.name} against ${b.name}: the first column is ${a.name}'s figure, the third ${b.name}'s, and the last the gap (a ratio where the measures are counts, a difference in the measure's own unit otherwise).</caption>
      <thead><tr><th scope="col">Measure</th><th scope="col">${a.name}</th><th scope="col">${b.name}</th><th scope="col">Gap</th></tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table></div>`;
}

function fullTable() {
  const rows = [...provinces].sort((a, b) => b.pop - a.pop);
  document.getElementById('province-table').innerHTML = `
    <div class="tablewrap"><table>
      <caption>All 38 provinces, most populous first. Population and density are mid 2025, GRDP per person 2025, HDI 2026, poverty and Gini 2022.</caption>
      <thead><tr><th scope="col">Province</th><th scope="col">Island group</th><th scope="col">People<br>(thousand)</th><th scope="col">Per km²</th><th scope="col">Area<br>(km²)</th><th scope="col">GRDP per person<br>(thousand Rp)</th><th scope="col">HDI<br>2026</th><th scope="col">Life<br>exp.</th><th scope="col">Poverty<br>$2.15</th></tr></thead>
      <tbody>${rows
        .map(
          (p) => `<tr><td>${p.name}</td><td>${p.group}</td><td>${num(p.pop, 0)}</td><td>${num(p.dens, 0)}</td><td>${num(p.area, 0)}</td><td>${num(p.grdp, 0)}</td><td class="y">${num(p.hdi, 3)}</td><td>${num(p.life, 1)}</td><td>${p.pov === null ? '—' : num(p.pov, 1)}</td></tr>`,
        )
        .join('')}</tbody>
    </table></div>`;
}

const chartHost = document.getElementById('chart');
const buttons = [...document.querySelectorAll('.seg button[data-measure]')];
const selectA = document.getElementById('province-a');
const selectB = document.getElementById('province-b');
const bySlug = new Map(provinces.map((p) => [slug(p.name), p]));

for (const select of [selectA, selectB]) {
  select.innerHTML = provinces
    .map((p) => `<option value="${slug(p.name)}">${p.name}</option>`)
    .join('');
}

function readHash() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ''));
  const known = Object.keys(measures);
  return {
    m: known.includes(params.get('m')) ? params.get('m') : 'pop',
    a: params.get('a'),
    b: params.get('b'),
  };
}

function writeHash(state) {
  const params = new URLSearchParams(state);
  history.replaceState(null, '', `#${params.toString()}`);
}

function paint(state, replayFromHash = false) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.measure === state.m));
  document.getElementById('chart-note').textContent = `${measures[state.m].label} · ${measures[state.m].unit}`;
  const a = bySlug.get(state.a) ?? bySlug.get('jakarta');
  const b = bySlug.get(state.b) ?? bySlug.get('highland-papua');
  rankBars(chartHost, state.m);
  gridMap(document.getElementById('map'), state.m, a, b);
  selectA.value = slug(a.name);
  selectB.value = slug(b.name);
  compare(a, b);
  if (!replayFromHash) writeHash({ m: state.m, a: slug(a.name), b: slug(b.name) });
}

const state = readHash();
paint(state, true);

for (const button of buttons) {
  button.addEventListener('click', () => paint({ ...readHash(), m: button.dataset.measure }));
}
for (const select of [selectA, selectB]) {
  select.addEventListener('change', () => paint({ ...readHash(), a: selectA.value, b: selectB.value }));
}
window.addEventListener('hashchange', () => paint(readHash(), true));

// Redraw the ranked bars when the column width changes: the SVG is drawn at the slot's own width.
let width = chartHost.clientWidth;
window.addEventListener('resize', () => {
  if (Math.abs(chartHost.clientWidth - width) < 8) return;
  width = chartHost.clientWidth;
  rankBars(chartHost, readHash().m);
});

regionRollup(document.getElementById('chart-region'));
fullTable();

document.getElementById('dl-provinces').addEventListener('click', () => {
  const rows = [['Province', 'Island group', 'People (thousand)', 'Per km2', 'Area (km2)', 'GRDP per person (thousand Rp)', 'HDI 2026', 'Life expectancy 2026', 'Poverty $2.15 2022', 'Gini 2022']];
  for (const p of [...provinces].sort((x, y) => y.pop - x.pop)) {
    rows.push([p.name, p.group, p.pop, p.dens, p.area, p.grdp, p.hdi, p.life, p.pov ?? '', p.gini ?? '']);
  }
  downloadCsv('bilangan-38-provinces.csv', rows);
});

// The screenshot tool photographs a state once the page has drawn it.
window.__shotReady = true;
