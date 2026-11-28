// Chapter 07: one page that draws any series on the site, with the numbers under it.
// The choice lives in the address bar (#i=population.total&from=1990&chart=bar) so a view can be
// linked, and so the screenshot tool can photograph a chosen state.

import { lineChart, barChart, sparkline } from './chart.js';
import { seriesTable } from './table.js';
import { num, signed, since, latest } from './format.js';
import { indicators, groupTitles } from './topics.js';

const pick = document.getElementById('pick');
const fromSelect = document.getElementById('from');
const buttons = [...document.querySelectorAll('.seg button[data-chart]')];
const cache = new Map();

for (const group of Object.keys(groupTitles)) {
  const rows = indicators.filter((d) => d.group === group);
  if (!rows.length) continue;
  const optgroup = document.createElement('optgroup');
  optgroup.label = groupTitles[group];
  for (const meta of rows) {
    const option = document.createElement('option');
    option.value = `${meta.file}.${meta.key}`;
    option.textContent = `${meta.label} — ${meta.unit}`;
    optgroup.append(option);
  }
  pick.append(optgroup);
}

function readHash() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ''));
  return { id: params.get('i'), from: params.get('from'), chart: params.get('chart') };
}

function writeHash(id, from, chart) {
  const params = new URLSearchParams({ i: id, from, chart });
  history.replaceState(null, '', `#${params.toString()}`);
}

async function load(file) {
  if (!cache.has(file)) cache.set(file, await import(`../data/${file}.js`));
  return cache.get(file);
}

function metaOf(id) {
  return indicators.find((d) => `${d.file}.${d.key}` === id) ?? indicators[0];
}

function figure(value, meta) {
  if (value === null || value === undefined) return '—';
  const body = `${meta.prefix ?? ''}${num(value, meta.digits ?? 1)}`;
  return `${body}${meta.suffix ? `<small> ${meta.suffix}</small>` : ''}`;
}

function paint(meta, series, startYear, chartType) {
  const host = document.getElementById('chart');
  const windowed = since(series, startYear);
  const opts = {
    height: 320,
    digits: meta.digits ?? 1,
    suffix: meta.suffix ?? '',
    zero: Boolean(meta.zero),
    title: `${meta.label}, ${windowed.from} to ${windowed.from + windowed.v.length - 1}`,
  };
  if (chartType === 'bar') barChart(host, { ...opts, s: windowed });
  else lineChart(host, { ...opts, series: [{ label: meta.label, s: windowed, color: 'var(--green)' }], area: true });

  const values = windowed.v.map((v, i) => ({ year: windowed.from + i, value: v })).filter((d) => d.value !== null && d.value !== undefined);
  const end = latest(windowed);
  const first = values[0] ?? { year: windowed.from, value: null };
  const high = values.reduce((a, b) => (b.value > a.value ? b : a), values[0] ?? { year: 0, value: null });
  const low = values.reduce((a, b) => (b.value < a.value ? b : a), values[0] ?? { year: 0, value: null });

  document.getElementById('series-title').textContent = meta.label;
  document.getElementById('series-note').textContent = meta.unit;
  document.getElementById('out-latest').innerHTML = figure(end.value, meta);
  document.getElementById('out-latest-year').innerHTML = `<b>${end.year}</b>`;
  document.getElementById('out-latest-note').textContent = meta.code;
  const change = end.value !== null && first.value !== null ? end.value - first.value : null;
  document.getElementById('out-change').innerHTML = change === null ? '—' : `${signed(change, meta.digits ?? 1)}${meta.suffix ? `<small> ${meta.suffix}</small>` : ''}`;
  document.getElementById('out-change-years').textContent = `${first.year} to ${end.year}`;
  const years = end.year - first.year;
  document.getElementById('out-change-yearly').textContent =
    years > 0 && change !== null ? `${signed(change / years, meta.digits ?? 1)} a year` : '';
  document.getElementById('out-high').innerHTML = figure(high.value, meta);
  document.getElementById('out-high-year').innerHTML = `<b>${high.year}</b>`;
  document.getElementById('out-low').innerHTML = figure(low.value, meta);
  document.getElementById('out-low-year').innerHTML = `<b>${low.year}</b>`;
  document.getElementById('series-source').innerHTML =
    `<b>Source:</b> World Bank WDI, ${meta.code} · ${windowed.from}–${windowed.from + windowed.v.length - 1} · retrieved 28 Nov 2026`;

  seriesTable(document.getElementById('table-explorer'), {
    columns: [{ label: `${meta.label}${meta.suffix ? ` (${meta.suffix.trim()})` : ''}`, s: series, digits: meta.digits ?? 1 }],
    caption: 'Every year the series covers, newest first, including years outside the chart window.',
    title: `${meta.label} by year`,
  });
}

let current = { id: null, from: 0, chart: 'line' };

async function render(id, startYear, chartType) {
  const meta = metaOf(id);
  current = { id: `${meta.file}.${meta.key}`, from: startYear, chart: chartType };
  pick.value = current.id;
  fromSelect.value = String(startYear);
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.chart === chartType));
  const module = await load(meta.file);
  paint(meta, module[meta.key], startYear, chartType);
  for (const row of document.querySelectorAll('.reg-row')) row.classList.toggle('is-active', row.dataset.id === current.id);
  writeHash(current.id, startYear, chartType);
}

// The register: all 43 series at once, each row carrying its newest figure, its year and its shape,
// and each row redrawing the chart above it instead of leading away from the page.
async function paintRegister() {
  const host = document.getElementById('series-register');
  if (!host) return;
  const files = ['population', 'economy', 'work', 'society'];
  const modules = Object.fromEntries(await Promise.all(files.map(async (file) => [file, await load(file)])));
  for (const group of Object.keys(groupTitles)) {
    const block = document.createElement('div');
    block.className = 'reg-block';
    const head = document.createElement('h3');
    head.textContent = groupTitles[group];
    block.append(head);
    for (const meta of indicators.filter((d) => d.group === group)) {
      const series = modules[meta.file][meta.key];
      const end = latest(series);
      const row = document.createElement('a');
      row.className = 'reg-row';
      row.href = `#i=${meta.file}.${meta.key}&from=0&chart=line`;
      row.dataset.id = `${meta.file}.${meta.key}`;
      row.innerHTML = `<span class="reg-name">${meta.label}<small>${meta.code}</small></span>
        <span class="reg-figure">${figure(end.value, meta)}<span class="reg-year">${end.year}</span></span>
        <span class="reg-spark"></span>`;
      sparkline(row.querySelector('.reg-spark'), { s: series, width: 96, height: 22 });
      row.addEventListener('click', (event) => {
        event.preventDefault();
        render(row.dataset.id, Number(fromSelect.value), current.chart);
        document.getElementById('chart').scrollIntoView({ block: 'center' });
      });
      block.append(row);
    }
    host.append(block);
  }
}

pick.addEventListener('change', () => render(pick.value, Number(fromSelect.value), current.chart));
fromSelect.addEventListener('change', () => render(current.id, Number(fromSelect.value), current.chart));
for (const button of buttons) button.addEventListener('click', () => render(current.id, Number(fromSelect.value), button.dataset.chart));

const initial = readHash();
await render(initial.id ?? 'economy.gdppc', Number(initial.from ?? 0), initial.chart === 'bar' ? 'bar' : 'line');
await paintRegister();

window.__shotReady = true;
