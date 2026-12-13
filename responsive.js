// Responsive menu: a ☰ button on small screens, tap-to-open sub-menus.
// Uses document-level delegation so it keeps working if lang.js rebuilds the page body.
(() => {
  const MQ = matchMedia('(max-width: 900px)');
  const label = open => {
    const en = document.documentElement.lang === 'en';
    return en ? (open ? 'Close menu' : 'Open menu') : (open ? 'إغلاق القائمة' : 'فتح القائمة');
  };

  function ensureButton() {
    const nw = document.querySelector('header .nw');
    const menu = nw && nw.querySelector('.m');
    if (!menu || nw.querySelector('.nav-toggle')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nav-toggle';
    b.textContent = '\u2630';
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', label(false));
    nw.insertBefore(b, menu);
  }

  function closeAll() {
    document.querySelectorAll('.m.open,.m>li.open').forEach(e => e.classList.remove('open'));
    const b = document.querySelector('.nav-toggle');
    if (b) { b.textContent = '\u2630'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', label(false)); }
  }

  // runs before effects.js (document is below window in the bubble path)
  document.addEventListener('click', e => {
    const b = e.target.closest('.nav-toggle');
    if (b) {
      const m = document.querySelector('header .m');
      const open = m.classList.toggle('open');
      b.textContent = open ? '\u2715' : '\u2630';
      b.setAttribute('aria-expanded', String(open));
      b.setAttribute('aria-label', label(open));
      if (!open) m.querySelectorAll('li.open').forEach(li => li.classList.remove('open'));
      return;
    }
    // on small screens the first tap on a parent item expands its sub-menu
    const a = e.target.closest('.m>li>a');
    if (a && MQ.matches && a.nextElementSibling && a.nextElementSibling.classList.contains('dd')) {
      const li = a.parentElement;
      if (!li.classList.contains('open')) {
        e.preventDefault();
        li.parentElement.querySelectorAll(':scope>li.open').forEach(x => x.classList.remove('open'));
        li.classList.add('open');
      }
    }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  const onChange = () => { if (!MQ.matches) closeAll(); };
  MQ.addEventListener ? MQ.addEventListener('change', onChange) : MQ.addListener(onChange);

  ensureButton();
  document.addEventListener('DOMContentLoaded', ensureButton);
})();
