// Marks the chapter a reader is in, and keeps the phone's nav strip honest when a page is opened
// from a deep link: the link is chosen by the page's own data-page attribute, not by the file name.

const page = document.body.dataset.page;

for (const link of document.querySelectorAll('.nav-list a[data-nav]')) {
  if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
}

// On a narrow screen the chapter the reader is in is scrolled into view inside the nav strip.
const current = document.querySelector('.nav-list a[aria-current="page"]');
if (current && current.scrollIntoView) {
  const strip = current.closest('.nav-list');
  const offscreen = current.offsetLeft + current.offsetWidth > strip.clientWidth;
  if (offscreen) current.scrollIntoView({ block: 'nearest', inline: 'center' });
}

// The masthead's other job: the day and night switch. The choice is remembered, and a first visit
// follows the reader's own screen, so the almanac opens dark for someone who reads at night.
const THEME_KEY = 'bilangan.theme';

function rememberedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function preferredTheme() {
  if (rememberedTheme()) return rememberedTheme();
  const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return dark ? 'night' : 'day';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.querySelector('.theme-switch');
  if (!button) return;
  const night = theme === 'night';
  button.textContent = night ? 'Day' : 'Night';
  button.setAttribute('aria-pressed', String(night));
  button.title = night ? 'Switch to the paper edition' : 'Switch to the night edition';
}

const strip = document.querySelector('.nav-strip .wrap');
if (strip) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-switch';
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'night' ? 'day' : 'night';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // a browser that refuses storage still switches for this page
    }
    applyTheme(next);
  });
  strip.append(button);
}

applyTheme(preferredTheme());
