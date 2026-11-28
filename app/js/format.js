// Number and series helpers. Every figure the site prints goes through one of these, so that the
// same series is written the same way on every page (tabular figures, one decimal, no stray zeroes).

const cache = new Map();

function formatter(digits) {
  let f = cache.get(digits);
  if (!f) {
    f = new Intl.NumberFormat('en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits });
    cache.set(digits, f);
  }
  return f;
}

/** A plain figure: 1,234.5 — or an em dash where the bank publishes nothing. */
export function num(value, digits = 1) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return formatter(digits).format(value);
}

export function pct(value, digits = 1) {
  return value === null || value === undefined ? '—' : `${num(value, digits)}%`;
}

/** A change, with its sign: +5.1%, −2.1%. */
export function signed(value, digits = 1) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${num(Math.abs(value), digits)}`;
}

/** US dollars, written the way a reader says them: $5,060 people-sized, $1.45 trillion country-sized. */
export function usd(value) {
  if (value === null || value === undefined) return '—';
  if (value >= 1e12) return `$${num(value / 1e12, 2)} trillion`;
  if (value >= 1e9) return `$${num(value / 1e9, 1)} billion`;
  if (value >= 1e6) return `$${num(value / 1e6, 1)} million`;
  return `$${num(value, 0)}`;
}

/** The last year a series has a figure for, and that figure. */
export function latest(s) {
  for (let i = s.v.length - 1; i >= 0; i--) if (s.v[i] !== null && s.v[i] !== undefined) return { year: s.from + i, value: s.v[i] };
  return { year: s.from, value: null };
}

/** The first year a series has a figure for. */
export function earliest(s) {
  for (let i = 0; i < s.v.length; i++) if (s.v[i] !== null && s.v[i] !== undefined) return { year: s.from + i, value: s.v[i] };
  return { year: s.from, value: null };
}

export function valueAt(s, year) {
  const v = s.v[year - s.from];
  return v === undefined ? null : v;
}

export function lastYear(s) {
  return s.from + s.v.length - 1;
}

/** Change between the latest figure and the one `back` years earlier, in the series' own unit. */
export function changeOver(s, back = 10) {
  const end = latest(s);
  const start = valueAt(s, end.year - back);
  if (start === null || end.value === null) return null;
  return end.value - start;
}

/** Compound annual growth, per cent a year. */
export function cagr(s, back) {
  const end = latest(s);
  const start = valueAt(s, end.year - back);
  if (!start || end.value === null) return null;
  return (Math.pow(end.value / start, 1 / back) - 1) * 100;
}

/** The same series from a later year: a chart that starts in 1980 so one outlier cannot flatten it. */
export function since(s, year) {
  const cut = Math.max(0, year - s.from);
  return { from: s.from + cut, v: s.v.slice(cut) };
}

/** A slice of years, for a chart that should stop before the present. */
export function between(s, yearFrom, yearTo) {
  const a = Math.max(0, yearFrom - s.from);
  const b = Math.min(s.v.length, yearTo - s.from + 1);
  return { from: s.from + a, v: s.v.slice(a, b) };
}

export function yearRange(s) {
  return `${earliest(s).year}–${latest(s).year}`;
}

/** Fill a text node by id; the pages keep their prose in the HTML and only their figures here. */
export function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
