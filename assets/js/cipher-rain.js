/*
  Cipher rain: falling glyphs behind the whole site.

  Loaded with `defer` from _includes/metadata-hook.html, Chirpy's hook for extra head
  content, so the theme's layouts and bundles stay untouched. It adds a <canvas> for the
  rain and a veil <div> over it to <body>; both are styled in
  assets/css/jekyll-theme-chirpy.scss. The colors come from the --cipher-* variables in
  the theme palettes (_sass/themes/), so the stylesheet and this script share them.

  Each column drops one glyph at a time at its own slow pace, and every frame a faint
  wash of the page color fades the older glyphs, which leaves the trails. It repaints
  when the mode changes, draws one still frame for reduced motion, and pauses while the
  tab is hidden.
*/
(() => {
  'use strict';

  const SPEED = 1; // 1 (slowest) to 10
  const TRAIL = 7; // how much older glyphs fade each frame, in %; lower leaves longer trails
  const SIZE = 14; // glyph and column size, in px
  const FRAME = 33; // ms between frames, about 30 fps
  const FONT = `${SIZE}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');

  // The current mode's colors, from the theme palette.
  function readColors() {
    const style = getComputedStyle(root);
    const read = (name) => style.getPropertyValue(`--cipher-${name}`).trim();
    return { page: read('page'), ink: read('ink'), lead: read('lead') };
  }

  // Without the palette (an old cached stylesheet, say) there's nothing to draw with.
  if (!readColors().page) return;

  const canvas = document.createElement('canvas');
  const veil = document.createElement('div');
  canvas.id = 'cipher-rain';
  veil.id = 'cipher-veil';
  canvas.setAttribute('aria-hidden', 'true');
  veil.setAttribute('aria-hidden', 'true');
  document.body.append(canvas, veil);

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  let colors = {};
  let columns = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastTime = 0;
  let frameId = 0;
  let running = false;

  const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

  // Frames a column waits between steps: the slower the speed, the longer the wait.
  const stepWait = () =>
    Math.max(1, Math.round((12 - SPEED) * (0.6 + Math.random() * 1.1)));

  // A column's glyph opacity; some columns are brighter than others.
  const inkAlpha = (column) => 0.5 * column.bright + 0.35;

  function layout() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = FONT;
    ctx.textBaseline = 'top';

    // Spread the heads the way they settle while running, so the rain is already there.
    const rows = Math.ceil(height / SIZE);
    columns = Array.from({ length: Math.ceil(width / SIZE) }, () => {
      const wait = stepWait();
      return {
        head: Math.floor(Math.random() * (rows * 1.25 + 10)) - 10,
        wait,
        phase: Math.floor(Math.random() * wait),
        bright: 0.55 + Math.random() * 0.45
      };
    });

    ctx.fillStyle = colors.page;
    ctx.fillRect(0, 0, width, height);
    if (reduceMotion.matches) stillFrame();
    else prewarm();
  }

  // Draw each column's last few glyphs straight away, already faded as they would be,
  // so a page opens with the rain falling instead of an empty screen filling in.
  function prewarm() {
    const fade = Math.pow(1 - TRAIL / 100, (12 - SPEED) * 1.15); // between two steps
    ctx.fillStyle = colors.ink;
    columns.forEach((column, i) => {
      let alpha = inkAlpha(column) * (0.4 + Math.random() * 0.6);
      for (let k = 1; k <= 4; k++, alpha *= fade) {
        const y = (column.head - k) * SIZE;
        if (y <= -SIZE || y >= height) continue;
        ctx.globalAlpha = alpha;
        ctx.fillText(glyph(), i * SIZE, y);
      }
    });
    ctx.globalAlpha = 1;
  }

  // One still frame for reduced motion.
  function stillFrame() {
    const rows = Math.ceil(height / SIZE);
    ctx.fillStyle = colors.ink;
    columns.forEach((column, i) => {
      for (let j = 0; j < rows; j++) {
        if (Math.random() < 0.5) continue;
        ctx.globalAlpha = 0.05 + Math.random() * 0.25;
        ctx.fillText(glyph(), i * SIZE, j * SIZE);
      }
    });
    ctx.globalAlpha = 1;
  }

  function draw(time) {
    if (!running) return;
    frameId = requestAnimationFrame(draw);
    if (time - lastTime < FRAME) return;
    lastTime = time;
    frame++;

    // Fade everything a little, then let each column that is due drop one glyph.
    ctx.globalAlpha = TRAIL / 100;
    ctx.fillStyle = colors.page;
    ctx.fillRect(0, 0, width, height);

    columns.forEach((column, i) => {
      if ((frame + column.phase) % column.wait !== 0) return;
      const y = column.head * SIZE;
      if (y > -SIZE && y < height + SIZE) {
        const lead = Math.random() < 0.02; // now and then a brighter glyph
        ctx.globalAlpha = lead ? 0.9 : inkAlpha(column);
        ctx.fillStyle = lead ? colors.lead : colors.ink;
        ctx.fillText(glyph(), i * SIZE, y);
      }
      column.head++;
      if (column.head * SIZE > height + Math.random() * height * 0.5) {
        column.head = -2 - Math.floor(Math.random() * 8);
        column.wait = stepWait();
      }
    });
    ctx.globalAlpha = 1;
  }

  function start() {
    if (running) return;
    running = true;
    lastTime = 0;
    frameId = requestAnimationFrame(draw);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(frameId);
  }

  // Repaint when the colors change (a new mode) or the view gets wider, narrower or
  // taller. A view that only gets shorter (a phone's address bar coming back) keeps the
  // canvas, so the rain never jumps.
  function sync() {
    const next = readColors();
    const recolored =
      next.page !== colors.page ||
      next.ink !== colors.ink ||
      next.lead !== colors.lead;
    if (
      recolored ||
      window.innerWidth !== width ||
      window.innerHeight > height
    ) {
      colors = next;
      layout();
    }
    if (reduceMotion.matches || document.hidden) stop();
    else start();
  }

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(sync, 200);
  });
  document.addEventListener('visibilitychange', sync);

  // Chirpy's mode toggle sets data-bs-theme; with no choice made, the system's mode applies.
  new MutationObserver(sync).observe(root, {
    attributes: true,
    attributeFilter: ['data-bs-theme']
  });
  darkScheme.addEventListener('change', sync);
  reduceMotion.addEventListener('change', sync);

  sync();
})();
