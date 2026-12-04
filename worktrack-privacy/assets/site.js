(() => {
  'use strict';
  const select = document.querySelector('[data-theme-select]');
  if (!select) return;
  const apply = value => {
    if (value === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    select.value = value;
  };
  let saved = 'system';
  try { saved = localStorage.getItem('worktrack-theme') || 'system'; } catch (_) { /* Private storage may be unavailable. */ }
  apply(['light', 'dark'].includes(saved) ? saved : 'system');
  select.hidden = false;
  select.addEventListener('change', () => {
    apply(select.value);
    try {
      if (select.value === 'system') localStorage.removeItem('worktrack-theme');
      else localStorage.setItem('worktrack-theme', select.value);
    } catch (_) { /* The current page still changes without persistence. */ }
  });
})();
