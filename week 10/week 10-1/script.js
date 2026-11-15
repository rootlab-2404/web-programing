// Portfolio interactions: dark mode toggle, project filter, active menu link.

// 1. Dark mode toggle (remembers the choice)
const root = document.documentElement;
const themeBtn = document.getElementById('theme-btn');

function currentTheme() {
  if (root.dataset.theme) return root.dataset.theme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function showTheme(theme) {
  const dark = theme === 'dark';
  themeBtn.setAttribute('aria-pressed', String(dark));
  themeBtn.querySelector('.label').textContent = dark ? 'Light mode' : 'Dark mode';
}

themeBtn.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('an-theme', next); } catch (e) { /* storage blocked: still works for this visit */ }
  showTheme(next);
});
showTheme(currentTheme());

// 2. Project filter
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('#cards .card');
const status = document.getElementById('filter-status');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.tags.split(' ').includes(filter);
      card.hidden = !match;
      if (match) shown++;
    });
    status.textContent = filter === 'all'
      ? `Showing all ${shown} projects`
      : `Showing ${shown} ${shown === 1 ? 'project' : 'projects'} tagged "${chip.textContent}"`;
  });
});

// 3. Highlight the menu link for the section on screen
const links = document.querySelectorAll('.menu a');
const sections = [...links].map((a) => document.querySelector(a.getAttribute('href')));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        const on = a.getAttribute('href') === '#' + entry.target.id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => s && observer.observe(s));
}
