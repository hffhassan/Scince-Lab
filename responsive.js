// Responsive menu: a ☰ button on small screens, tap-to-open sub-menus.
// Uses document-level delegation so it keeps working if lang.js rebuilds the page body.
(() => {
  const MQ = matchMedia('(max-width: 900px)');
  const TOUCH = matchMedia('(hover: none)');
  const touchy = () => MQ.matches || TOUCH.matches;
  const label = open => {
    const en = document.documentElement.lang === 'en';
    return en ? (open ? 'Close menu' : 'Open menu') : (open ? 'إغلاق القائمة' : 'فتح القائمة');
  };

  function ensureLibraryLink() {
    const menu = document.querySelector('header .m');
    if (menu && !menu.querySelector('a[href="/science-library"]')) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '/science-library';
      link.innerHTML = '<span class="lang-ar">المكتبة العلمية</span><span class="lang-en">Science Library</span>';
      item.appendChild(link);
      const settings = menu.querySelector('a[href="/settings"]')?.parentElement;
      if (settings) menu.insertBefore(item, settings); else menu.appendChild(item);
    }
  }

  function ensurePortableGuideLink() {
    const menu = document.querySelector('header .m');
    const support = menu?.querySelector('a[href="/installwindows"]');
    const dropdown = support?.nextElementSibling;
    if (!dropdown || !dropdown.classList.contains('dd') || dropdown.querySelector('a[href="/portableguide"]')) return;
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = '/portableguide';
    link.innerHTML = '<span class="lang-ar">دليل النسخة المحمولة</span><span class="lang-en">Portable edition guide</span>';
    item.appendChild(link);
    dropdown.appendChild(item);
  }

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
    // touch screens / narrow screens: ONE tap on a parent item opens or closes its sub-menu
    // (no navigation, no long-press needed)
    const a = e.target.closest('.m>li>a');
    if (a && touchy() && a.nextElementSibling && a.nextElementSibling.classList.contains('dd')) {
      e.preventDefault();
      const li = a.parentElement, was = li.classList.contains('open');
      li.parentElement.querySelectorAll(':scope>li.open').forEach(x => x.classList.remove('open'));
      if (!was) li.classList.add('open');
      return;
    }
    // tap outside the menu closes any open sub-menu
    if (!e.target.closest('.m')) document.querySelectorAll('.m>li.open').forEach(x => x.classList.remove('open'));
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  const onChange = () => { if (!MQ.matches) closeAll(); };
  MQ.addEventListener ? MQ.addEventListener('change', onChange) : MQ.addListener(onChange);

  ensureLibraryLink();
  ensurePortableGuideLink();
  ensureButton();
  document.addEventListener('DOMContentLoaded', () => { ensureLibraryLink(); ensurePortableGuideLink(); ensureButton(); });
})();
