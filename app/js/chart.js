// The chart engine: hand-built SVG, no library, no canvas. Each function draws into a host element
// and reads its colours from the stylesheet, so a series is the same green on every page.
// Three shapes cover the site: a line over time, a bar per year, and a stacked share bar.

import { num, lastYear, latest } from './format.js';

const W = 640;
const PAD = { top: 20, right: 62, bottom: 26, left: 46 };

// Charts are drawn at the width they occupy, one viewBox unit to one pixel, so the 11px labels stay
// 11px on a phone and on a wide screen instead of being scaled with the picture. A resize redraws.
const live = [];
let resizeTimer;

function widthOf(host) {
  return host && host.clientWidth ? Math.max(300, Math.round(host.clientWidth)) : W;
}

function remember(host, draw) {
  const known = live.find((entry) => entry.host === host);
  if (known) known.draw = draw;
  else live.push({ host, draw });
  if (typeof window !== 'undefined' && !resizeTimer) {
    resizeTimer = window.setTimeout(() => {
      resizeTimer = 0;
      for (const entry of live) if (entry.host.isConnected) entry.draw();
    }, 160);
  }
}

function axisTicks(lo, hi, count = 5) {
  const span = hi - lo || 1;
  const raw = span / (count - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / magnitude;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * magnitude;
  const start = Math.round(lo / step) * step;
  const ticks = [];
  for (let t = start; t <= hi + step * 0.001; t += step) ticks.push(Number(t.toFixed(6)));
  if (ticks[ticks.length - 1] < hi - step * 0.001) ticks.push(Number((ticks[ticks.length - 1] + step).toFixed(6)));
  return ticks;
}

function yearTicks(from, to) {
  const span = to - from;
  const step = span <= 12 ? Math.max(1, Math.round(span / 6)) : span <= 34 ? 5 : 10;
  const ticks = [];
  for (let y = Math.ceil(from / step) * step; y <= to; y += step) ticks.push(y);
  return ticks;
}

function decimalsFor(step) {
  if (step >= 1) return 0;
  if (step >= 0.1) return 1;
  return 2;
}

/** 1, 2 and 5 within each decade: the ticks that make a log axis read as "ten times", not as numbers. */
function logTicks(lo, hi) {
  const out = [];
  const first = Math.floor(Math.log10(lo));
  const last = Math.ceil(Math.log10(hi));
  for (let e = first; e <= last; e++) {
    for (const m of [1, 2, 5]) {
      const v = m * Math.pow(10, e);
      if (v >= lo * 0.999 && v <= hi * 1.001) out.push(v);
    }
  }
  return out.length >= 2 ? out : [lo, hi];
}

function svg(inner, { width = W, height, label }) {
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">${inner}</svg>`;
}

function escapeText(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * A line chart over time. series: [{ label, s: {from, v}, color, dash }],
 * opts: height, zero, digits, suffix, annotate: [{year, text}], area, yMin, yMax, title.
 */
export function lineChart(host, opts, replay = false) {
  const W = widthOf(host);
  const { series, height = 250, zero = false, digits = 1, suffix = '', annotate = [], area = true, title = 'chart' } = opts;
  const from = Math.min(...series.map((d) => d.s.from));
  const to = Math.max(...series.map((d) => lastYear(d.s)));
  const values = series.flatMap((d) => d.s.v).filter((v) => v !== null && v !== undefined);
  let lo = opts.yMin !== undefined ? opts.yMin : Math.min(...values);
  let hi = opts.yMax !== undefined ? opts.yMax : Math.max(...values);
  if (zero) {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  const breathing = (hi - lo) * 0.05 || Math.abs(hi || 1) * 0.1;
  if (opts.yMin === undefined) lo -= breathing;
  if (opts.yMax === undefined) hi += breathing;
  if (opts.log) {
    const positive = values.filter((v) => v > 0);
    lo = Math.max(lo, Math.min(...positive) * 0.8);
    hi = Math.max(hi, lo * 1.1);
  }
  const log = Boolean(opts.log);
  const ticks = log ? logTicks(lo, hi) : axisTicks(lo, hi, 5);
  const low = ticks[0];
  const high = ticks[ticks.length - 1];
  const innerW = W - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;
  const xOf = (year) => PAD.left + ((year - from) / (to - from || 1)) * innerW;
  const yOf = log
    ? (value) => PAD.top + innerH - ((Math.log10(Math.max(value, low)) - Math.log10(low)) / (Math.log10(high) - Math.log10(low) || 1)) * innerH
    : (value) => PAD.top + innerH - ((value - low) / (high - low || 1)) * innerH;
  const tickDigits = log ? (high >= 1000 ? 0 : high >= 1 ? 0 : 2) : decimalsFor((high - low) / 5);
  const parts = [];
  const ends = [];

  for (const t of ticks) {
    parts.push(`<line class="grid-line" x1="${PAD.left}" y1="${yOf(t).toFixed(1)}" x2="${W - PAD.right}" y2="${yOf(t).toFixed(1)}"></line>`);
    parts.push(`<text x="${PAD.left - 8}" y="${(yOf(t) + 3.5).toFixed(1)}" text-anchor="end">${num(t, tickDigits)}</text>`);
  }
  if (!log && low < 0 && high > 0) {
    parts.push(`<line class="zero-line" x1="${PAD.left}" y1="${yOf(0).toFixed(1)}" x2="${W - PAD.right}" y2="${yOf(0).toFixed(1)}"></line>`);
  }
  parts.push(`<line class="axis-line" x1="${PAD.left}" y1="${PAD.top + innerH}" x2="${W - PAD.right}" y2="${PAD.top + innerH}"></line>`);
  for (const y of yearTicks(from, to)) {
    parts.push(`<text x="${xOf(y).toFixed(1)}" y="${height - 8}" text-anchor="middle">${y}</text>`);
  }

  for (const d of series) {
    const runs = [];
    let run = [];
    d.s.v.forEach((value, i) => {
      if (value === null || value === undefined) {
        if (run.length) runs.push(run);
        run = [];
        return;
      }
      run.push([xOf(d.s.from + i), yOf(value)]);
    });
    if (run.length) runs.push(run);
    const stroke = d.color || 'var(--green)';
    const dash = d.dash ? ` stroke-dasharray="${d.dash}"` : '';
    for (const points of runs) {
      const line = points.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
      if (area && !d.dash) {
        const floor = yOf(Math.max(low, zero ? 0 : low)).toFixed(1);
        parts.push(`<path class="series-area" d="${line} L${points[points.length - 1][0].toFixed(1)} ${floor} L${points[0][0].toFixed(1)} ${floor} Z" fill="${stroke}" fill-opacity="0.09"></path>`);
      }
      parts.push(`<path class="series-line" d="${line}" stroke="${stroke}"${dash}></path>`);
    }
    const end = latest(d.s);
    if (end.value !== null) {
      const cx = xOf(end.year);
      const cy = yOf(end.value);
      parts.push(`<circle class="end-dot" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.4" fill="${stroke}"></circle>`);
      ends.push({ cx, cy, text: `${num(end.value, digits)}${suffix}` });
    }
  }

  // End labels are pushed apart so that two countries whose lines end a dollar apart stay readable.
  ends.sort((a, b) => a.cy - b.cy);
  for (let i = 1; i < ends.length; i++) {
    if (ends[i].cy - ends[i - 1].cy < 12.5) ends[i].cy = ends[i - 1].cy + 12.5;
  }
  for (const label of ends) {
    parts.push(`<text class="end-label" x="${(label.cx + 8).toFixed(1)}" y="${(label.cy + 4).toFixed(1)}">${label.text}</text>`);
  }

  for (const a of annotate) {
    if (a.year < from || a.year > to) continue;
    const cx = xOf(a.year);
    parts.push(`<line class="annot-line" x1="${cx.toFixed(1)}" y1="${PAD.top + 6}" x2="${cx.toFixed(1)}" y2="${PAD.top + innerH}"></line>`);
    parts.push(`<text class="annot-text" x="${(cx + 4).toFixed(1)}" y="${PAD.top + 12}">${escapeText(a.text)}</text>`);
  }

  if (host) {
    if (!replay) remember(host, () => lineChart(host, opts, true));
    host.innerHTML = svg(parts.join(''), { width: W, height, label: title });
  }
  return host;
}

/** A bar per year, zero always on the axis so that a fall and a rise read the same. */
export function barChart(host, opts, replay = false) {
  const W = widthOf(host);
  const { s, height = 250, color = 'var(--green)', digits = 1, suffix = '', title = 'chart', annotate = [] } = opts;
  const from = s.from;
  const to = lastYear(s);
  const values = s.v.filter((v) => v !== null && v !== undefined);
  let lo = Math.min(0, ...values);
  let hi = Math.max(0, ...values);
  const breathing = (hi - lo) * 0.12 || 1;
  lo -= breathing;
  hi += breathing;
  const ticks = axisTicks(lo, hi, 5);
  const low = ticks[0];
  const high = ticks[ticks.length - 1];
  const innerW = W - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;
  const xOf = (year) => PAD.left + ((year - from) / (to - from || 1)) * innerW;
  const yOf = (value) => PAD.top + innerH - ((value - low) / (high - low || 1)) * innerH;
  const zeroY = yOf(0);
  const slot = innerW / (to - from + 1);
  const barW = Math.max(2.2, slot * 0.66);
  const parts = [];

  for (const t of ticks) {
    parts.push(`<line class="grid-line" x1="${PAD.left}" y1="${yOf(t).toFixed(1)}" x2="${W - PAD.right}" y2="${yOf(t).toFixed(1)}"></line>`);
    parts.push(`<text x="${PAD.left - 8}" y="${(yOf(t) + 3.5).toFixed(1)}" text-anchor="end">${num(t, decimalsFor((high - low) / 5))}</text>`);
  }
  s.v.forEach((value, i) => {
    if (value === null || value === undefined) return;
    const year = from + i;
    const x = xOf(year) - barW / 2;
    const y = Math.min(yOf(value), zeroY);
    const h = Math.max(1.2, Math.abs(yOf(value) - zeroY));
    parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${value < 0 ? 'var(--rust)' : color}" fill-opacity="0.85" rx="1"></rect>`);
  });
  parts.push(`<line class="axis-line" x1="${PAD.left}" y1="${zeroY.toFixed(1)}" x2="${W - PAD.right}" y2="${zeroY.toFixed(1)}"></line>`);
  for (const y of yearTicks(from, to)) {
    parts.push(`<text x="${xOf(y).toFixed(1)}" y="${height - 8}" text-anchor="middle">${y}</text>`);
  }
  for (const a of annotate) {
    if (a.year < from || a.year > to) continue;
    const cx = xOf(a.year);
    parts.push(`<text class="annot-text" x="${(cx + 4).toFixed(1)}" y="${PAD.top + 12}">${escapeText(a.text)}</text>`);
  }
  const last = latest(s);
  if (last.value !== null) {
    parts.push(`<text class="end-label" x="${(xOf(last.year) + barW / 2 + 6).toFixed(1)}" y="${(yOf(last.value) - 4).toFixed(1)}">${num(last.value, digits)}${suffix}</text>`);
  }
  if (host) {
    if (!replay) remember(host, () => barChart(host, opts, true));
    host.innerHTML = svg(parts.join(''), { width: W, height, label: title });
  }
  return host;
}

/** One horizontal bar cut into parts, for "where the economy's output comes from". */
export function shareBar(host, opts, replay = false) {
  const W = widthOf(host);
  const { parts: slices, height = 54, title = 'share' } = opts;
  const total = slices.reduce((sum, d) => sum + (d.value || 0), 0) || 1;
  const innerW = W - PAD.left - PAD.right;
  let x = PAD.left;
  const shapes = [];
  const labels = [];
  slices.forEach((d, i) => {
    const w = ((d.value || 0) / total) * innerW;
    shapes.push(`<rect x="${x.toFixed(1)}" y="12" width="${Math.max(0, w - 2).toFixed(1)}" height="20" fill="${d.color}" fill-opacity="0.88" rx="1"></rect>`);
    labels.push(`<text x="${(x + 1).toFixed(1)}" y="47">${escapeText(d.label)}</text>`);
    labels.push(`<text x="${(x + 1).toFixed(1)}" y="61" class="end-label" style="font-size:11px">${num(d.value, 1)}%</text>`);
    x += w;
  });
  if (host) {
    if (!replay) remember(host, () => shareBar(host, opts, true));
    host.innerHTML = svg(shapes.join('') + labels.join(''), { width: W, height, label: title });
  }
  return host;
}

/** A tiny line for a stat card, no axes: the shape of a decade, at a glance. */
export function sparkline(host, opts) {
  const { s, color = 'var(--green)', width = 120, height = 30, stretch = false } = opts;
  const values = s.v.filter((v) => v !== null && v !== undefined);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const xOf = (i) => (i / (s.v.length - 1 || 1)) * (width - 2) + 1;
  const yOf = (v) => height - 2 - ((v - lo) / (hi - lo || 1)) * (height - 4);
  const points = [];
  s.v.forEach((v, i) => {
    if (v === null || v === undefined) return;
    points.push(`${points.length ? 'L' : 'M'}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`);
  });
  if (host) {
    host.innerHTML = `<svg class="chart spark" viewBox="0 0 ${width} ${height}"${stretch ? ' preserveAspectRatio="none"' : ''} role="img" aria-label="trend">${`<path d="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"></path>`}</svg>`;
  }
  return host;
}
