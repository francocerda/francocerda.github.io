/* ============================================================
   command-palette.js — ⌘K / Ctrl+K palette de comandos
   Navegación por secciones, CV, redes sociales, tema, idioma
   ============================================================ */

(function () {
  'use strict';

  const overlay   = document.getElementById('command-palette');
  const inputEl   = document.getElementById('cmd-input');
  const resultsEl = document.getElementById('cmd-results');
  if (!overlay || !inputEl || !resultsEl) return;

  /* ===== COMMANDS ===== */
  /* Keys resolved via i18n t() at render time */
  const COMMANDS = [
    /* Navigation — icon is the full FA class string */
    { group: 'nav', key: 'cmd.about',      icon: 'fa-solid fa-user',        action: () => scrollTo('#about') },
    { group: 'nav', key: 'cmd.experience', icon: 'fa-solid fa-briefcase',    action: () => scrollTo('#experience') },
    { group: 'nav', key: 'cmd.research',   icon: 'fa-solid fa-flask',        action: () => scrollTo('#research') },
    { group: 'nav', key: 'cmd.projects',   icon: 'fa-solid fa-code',         action: () => scrollTo('#projects') },
    { group: 'nav', key: 'cmd.skills',     icon: 'fa-solid fa-layer-group',  action: () => scrollTo('#skills') },
    { group: 'nav', key: 'cmd.contact',    icon: 'fa-solid fa-envelope',     action: () => scrollTo('#contact') },
    /* Actions */
    { group: 'act', key: 'cmd.open.cv',    icon: 'fa-solid fa-file-pdf',     action: () => window.open('assets/cv_franco_cerda.pdf', '_blank') },
    { group: 'act', key: 'cmd.open.gh',    icon: 'fa-brands fa-github',      action: () => window.open('https://github.com/francocerda', '_blank') },
    { group: 'act', key: 'cmd.open.li',    icon: 'fa-brands fa-linkedin',    action: () => window.open('https://www.linkedin.com/in/franco-cerda-a21a85276/', '_blank') },
    { group: 'act', key: 'cmd.open.x',     icon: 'fa-brands fa-x-twitter',   action: () => window.open('https://x.com/francocerdaa', '_blank') },
    { group: 'act', key: 'cmd.toggle.theme', icon: 'fa-solid fa-circle-half-stroke', action: () => { close(); if (window.toggleTheme) window.toggleTheme(); } },
    { group: 'act', key: 'cmd.toggle.lang',  icon: 'fa-solid fa-language',   action: () => { close(); if (window.toggleLang) window.toggleLang(); } },
  ];

  let activeIndex = 0;
  let filtered    = [];
  let isOpen      = false;

  /* ===== OPEN / CLOSE ===== */
  function open() {
    isOpen = true;
    overlay.classList.add('open');
    inputEl.value = '';
    render('');
    requestAnimationFrame(() => inputEl.focus());
    document.body.style.overflow = 'hidden';
  }

  function close() {
    isOpen = false;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    inputEl.blur();
  }

  function scrollTo(selector) {
    close();
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ===== RENDER ===== */
  function render(query) {
    const q = query.trim().toLowerCase();
    /* Label lookup via i18n */
    function getLabel(cmd) {
      return (window.t ? window.t(cmd.key) : cmd.key);
    }

    filtered = q
      ? COMMANDS.filter(c => getLabel(c).toLowerCase().includes(q))
      : COMMANDS;

    activeIndex = 0;

    const navCmds = filtered.filter(c => c.group === 'nav');
    const actCmds = filtered.filter(c => c.group === 'act');

    const navLabel = window.t ? window.t('cmd.nav')     : 'Navigate';
    const actLabel = window.t ? window.t('cmd.actions') : 'Actions';

    /* Build DOM via createElement to avoid innerHTML with dynamic data */
    resultsEl.textContent = '';

    function appendSection(sectionTitle, items, startIdx) {
      if (!items.length) return;

      const sectionLabel = document.createElement('div');
      sectionLabel.className = 'cmd-section-label';
      sectionLabel.textContent = sectionTitle;
      resultsEl.appendChild(sectionLabel);

      items.forEach((cmd, i) => {
        const btn = document.createElement('button');
        btn.className = 'cmd-item' + (startIdx + i === activeIndex ? ' kbd-active' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', startIdx + i === activeIndex ? 'true' : 'false');

        /* Icon — cmd.icon already includes the full FA prefix (fa-solid/fa-brands) */
        const icon = document.createElement('i');
        icon.className = cmd.icon;
        btn.appendChild(icon);

        /* Label */
        const txt = document.createTextNode(getLabel(cmd));
        btn.appendChild(txt);

        btn.addEventListener('click', () => { cmd.action(); close(); });
        resultsEl.appendChild(btn);
      });
    }

    appendSection(navLabel, navCmds, 0);
    appendSection(actLabel, actCmds, navCmds.length);
  }

  function setActive(idx) {
    activeIndex = Math.max(0, Math.min(filtered.length - 1, idx));
    resultsEl.querySelectorAll('.cmd-item').forEach((el, i) => {
      const active = i === activeIndex;
      el.classList.toggle('kbd-active', active);
      el.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function executeActive() {
    if (filtered[activeIndex]) {
      filtered[activeIndex].action();
      close();
    }
  }

  /* ===== EVENTS ===== */
  /* ⌘K / Ctrl+K */
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      isOpen ? close() : open();
    }
    if (!isOpen) return;

    if (e.key === 'Escape')    { close(); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIndex + 1); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setActive(activeIndex - 1); }
    if (e.key === 'Enter')     { e.preventDefault(); executeActive(); }
  });

  inputEl.addEventListener('input', e => render(e.target.value));

  /* Click outside to close */
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  /* Button that opens the palette */
  document.querySelectorAll('.cmd-hint, #cmd-open-btn').forEach(btn => {
    btn.addEventListener('click', () => isOpen ? close() : open());
  });

  /* Expose for i18n.js to refresh labels when language changes */
  window.updateCommandPalette = () => { if (isOpen) render(inputEl.value); };
})();
