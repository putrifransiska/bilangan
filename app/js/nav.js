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
