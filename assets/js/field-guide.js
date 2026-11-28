// Controls are revealed only when JavaScript is available. Photographs remain links without it.
(() => {
  'use strict';
  const one = (selector, parent = document) => parent.querySelector(selector);
  const many = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const root = document.documentElement;
  const mode = one('#mode');
  function setMode(night) {
    root.dataset.mode = night ? 'night' : 'day';
    mode.setAttribute('aria-pressed', String(night));
    mode.title = night ? 'Switch to day theme' : 'Switch to night theme';
    one('meta[name="theme-color"]').content = night ? '#141f1a' : '#f7f5eb';
  }
  setMode(root.dataset.mode === 'night');
  mode.hidden = false;
  mode.addEventListener('click', () => {
    setMode(root.dataset.mode !== 'night');
    try { localStorage.setItem('ms-field-mode', root.dataset.mode); } catch { /* Storage is optional. */ }
  });

  const views = many('[data-view]');
  one('.drawing-tools').hidden = false;
  views.forEach(button => button.addEventListener('click', () => {
    views.forEach(choice => {
      const active = choice === button;
      choice.setAttribute('aria-pressed', String(active));
      one(`#${choice.dataset.view}-view`).style.display = active ? 'inline' : 'none';
    });
  }));

  const filters = many('[data-filter]');
  const records = many('.record');
  one('.filters').hidden = false;
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    const category = button.dataset.filter;
    records.forEach(record => { record.hidden = category !== 'All' && record.dataset.kind !== category; });
    const count = records.filter(record => !record.hidden).length;
    one('#filter-status').textContent = `${count} photographs shown: ${category}.`;
  }));

  const dialog = one('#viewer');
  if (typeof dialog.showModal !== 'function') return;
  const largePhoto = one('#large-photo');
  records.forEach(record => {
    const link = one('.photo', record);
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      largePhoto.src = link.href;
      largePhoto.alt = one('img', link).alt;
      one('#photo-title').textContent = one('h3', record).textContent;
      one('#photo-caption').textContent = one('p', record).textContent;
      dialog.showModal();
    });
  });
  dialog.addEventListener('close', () => largePhoto.removeAttribute('src'));
})();
