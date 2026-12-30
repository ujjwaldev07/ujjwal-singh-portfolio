// Switch and persist the site's color theme without third-party dependencies.
(() => {
  const storageKey = 'portfolio-color-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const isTheme = value => value === 'light' || value === 'dark';
  let choice = null;
  try {
    const saved = localStorage.getItem(storageKey);
    if (isTheme(saved)) choice = saved;
  } catch { /* Theme switching still works when storage is disabled. */ }

  function applyTheme() {
    const theme = choice || (systemTheme.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const next = theme === 'dark' ? 'light' : 'dark';
    const label = 'Switch to ' + next + ' mode';
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.setAttribute('aria-label', label);
      button.title = label;
      const text = button.querySelector('.theme-label');
      if (text) text.textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
    });
  }
  // Runs before the stylesheet loads to avoid a flash of the opposite theme.
  applyTheme();
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(storageKey, choice); } catch {}
        applyTheme();
      });
    });
    applyTheme();
  });
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      choice = isTheme(event.newValue) ? event.newValue : null;
      applyTheme();
    }
  });
})();
