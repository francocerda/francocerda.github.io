/* ============================================================
   starfield.js — Fondo animado "Noche Estrellada"
   Estrellas · remolinos suaves · constelaciones · nodos IA
   Respeta prefers-reduced-motion; reduce densidad en móvil.
   ============================================================ */

(function () {
  'use strict';

  const canvas = document.getElementById('starfield-canvas');
  if (!canvas) return;

  /* Bail if reduced-motion is requested */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  const isMobile = () => window.innerWidth < 768;

  /* ===== CONFIG ===== */
  const CFG = {
    starCount: () => isMobile() ? 80 : 220,
    nodeCount: () => isMobile() ? 8  : 18,
    maxConnDist: 180,
    mouseRadius: 220,
    starSpeed: 0.012,
    swirlSpeed: 0.00018,
    twinkleFactor: 0.4,
  };

  /* ===== STATE ===== */
  let W, H, stars = [], nodes = [], frame = 0, scrollRatio = 0;
  let lastScrollY = 0;
  /* Cursor — drives the interactive "neural network" near the pointer */
  const mouse = { x: null, y: null, active: false };

  /* ===== HELPERS ===== */
  function rand(min, max) { return min + Math.random() * (max - min); }

  function isDark() {
    return document.documentElement.getAttribute('data-theme') !== 'light';
  }

  function palette() {
    return isDark()
      ? { bg: null, star: '255,255,255', node: '72,202,228', edge: '72,202,228' }
      : { bg: null, star: '10,30,80',   node: '26,92,122',  edge: '26,92,122' };
  }

  /* ===== STAR ===== */
  function makeStar() {
    const angle = Math.random() * Math.PI * 2;
    const dist  = rand(0.05, 0.95);
    return {
      x:     Math.random(),
      y:     Math.random(),
      r:     rand(0.3, 1.8),
      alpha: rand(0.2, 0.9),
      twinkleOffset: Math.random() * Math.PI * 2,
      twinkleSpeed:  rand(0.005, 0.025),
      /* swirl orbit */
      orbitAngle: angle,
      orbitDist:  dist * Math.min(W, H) * 0.46,
      orbitSpeed: rand(0.00008, 0.00022) * (Math.random() > 0.5 ? 1 : -1),
    };
  }

  /* ===== NODE (neural network / constellation) ===== */
  function makeNode() {
    return {
      x: rand(0.1, 0.9) * W,
      y: rand(0.1, 0.9) * H,
      vx: rand(-0.12, 0.12),
      vy: rand(-0.08, 0.08),
      r: rand(1.5, 3.5),
    };
  }

  /* ===== INIT ===== */
  function init() {
    resize();
    stars = Array.from({ length: CFG.starCount() }, makeStar);
    nodes = Array.from({ length: CFG.nodeCount() }, makeNode);
  }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  /* ===== SWIRL CENTER (Van Gogh) ===== */
  /* Two slow-drifting swirl centers */
  function swirlCenter(t) {
    const cx = W * (0.5 + 0.18 * Math.sin(t * 0.7));
    const cy = H * (0.35 + 0.1  * Math.cos(t * 0.5));
    return { cx, cy };
  }

  /* ===== DRAW STARS ===== */
  function drawStars(pal) {
    const { cx, cy } = swirlCenter(frame * CFG.swirlSpeed);
    frame++;

    stars.forEach(s => {
      /* Twinkle */
      s.twinkleOffset += s.twinkleSpeed;
      const alpha = s.alpha * (1 - CFG.twinkleFactor / 2 + CFG.twinkleFactor * 0.5 * (1 + Math.sin(s.twinkleOffset)));

      /* Swirl orbit — very slow rotation */
      s.orbitAngle += s.orbitSpeed;
      const sx = cx / W + Math.cos(s.orbitAngle) * s.orbitDist / W;
      const sy = cy / H + Math.sin(s.orbitAngle) * s.orbitDist / H * 0.6;

      const px = ((s.x + sx * 0.06) % 1 + 1) % 1 * W;
      const py = ((s.y + sy * 0.06) % 1 + 1) % 1 * H;

      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${pal.star},${alpha.toFixed(2)})`;
      ctx.fill();

      /* Tiny cross-glow for larger stars */
      if (s.r > 1.2) {
        const glow = ctx.createRadialGradient(px, py, 0, px, py, s.r * 3);
        glow.addColorStop(0, `rgba(${pal.star},${(alpha * 0.35).toFixed(2)})`);
        glow.addColorStop(1, `rgba(${pal.star},0)`);
        ctx.beginPath();
        ctx.arc(px, py, s.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      }
    });
  }

  /* ===== SWIRL GRADIENT OVERLAY ===== */
  function drawSwirlOverlay(pal) {
    const t    = frame * CFG.swirlSpeed;
    const { cx, cy } = swirlCenter(t);

    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.7);
    if (isDark()) {
      g.addColorStop(0,   'rgba(42, 111, 151, 0.07)');
      g.addColorStop(0.35,'rgba(13,  27,  62, 0.04)');
      g.addColorStop(1,   'rgba(13,  27,  62, 0)');
    } else {
      g.addColorStop(0,   'rgba(14, 122, 158, 0.04)');
      g.addColorStop(0.4, 'rgba(245,230,200, 0.02)');
      g.addColorStop(1,   'rgba(245,230,200, 0)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    /* Second swirl arm — gold tint */
    const cx2 = W * (0.72 + 0.1 * Math.cos(t * 0.6));
    const cy2 = H * (0.6  + 0.1 * Math.sin(t * 0.8));
    const g2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, Math.max(W, H) * 0.45);
    if (isDark()) {
      g2.addColorStop(0, 'rgba(244,208,63,0.05)');
      g2.addColorStop(1, 'rgba(244,208,63,0)');
    } else {
      g2.addColorStop(0, 'rgba(201,162,39,0.03)');
      g2.addColorStop(1, 'rgba(201,162,39,0)');
    }
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
  }

  /* ===== CONSTELLATION / NEURAL NETWORK NODES ===== */
  function drawNodes(pal) {
    /* Move nodes */
    nodes.forEach(n => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    /* Base visibility — kept independent of scroll so the constellations
       are already visible at the top of the page (was nearly invisible). */
    const base = 0.34 + scrollRatio * 0.3;

    /* Edges — between nearby nodes */
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CFG.maxConnDist) {
          const alpha = (1 - dist / CFG.maxConnDist) * 0.5 * base;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(${pal.edge},${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    /* Interactive edges — the network "wakes up" toward the cursor */
    if (mouse.active && mouse.x !== null) {
      nodes.forEach(n => {
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CFG.mouseRadius) {
          const alpha = (1 - dist / CFG.mouseRadius) * 0.6;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(n.x, n.y);
          ctx.strokeStyle = `rgba(${pal.node},${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
      /* Cursor hub glow */
      const cg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 7);
      cg.addColorStop(0, `rgba(${pal.node},0.85)`);
      cg.addColorStop(1, `rgba(${pal.node},0)`);
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = cg;
      ctx.fill();
    }

    /* Nodes */
    nodes.forEach(n => {
      let alpha = 0.45 + scrollRatio * 0.35;
      let r = n.r;
      /* Nodes near the cursor brighten and grow slightly */
      if (mouse.active && mouse.x !== null) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CFG.mouseRadius) {
          const boost = 1 - dist / CFG.mouseRadius;
          alpha = Math.min(1, alpha + boost * 0.5);
          r = n.r + boost * 1.6;
        }
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${pal.node},${alpha.toFixed(2)})`;
      ctx.fill();

      /* Node glow */
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 5);
      g.addColorStop(0, `rgba(${pal.node},${(alpha * 0.4).toFixed(2)})`);
      g.addColorStop(1, `rgba(${pal.node},0)`);
      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 5, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    });
  }

  /* ===== RENDER LOOP ===== */
  function render() {
    ctx.clearRect(0, 0, W, H);

    const pal = palette();

    drawSwirlOverlay(pal);
    drawStars(pal);
    drawNodes(pal);

    requestAnimationFrame(render);
  }

  /* ===== SCROLL HANDLER ===== */
  function onScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    scrollRatio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    lastScrollY = window.scrollY;
  }

  /* ===== EVENTS ===== */
  window.addEventListener('resize', () => {
    resize();
    /* Reinit nodes so they fit new dimensions */
    nodes = Array.from({ length: CFG.nodeCount() }, makeNode);
  }, { passive: true });

  window.addEventListener('scroll', onScroll, { passive: true });

  /* Pointer interaction (desktop only — touch devices never fire mousemove) */
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });
  window.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget) mouse.active = false;
  }, { passive: true });
  window.addEventListener('blur', () => { mouse.active = false; });

  /* Redraw when theme changes so colours update immediately */
  const themeObserver = new MutationObserver(() => {});
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  /* ===== START ===== */
  init();
  render();
})();
