/* ============================================================
   script.js — Lógica principal del portafolio
   Tema · nav activo · scroll reveal · typing · progress · menu
   ============================================================ */

/* ===== THEME (anti-FOUC — también ejecutado inline en <head>) ===== */
(function () {
  /* Expose toggleTheme for command palette */
  window.toggleTheme = function () {
    const html    = document.documentElement;
    const current = html.getAttribute('data-theme') || 'dark';
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  };

  function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('theme') || 'dark';
    updateThemeIcon(saved);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', window.toggleTheme);
  });
})();

/* ===== READING PROGRESS ===== */
(function () {
  function updateProgress() {
    const el = document.getElementById('reading-progress');
    if (!el) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    el.style.width = pct.toFixed(1) + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
})();

/* ===== NAVBAR ===== */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    /* Scroll effect */
    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
      updateActiveLink();
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Active nav link */
    function updateActiveLink() {
      const sections = document.querySelectorAll('main section[id]');
      const links    = document.querySelectorAll('.navbar-links .nav-link');
      let current    = '';

      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      });

      links.forEach(a => {
        const href = a.getAttribute('href');
        a.classList.toggle('active', href === '#' + current);
      });
    }

    /* Hamburger / mobile menu */
    const hamburger  = document.getElementById('hamburger');
    const navLinks   = document.getElementById('navbar-links');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('mobile-open');
        hamburger.classList.toggle('open', open);
        hamburger.setAttribute('aria-expanded', open.toString());
      });

      /* Close on link click */
      navLinks.querySelectorAll('.nav-link').forEach(a => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('mobile-open');
          hamburger.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });
    }
  });
})();

/* ===== SCROLL REVEAL ===== */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
      return;
    }

    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  });
})();

/* ===== ROTATING TYPING ANIMATION ===== */
(function () {
  let roles   = [];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let timer;

  const PAUSE_FULL  = 2200;
  const PAUSE_EMPTY = 400;
  const SPEED_TYPE  = 68;
  const SPEED_DEL   = 38;

  function getRoles() {
    if (!window.t) return ['Ingeniero Civil Informático', 'Magíster en curso', 'Investigador IA'];
    return [window.t('hero.role.1'), window.t('hero.role.2'), window.t('hero.role.3')];
  }

  function tick(el) {
    const role = roles[roleIdx];
    if (deleting) {
      charIdx--;
      el.textContent = role.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
        timer = setTimeout(() => tick(el), PAUSE_EMPTY);
        return;
      }
    } else {
      charIdx++;
      el.textContent = role.slice(0, charIdx);
      if (charIdx === role.length) {
        timer = setTimeout(() => { deleting = true; tick(el); }, PAUSE_FULL);
        return;
      }
    }
    timer = setTimeout(() => tick(el), deleting ? SPEED_DEL : SPEED_TYPE);
  }

  function start() {
    const el = document.getElementById('typing-text');
    if (!el) return;
    roles   = getRoles();
    roleIdx = 0;
    charIdx = 0;
    deleting = false;
    clearTimeout(timer);
    tick(el);
  }

  /* Expose so i18n can restart with new language */
  window.updateTypingRoles = function () {
    const el = document.getElementById('typing-text');
    if (!el) return;
    clearTimeout(timer);
    roles    = getRoles();
    roleIdx  = 0;
    charIdx  = 0;
    deleting = false;
    el.textContent = '';
    timer = setTimeout(() => tick(el), PAUSE_EMPTY);
  };

  document.addEventListener('DOMContentLoaded', start);
})();

/* ===== FOOTER YEAR ===== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});

/* ===== CONTACT FORM (Web3Forms) ===== */
document.addEventListener('DOMContentLoaded', () => {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;

    const data = new FormData(form);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      const json = await res.json();

      if (json.success) {
        const msg = window.t ? window.t('contact.form.ok') : '¡Mensaje enviado!';
        status.textContent = msg;
        status.className   = 'form-status success';
        form.reset();
      } else {
        throw new Error('web3forms error');
      }
    } catch (_) {
      const msg = window.t ? window.t('contact.form.err') : 'Error al enviar. Inténtalo de nuevo.';
      status.textContent = msg;
      status.className   = 'form-status error';
    } finally {
      btn.disabled = false;
      /* Hide status after 6 s */
      setTimeout(() => { status.className = 'form-status'; }, 6000);
    }
  });
});

/* ===== CONSOLE GREETING ===== */
(function () {
  const style1 = 'color:#48cae4;font-size:1rem;font-weight:bold;';
  const style2 = 'color:#9db4d0;font-size:0.85rem;';
  console.log('%c✦ Hola! Bienvenido al código de francocerda.github.io', style1);
  console.log('%cSi quieres colaborar, escríbeme a franco.cerda@usm.cl', style2);
})();
