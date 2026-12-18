/* Wizstar Radar public overview — tiny progressive enhancements.
   The page is fully readable without JavaScript; this only polishes navigation. */
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  if (header) {
    let ticking = false;
    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    const summary = menu.querySelector('summary');
    const close = () => { if (menu.open) menu.open = false; };

    document.addEventListener('pointerdown', (event) => {
      if (menu.open && !menu.contains(event.target)) close();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) {
        close();
        if (summary) summary.focus();
      }
    });

    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));

    const desktop = window.matchMedia('(min-width: 901px)');
    const handleBreakpoint = (event) => { if (event.matches) close(); };
    if (typeof desktop.addEventListener === 'function') {
      desktop.addEventListener('change', handleBreakpoint);
    } else if (typeof desktop.addListener === 'function') {
      desktop.addListener(handleBreakpoint);
    }
  }
})();
