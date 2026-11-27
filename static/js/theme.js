function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (document.body) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
  }
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('bodhi-theme', next);
  applyTheme(next);
}

(function initTheme() {
  const saved = localStorage.getItem('bodhi-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = (saved === 'dark' || (!saved && prefersDark)) ? 'dark' : 'light';
  applyTheme(initial);
})();
