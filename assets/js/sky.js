// El cielo de la portada: un rayo gamma entra, se vuelve cascada y enciende detectores.
// Esquema ilustrativo en Canvas 2D; no usa datos ni geometría de SWGO.
const NIGHT = { star: "234,241,255", ray: "169,214,255", tank: "142,178,230", tankA: .3, lit: [240, 198, 116], ember: [74, 58, 52], far: "#142a55", near: "#0f2147", ground: "#081029", add: "lighter" };
const DAY = { star: "", ray: "20,74,146", tank: "52,92,150", tankA: .34, lit: [200, 118, 0], ember: [214, 190, 150], far: "#c3d8ef", near: "#b2cbe7", ground: "#dbe8f6", add: "source-over" };
const FALL = 1.15; // segundos que tarda la cascada en llegar al suelo
const rand = (a, b) => a + Math.random() * (b - a);

export function createSky(canvas, { isDay, textBox }) {
  const ctx = canvas.getContext("2d");
  let W, H, horizon, scale, camH, stars = [], tanks = [], ridges = [];
  let shower = null, aim = null, moving = false, visible = true, raf = 0, last = 0, nextAuto = 0;
  const now = () => performance.now() / 1000;
  const wide = () => W > 820;

  // Cámara: x a la derecha, y hacia arriba, z hacia el fondo.
  const at = z => scale / (z + 1);
  const px = (x, z) => W / 2 + x * at(z);
  const py = (y, z) => horizon + (camH - y) * at(z);

  function resize() {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    if (!box.width || (box.width === W && box.height === H)) return;
    W = box.width; H = box.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    horizon = H * (wide() ? .74 : .8);
    scale = Math.max(W, 760) / 2;
    camH = (H - horizon) * 1.06 / scale;
    stars = Array.from({ length: Math.round(W * horizon / 5200) }, () => ({ x: Math.random() * W, y: Math.random() ** 1.3 * horizon * .97, r: rand(.4, 1.25), a: rand(.25, .9), p: rand(0, 6.3), s: rand(.4, 1.3) }));
    tanks = [];
    for (let row = 0, z = .04; row < 17; row++, z += .2) {
      const reach = W / 2 / at(z) + .2;
      for (let x = -Math.ceil(reach / .17) * .17 + (row % 2) * .085; x < reach; x += .17) tanks.push({ x, z, v: 0, hit: null });
    }
    ridges = [[.085, 3.1, 1.7], [.05, 5.3, .4]].map(([h, f, o]) => {
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const u = i / 80 * f + o;
        pts.push([i / 80 * W, horizon - H * h * (.35 + .4 * Math.abs(Math.sin(u * 1.7)) ** 1.6 + .2 * Math.sin(u * 4.1) ** 2 + .05 * Math.sin(u * 17))]);
      }
      return pts;
    });
    // La huella de una cascada anterior: el suelo nunca parte apagado.
    launch(.8);
    for (const k of tanks) k.hit.t -= 5;
    shower = null;
    nextAuto = Math.min(nextAuto, now() + .3);
    draw(now());
  }

  // En pantallas anchas la cascada nunca cruza el texto: cae a su derecha.
  const beside = (x, z) => wide() ? Math.max(x, (textBox().right + .13 * at(z) - W / 2) / at(z)) : x;

  function fire(x0, z0, energy) {
    x0 = beside(x0, z0);
    const s = at(z0), top = camH + (horizon + 30) / s;
    const clear = textBox();
    // En pantallas angostas la cascada nace bajo el texto, para no cruzarlo.
    const firstY = wide() ? rand(.1, .22) * H : clear.bottom + 84;
    const first = camH + (horizon - firstY) / s;
    const lean = wide() ? rand(.08, .3) : rand(.25, .45);
    const levels = Math.round(11 + energy * 5), step = first / (levels - 1.5);
    const segs = [];
    const when = y => (top - y) / top * FALL;
    const startX = x0 + lean * first / top;
    // El rayo entra desde arriba; en angosto aparece recién bajo el texto.
    const entry = wide() ? top : first + 70 / s;
    segs.push({ a: [startX + lean * .25 * (entry - first) / (top - first), entry, z0], b: [startX, first, z0], l: 0 });
    (function grow(p, vx, vz, l) {
      if (l > levels) return;
      const len = step * rand(.7, 1.3), open = wide() ? 1 : 2.1;
      let q = [p[0] + vx * len, p[1] - len, p[2] + vz * len];
      const end = q[1] <= 0;
      if (end) { const k = p[1] / (p[1] - q[1]); q = [p[0] + (q[0] - p[0]) * k, 0, p[2] + (q[2] - p[2]) * k]; }
      segs.push({ a: p, b: q, l });
      if (end) return;
      // Se divide a veces y se desvía siempre: así las ramas curvan en vez de quebrarse.
      const split = l < 4 ? .95 : .3 + energy * .2, side = Math.random() < .5 ? -1 : 1;
      if (Math.random() < split) {
        grow(q, vx * .94 + side * open * rand(.025, .075), vz * .9 + rand(-.05, .05), l + 1);
        grow(q, vx * .94 - side * open * rand(.025, .11), vz * .9 + rand(-.05, .05), l + 1);
      } else if (l < 5 || Math.random() < .93) grow(q, vx * .98 + rand(-.028, .028), vz + rand(-.03, .03), l + 1);
    })([startX, first, z0], -lean / top, 0, 1);
    // Segmentos ya proyectados y agrupados: menos trazos por cuadro.
    const lines = segs.map(({ a, b, l }) => ({ x1: px(a[0], Math.max(a[2], 0)), y1: py(a[1], Math.max(a[2], 0)), x2: px(b[0], Math.max(b[2], 0)), y2: py(b[1], Math.max(b[2], 0)), t1: when(a[1]), t2: when(b[1]), l }));
    const t = now();
    shower = { t, lines, levels };
    const spread = .13 + energy * .3;
    for (const k of tanks) {
      const d = Math.hypot(k.x - x0, (k.z - z0) * .9);
      const v = Math.min(1, energy * 1.5 * Math.exp(-d / spread)) * rand(.65, 1);
      k.old = k.v; k.hit = { t: t + FALL + d * .32 + rand(0, .06), v: v > .05 ? v : 0 };
    }
  }

  const launch = energy => fire(wide() ? rand(.12, .44) : rand(-.12, .3), rand(.45, 1.15), energy ?? rand(.62, 1));

  function launchAt(x, y) {
    const c = target(x, y);
    fire(c.x, c.z, rand(.65, 1));
  }
  // Un punto del suelo si se toca el suelo; si se toca el cielo, el suelo justo debajo.
  function target(x, y) {
    const z = y > horizon + 12 ? Math.min(2.4, Math.max(.05, camH * scale / (y - horizon) - 1)) : .8;
    return { x: beside((x - W / 2) / at(z), z), z };
  }

  function draw(t) {
    if (!W) return;
    const c = isDay() ? DAY : NIGHT;
    ctx.clearRect(0, 0, W, H);
    if (c.star) for (const s of stars) {
      ctx.fillStyle = `rgba(${c.star},${s.a * (moving ? .72 + .28 * Math.sin(t * s.s + s.p) : .85)})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
    }
    ridges.forEach((pts, i) => {
      ctx.fillStyle = i ? c.near : c.far;
      ctx.beginPath(); ctx.moveTo(0, horizon + 1); for (const p of pts) ctx.lineTo(p[0], p[1]); ctx.lineTo(W, horizon + 1); ctx.fill();
    });
    const g = ctx.createLinearGradient(0, horizon, 0, H);
    g.addColorStop(0, c.near); g.addColorStop(.35, c.ground); g.addColorStop(1, c.ground);
    ctx.fillStyle = g; ctx.fillRect(0, horizon, W, H - horizon);

    for (let i = tanks.length; i--;) {
      const k = tanks[i], s = at(k.z), x = px(k.x, k.z), y = py(0, k.z), r = .046 * s, fog = 1 - k.z / 4.4;
      if (k.hit) {
        const age = moving ? t - k.hit.t : .5;
        if (age >= 0) k.v = k.hit.v * (.42 + .58 * Math.exp(-age / 1.6)); else k.v = k.old * Math.max(0, 1 + age / FALL * .9);
      }
      ctx.fillStyle = `rgba(${c.tank},${c.tankA * fog})`;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * .36, 0, 0, 6.2832); ctx.fill();
      if (k.v > .02) {
        const m = c.lit.map((v, n) => Math.round(c.ember[n] + (v - c.ember[n]) * Math.min(1, k.v * 1.25)));
        ctx.fillStyle = `rgba(${c.lit},${k.v * k.v * .24})`;
        ctx.beginPath(); ctx.ellipse(x, y, r * 2.1, r * .8, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = `rgba(${m},${Math.min(1, k.v * 7) * fog})`;
        ctx.beginPath(); ctx.ellipse(x, y, r, r * .36, 0, 0, 6.2832); ctx.fill();
      }
    }

    if (shower) {
      const age = moving ? t - shower.t : 9;
      ctx.globalCompositeOperation = c.add; ctx.lineCap = "butt";
      const fade = moving ? .36 + .64 * Math.max(0, 1 - Math.max(0, age - FALL) / 2.4) : .85;
      for (let l = 0; l <= shower.levels; l++) {
        ctx.strokeStyle = `rgba(${c.ray},${Math.max(.3, .95 - l * .055) * fade})`;
        if (!l && !wide()) {
          const { x1, y1, x2, y2 } = shower.lines[0], g0 = ctx.createLinearGradient(x1, y1, x2, y2);
          g0.addColorStop(0, `rgba(${c.ray},0)`); g0.addColorStop(1, `rgba(${c.ray},${.9 * fade})`);
          ctx.strokeStyle = g0;
        }
        ctx.lineWidth = Math.max(.7, 2.6 - l * .19);
        ctx.beginPath();
        for (const s of shower.lines) {
          if (s.l !== l || age <= s.t1) continue;
          const k = Math.min(1, (age - s.t1) / (s.t2 - s.t1));
          ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x1 + (s.x2 - s.x1) * k, s.y1 + (s.y2 - s.y1) * k);
        }
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    }

    if (aim) {
      const a = target(aim.x, aim.y), x = px(a.x, a.z), y = py(0, a.z), r = .13 * at(a.z);
      ctx.strokeStyle = `rgba(${c.lit},.9)`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * .36, 0, 0, 6.2832); ctx.stroke();
    }
  }

  function loop() {
    raf = 0;
    if (!moving || !visible) return;
    const t = now();
    if (t > nextAuto) { launch(); nextAuto = t + rand(7, 10); }
    draw(t);
    raf = requestAnimationFrame(loop);
  }
  const wake = () => { if (!raf && moving && visible) raf = requestAnimationFrame(loop); };

  new ResizeObserver(() => { resize(); if (!moving) { launch(.85); draw(now()); } }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { nextAuto = Math.max(nextAuto, now() + .4); wake(); } }).observe(canvas);
  resize();
  nextAuto = now() + .5;

  return {
    repaint: () => draw(now()),
    setMoving(on) { moving = on; if (on) wake(); else { if (!shower) launch(.85); draw(now()); } },
    launch() { launch(); nextAuto = now() + 10; draw(now()); wake(); },
    launchAt(x, y) { launchAt(x, y); nextAuto = now() + 10; draw(now()); wake(); },
    setAim(p) { aim = p; if (!moving) draw(now()); },
  };
}
