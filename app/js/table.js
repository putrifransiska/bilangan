// Tables built from the same series the charts draw, so a reader can check any figure a chart shows.

import { num, lastYear } from './format.js';

/**
 * One row per year, newest first. columns: [{ label, s, digits, suffix }].
 * `every` thins the rows (every 5 for a sixty-year series); `from` starts the table later.
 */
export function seriesTable(host, { columns, caption = '', from, every = 1, title = 'data table' }) {
  const start = from ?? Math.max(...columns.map((c) => c.s.from));
  const end = Math.min(...columns.map((c) => lastYear(c.s)));
  const rows = [];
  for (let year = end; year >= start; year--) {
    if ((end - year) % every !== 0) continue;
    const values = columns.map((c) => c.s.v[year - c.s.from]);
    if (values.every((v) => v === null || v === undefined)) continue;
    rows.push(
      `<tr><td class="y">${year}</td>${values
        .map((v, i) => `<td>${v === null || v === undefined ? '—' : num(v, columns[i].digits ?? 1) + (columns[i].suffix ?? '')}</td>`)
        .join('')}</tr>`,
    );
  }
  host.innerHTML = `
    <div class="tablewrap"><table>
      ${caption ? `<caption>${caption}</caption>` : ''}
      <thead><tr><th scope="col">Year</th>${columns.map((c) => `<th scope="col">${c.label}</th>`).join('')}</tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table></div>`;
  host.setAttribute('aria-label', title);
  return host;
}

/** A ranked cross-country table: rows sorted high to low by value. */
export function rankTable(host, { rows, caption = '', digits = 1, suffix = '', title = 'ranking' }) {
  const sorted = [...rows].sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
  host.innerHTML = `
    <div class="tablewrap"><table>
      ${caption ? `<caption>${caption}</caption>` : ''}
      <thead><tr><th scope="col">Country</th><th scope="col">Latest</th><th scope="col">Year</th></tr></thead>
      <tbody>${sorted
        .map(
          (r) =>
            `<tr><td>${r.name}</td><td>${r.value === null ? '—' : num(r.value, digits) + suffix}</td><td class="y">${r.year ?? '—'}</td></tr>`,
        )
        .join('')}</tbody>
    </table></div>`;
  host.setAttribute('aria-label', title);
  return host;
}

/** A CSV of rows a table already holds, so a reader can take the numbers away. */
export function downloadCsv(name, rows) {
  const cell = (v) => {
    const text = v === null || v === undefined ? '' : String(v);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const body = rows.map((row) => row.map(cell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\ufeff${body}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
