// The front page: four charts from the eight headline series. Everything else on the page is
// written into the HTML, so the numbers a reader scrolls past do not wait for a script.

import { lineChart, barChart } from './chart.js';
import { drawSparks } from './sparks.js';
import * as overview from '../data/overview.js';

// The front page carries the same finder as the explorer's register: type a name, a World Bank code
// or a few words of a definition, and the matches appear under the box before you press anything.
// A link to the whole register carries the query as #q, so a search can be linked or bookmarked.
let topics = null;
// shortcut: the finder's index is 4.5 KB of the first load for a box most readers never touch, so it
// is imported the first time one does; upgrade when a first keystroke's 60 ms matters.
const topicsIndex = () => (topics ??= import('./topics.js'));

async function mountFind() {
  const form = document.getElementById('find-form');
  const input = document.getElementById('find-q');
  const out = document.getElementById('find-out');
  if (!form || !input || !out) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const hits = async (q) => {
    const { indicators } = await topicsIndex();
    const n = q.toLowerCase();
    return indicators.filter((m) => `${m.label} ${m.code} ${m.group} ${m.def ?? ''}`.toLowerCase().includes(n));
  };
  let asked = '';
  const render = async () => {
    const q = input.value.trim();
    asked = q;
    if (!q) { out.innerHTML = ''; return; }
    const found = await hits(q);
    if (asked !== q) return;
    if (!found.length) { out.innerHTML = `<p class="find-empty">Nothing here matches “${esc(q)}”.</p>`; return; }
    out.innerHTML = found.slice(0, 5).map((m) => `<a class="find-hit" href="explorer.html#i=${m.file}.${m.key}">${esc(m.label)}<small>${esc(m.code)} · ${esc(m.unit)}</small></a>`).join('')
      + `<a class="find-all" href="explorer.html#q=${encodeURIComponent(q)}">${found.length === 1 ? 'Open it in Explore' : `All ${found.length} matches in Explore`}</a>`;
  };
  input.addEventListener('input', render);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (q) location.href = `explorer.html#q=${encodeURIComponent(q)}`;
  });
  const seeded = new URLSearchParams(location.hash.replace(/^#/, '')).get('q');
  if (seeded) { input.value = seeded; await render(); }
}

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
await mountFind();

window.__shotReady = true;
