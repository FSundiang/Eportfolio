/* ==========================================================
   Francis Sundiang — Cinematic Ember Portfolio
   script.js  (vanilla JS, no libraries)
   ========================================================== */

'use strict';

/* ----------------------------------------------------------
   0. HELPERS
---------------------------------------------------------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp  = (a, b, t) => a + (b - a) * t;

const reducedMQ     = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
const prefersReduced = () => reducedMQ.matches;


/* ----------------------------------------------------------
   1. ROUTER  (page transitions)
---------------------------------------------------------- */
const PAGES   = { about: 'page-about', certs: 'page-certs', projects: 'page-projects', contact: 'page-contact' };
const NAV_IDS = { about: 'nav-about',  certs: 'nav-certs',  projects: 'nav-projects',  contact: 'nav-contact'  };
const OUT_MS  = 300;   // matches .page.is-leaving duration in CSS

let current = 'about';
let busy    = false;
let pending = null;

function toggleMenu() {
  const navLinks  = $('#nav-links');
  const hamburger = $('#hamburger');
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
}

function closeMenu() {
  $('#nav-links').classList.remove('open');
  const hb = $('#hamburger');
  hb.classList.remove('open');
  hb.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', e => {
  if (!$('nav').contains(e.target)) closeMenu();
});

function setActiveNav(id) {
  Object.keys(NAV_IDS).forEach(key => {
    const btn = document.getElementById(NAV_IDS[key]);
    const on  = key === id;
    btn.classList.toggle('active', on);
    if (on) btn.setAttribute('aria-current', 'page');
    else    btn.removeAttribute('aria-current');
  });
}

function navigate(id) {
  if (!PAGES[id]) return;
  if (busy) { pending = id; return; }          // queue rapid clicks instead of racing
  if (id === current) { closeMenu(); return; }

  busy = true;
  closeMenu();

  const oldPage = document.getElementById(PAGES[current]);
  const newPage = document.getElementById(PAGES[id]);

  setActiveNav(id);
  current = id;
  oldPage.classList.add('is-leaving');         // fade + drift up

  setTimeout(() => {
    oldPage.classList.remove('active', 'is-leaving');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });   // page is invisible here, so no visible jump

    newPage.classList.add('active', 'is-entering');
    void newPage.offsetWidth;                                     // commit the start state
    requestAnimationFrame(() => newPage.classList.remove('is-entering'));   // fade + rise in

    observeReveals();
    if (id === 'about') { resetCounters(); HeroScene.wake(); }

    setTimeout(() => {
      busy = false;
      if (pending && pending !== current) { const n = pending; pending = null; navigate(n); }
      else pending = null;
    }, 460);
  }, prefersReduced() ? 0 : OUT_MS);
}

$('.logo').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('about'); }
});


/* ----------------------------------------------------------
   2. SCROLL REVEAL  (IntersectionObserver, runs once per element)
---------------------------------------------------------- */
let revealObserver = null;

function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    $$('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.filter(en => en.isIntersecting).forEach((en, i) => {
        obs.unobserve(en.target);
        const delay = prefersReduced() ? 0 : Math.min(i, 8) * 70;   // stagger within the batch
        setTimeout(() => en.target.classList.add('visible'), delay);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  $$('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}
observeReveals();


/* ----------------------------------------------------------
   3. CUSTOM CURSOR  (orange dot + lagging ring, desktop only)
---------------------------------------------------------- */
(function initCursor() {
  if (!finePointerMQ.matches || prefersReduced()) return;

  const dot  = $('#cursor');
  const ring = $('#cursor-ring');
  const body = document.body;
  const HOVER = 'a, button, input, textarea, [role="button"], .skill-card, .cert-card, .project-card, .contact-item, .social-btn';

  const m = { x: -100, y: -100 };
  const d = { x: -100, y: -100 };
  const r = { x: -100, y: -100 };
  let running = false;

  body.classList.add('has-cursor');

  function frame() {
    d.x = lerp(d.x, m.x, 0.85);  d.y = lerp(d.y, m.y, 0.85);
    r.x = lerp(r.x, m.x, 0.14);  r.y = lerp(r.y, m.y, 0.14);
    dot.style.transform  = `translate3d(${d.x}px, ${d.y}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${r.x}px, ${r.y}px, 0) translate(-50%, -50%)`;

    const settled = Math.abs(m.x - r.x) < 0.1 && Math.abs(m.y - r.y) < 0.1;
    if (settled) running = false; else requestAnimationFrame(frame);
  }
  const kick = () => { if (!running) { running = true; requestAnimationFrame(frame); } };

  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (!body.classList.contains('cursor-on')) { d.x = r.x = e.clientX; d.y = r.y = e.clientY; body.classList.add('cursor-on'); }
    m.x = e.clientX; m.y = e.clientY;
    kick();
  }, { passive: true });

  document.addEventListener('pointerover', e => {
    const t = e.target.closest ? e.target : null;
    body.classList.toggle('cursor-hover', !!(t && t.closest(HOVER)));
    body.classList.toggle('cursor-drag',  !!(t && t.closest('.scene')));
  });
  document.addEventListener('pointerdown', () => body.classList.add('cursor-down'));
  document.addEventListener('pointerup',   () => body.classList.remove('cursor-down'));
  document.documentElement.addEventListener('mouseleave', () => body.classList.remove('cursor-on'));
  document.documentElement.addEventListener('mouseenter', () => { if (m.x > -100) body.classList.add('cursor-on'); });
})();


/* ----------------------------------------------------------
   4. PARTICLE TRAIL  (small, capped, only runs while particles exist)
---------------------------------------------------------- */
(function initParticles() {
  if (!finePointerMQ.matches || prefersReduced()) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9997;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let dpr = 1, W = 0, H = 0;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const MAX = 36;
  const COLORS = ['116,48,20', '132,89,43', '157,145,103'];
  const parts = [];
  let last = { x: -99, y: -99 };
  let running = false;

  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || prefersReduced()) return;
    if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < 14) return;   // distance-throttled
    last = { x: e.clientX, y: e.clientY };
    if (parts.length < MAX) {
      parts.push({
        x: e.clientX, y: e.clientY,
        vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2 - 0.6,
        life: 1, decay: 0.03 + Math.random() * 0.025,
        r: 1.5 + Math.random() * 2.2,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      });
    }
    if (!running) { running = true; requestAnimationFrame(render); }
  }, { passive: true });

  function render() {
    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life -= p.decay;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c}, ${p.life * 0.45})`;
      ctx.fill();
    }
    if (parts.length) requestAnimationFrame(render);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }
})();


/* ----------------------------------------------------------
   5. TYPEWRITER  (hero description — exact original text)
---------------------------------------------------------- */
(function initTypewriter() {
  const target = $('.hero-desc');
  if (!target || prefersReduced()) return;

  const text = target.textContent.trim();
  target.textContent = '';

  // ghost keeps layout stable + readable by assistive tech; live overlay is what gets typed
  const ghost = document.createElement('span');
  ghost.className = 'tw-ghost';
  ghost.textContent = text;
  const live = document.createElement('span');
  live.className = 'tw-live typing';
  live.setAttribute('aria-hidden', 'true');
  target.append(ghost, live);

  const START = 1050, CPS = 62;   // start after the entrance sequence; characters per second
  const t0 = performance.now() + START;

  (function tick(now) {
    const n = clamp(Math.floor(((now - t0) / 1000) * CPS), 0, text.length);
    if (live.textContent.length !== n) live.textContent = text.slice(0, n);
    if (n < text.length) requestAnimationFrame(tick);
    else setTimeout(() => live.classList.remove('typing'), 2200);
  })(performance.now());
})();


/* ----------------------------------------------------------
   6. AMBIENT BLOB PARALLAX  (uses the `translate` property so it
      composes with the CSS float animation)
---------------------------------------------------------- */
(function initAmbient() {
  if (!finePointerMQ.matches || prefersReduced()) return;
  const blobs = $$('.blob');
  const K = [0.9, -0.6, 0.4];
  const t = { x: 0, y: 0 }, c = { x: 0, y: 0 };
  let running = false;

  function frame() {
    c.x = lerp(c.x, t.x, 0.05); c.y = lerp(c.y, t.y, 0.05);
    blobs.forEach((b, i) => { b.style.translate = `${c.x * K[i % 3]}px ${c.y * K[i % 3]}px`; });
    if (Math.abs(t.x - c.x) + Math.abs(t.y - c.y) > 0.05) requestAnimationFrame(frame);
    else running = false;
  }
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    t.x = (e.clientX / window.innerWidth  - 0.5) * 50;
    t.y = (e.clientY / window.innerHeight - 0.5) * 50;
    if (!running) { running = true; requestAnimationFrame(frame); }
  }, { passive: true });
})();


/* ----------------------------------------------------------
   7. HERO 3D SCENE  +  SCROLL TRANSITION
      · pointer tilts the whole stage in 3D (portrait, glass cards and
        orbit sit at different depths, so they parallax naturally)
      · click-and-drag (or touch-drag) spins the tech orbit, with inertia
      · scrolling down pulls the scene apart: it rotates away, shrinks,
        the orbit expands and fades, and the intro copy lifts out
---------------------------------------------------------- */
const HeroScene = (function () {
  const hero  = $('.about-hero');
  const scene = $('#hero-scene');
  const stage = $('#hero-stage');
  if (!hero || !scene || !stage) return { wake() {} };

  const left  = $('.hero-left', hero);
  const frame = $('.avatar-frame', stage);
  const cue   = $('.scroll-cue', hero);
  const chips = $$('.orbit-chip', stage);

  /* Chips live in a flat 2D layer BESIDE the 3D stage. Safari/WebKit is unreliable with
     backdrop-filter + translateZ inside preserve-3d, so the orbit is projected by hand
     below and front/back ordering is done with z-index instead of 3D depth. */
  const layer = document.createElement('div');
  layer.className = 'orbit-layer';
  layer.setAttribute('aria-hidden', 'true');
  scene.insertBefore(layer, stage);
  chips.forEach(c => layer.appendChild(c));
  const PERSP = 1250, DEG = Math.PI / 180;
  const N     = chips.length;
  const BASE_SPIN = 0.32;                 // rad/s idle orbit speed (desktop + tablet)

  /* MOBILE CAROUSEL (phones only, <= 768px): after the page has loaded the chips fade in and
     circle the portrait at a steady speed, all of them always visible, and keep going for as
     long as the home page is on screen. Swipe to spin them faster / the other way. */
  const mobileMQ    = window.matchMedia('(max-width: 768px)');
  const isMobile    = () => mobileMQ.matches;
  const MOBILE_SPIN = 0.6;                // rad/s  ≈ one lap every ~10.5 s
  let   spinStart   = 0;                  // timestamp the carousel was released (0 = not yet)
  const releaseCarousel = () => { if (!spinStart) { spinStart = performance.now(); ensure(); } };
  const afterLoad = () => setTimeout(releaseCarousel, 900);          // let the hero intro finish first
  if (document.readyState === 'complete') afterLoad();
  else window.addEventListener('load', afterLoad, { once: true });
  setTimeout(releaseCarousel, 4500);                                  // safety net if 'load' is slow
  const fine  = () => finePointerMQ.matches;

  const S = {
    tRx: 0, tRy: 0,       // tilt targets (deg)
    rx: 0,  ry: 0,        // eased tilt
    angle: 0, vel: 0,     // orbit angle (rad) + drag inertia (rad/s)
    p: 0,                 // eased scroll progress 0 → 1
    dragging: false, lastX: 0, lastT: 0,
    visible: true, running: false, last: 0, t: 0,
    intro: 1,             // mobile carousel fade-in / speed ramp 0 → 1
  };
  const M = { w: 320, h: 400, Rx: 190, Rz: 136, cy: 264, cx: 0, opMin: 0.38 };
  S.intro = isMobile() ? 0 : 1;

  function measure() {
    M.w = stage.offsetWidth;  M.h = stage.offsetHeight;
    layer.style.left   = stage.offsetLeft + 'px';
    layer.style.top    = stage.offsetTop  + 'px';
    layer.style.width  = M.w + 'px';
    layer.style.height = M.h + 'px';
    const r = scene.getBoundingClientRect();
    M.cx = r.left + r.width / 2;
    const half = Math.min(M.cx, window.innerWidth - M.cx);

    // size the ring from the WIDEST chip (not just the first) so none clip at the screen edge
    const maxHalf = Math.max(45, ...chips.map(c => c.offsetWidth / 2)) * 1.12;   // 1.12 ≈ front-chip scale + perspective
    const room    = half - maxHalf - 8;                                           // space left inside the viewport
    const want    = Math.max(M.w * 0.66, M.w * 0.5 + maxHalf * 0.6);              // clear the portrait's edge
    M.Rx = Math.max(56, Math.min(want, room));
    M.Rz = M.Rx * 0.72;
    M.cy = M.h * (isMobile() ? 0.58 : 0.66);          // mobile: ring crosses the middle, clear of both cards
    M.opMin = isMobile() ? 0.45 : (window.innerWidth <= 1024 ? 0.62 : 0.38);                            // back chips stay readable on touch screens
  }

  function scrollProgress() {
    const hh = hero.offsetHeight;
    return hh ? clamp(window.scrollY / (hh * 0.8)) : null;   // null → hero not displayed
  }

  function render() {
    const p = S.p;
    const bob = prefersReduced() ? 0 : Math.sin(S.t * 0.9) * 7;

    stage.style.transform =
      `translate3d(0, ${(bob - p * 46).toFixed(2)}px, 0) ` +
      `rotateX(${(S.rx + p * 9).toFixed(2)}deg) ` +
      `rotateY(${(S.ry - p * 40).toFixed(2)}deg) ` +
      `scale(${(1 - p * 0.17).toFixed(4)})`;
    scene.style.opacity = (1 - clamp(p * 1.15) * 0.92).toFixed(3);

    const mob = isMobile();
    const spread = 1 + p * 0.55;                      // orbit blooms outward on scroll
    const sc  = 1 - p * 0.17;                         // same scale / lift the stage gets
    const ty  = bob - p * 46;
    const ry  = (S.ry - p * 40) * DEG, rx = (S.rx + p * 9) * DEG;
    const cRy = Math.cos(ry), sRy = Math.sin(ry), cRx = Math.cos(rx), sRx = Math.sin(rx);
    for (let i = 0; i < N; i++) {
      const a = S.angle + (i * Math.PI * 2) / N;
      const x = Math.cos(a) * M.Rx * spread;
      const z = Math.sin(a) * M.Rz * spread;
      const y = M.cy + z * (mob ? 0.26 : 0.2) - p * 18 - M.h / 2;   // tilted ring, relative to the stage centre
      const depth = (Math.sin(a) + 1) / 2;            // 0 = behind, 1 = in front

      // rotate with the stage's tilt, then apply perspective (flat 2D projection of the 3D ring)
      const z1 = -x * sRy + z * cRy;
      const xr =  x * cRy + z * sRy;
      const yr =  y * cRx - z1 * sRx;
      const zr =  y * sRx + z1 * cRx;
      const f  = PERSP / (PERSP - zr * sc);
      const X  = M.w / 2 + xr * sc * f;
      const Y  = M.h / 2 + yr * sc * f + ty;
      // carousel depth cue on phones: far chips smaller + fainter, near chips bigger + solid
      const s  = (mob ? 0.70 + 0.28 * depth : 0.9 + 0.16 * depth) * sc * f;

      chips[i].style.opacity = ((M.opMin + (1 - M.opMin) * depth) * (mob ? S.intro : 1)).toFixed(3);
      // desktop/tablet: far chips tuck behind the portrait.  phones: every chip stays visible, nearest on top
      chips[i].style.zIndex  = mob ? 3 + Math.round(depth * 5) : (zr > 0 ? 3 : -1);
      chips[i].style.transform =
        `translate(${X.toFixed(1)}px, ${Y.toFixed(1)}px) translate(-50%, -50%) scale(${s.toFixed(3)})`;
    }

    // intro copy lifts away and fades
    left.style.transform = `translate3d(0, ${(-p * 64).toFixed(1)}px, 0)`;
    left.style.opacity   = clamp(1 - p * 1.35).toFixed(3);
    if (cue) cue.style.opacity = clamp(1 - p * 4).toFixed(3);

    // specular highlight slides opposite the tilt
    frame.style.setProperty('--sx', (50 - S.ry * 2.4).toFixed(1) + '%');
    frame.style.setProperty('--sy', (32 + S.rx * 2.6).toFixed(1) + '%');
  }

  function tick(now) {
    const dt = Math.min(0.05, S.last ? (now - S.last) / 1000 : 0.016);
    S.last = now;
    S.t += dt;
    const reduced = prefersReduced();

    // scroll progress (smoothed so the transition feels cinematic, not twitchy)
    const raw = scrollProgress();
    if (raw !== null) S.p = reduced ? 0 : lerp(S.p, raw, 1 - Math.exp(-dt * 9));

    // tilt: pointer on desktop, gentle idle sway on touch
    if (reduced) { S.tRx = 0; S.tRy = 0; }
    else if (!fine() && !S.dragging) { S.tRy = Math.sin(S.t * 0.6) * 7; S.tRx = Math.cos(S.t * 0.45) * 3; }
    const k = 1 - Math.exp(-dt * 6);
    S.rx = lerp(S.rx, S.tRx, k);
    S.ry = lerp(S.ry, S.tRy, k);

    // mobile carousel: hidden until the page has loaded, then fades in while the spin eases up to speed
    if (isMobile()) {
      const k0 = spinStart ? clamp((now - spinStart) / 1400) : 0;
      S.intro = reduced ? (spinStart ? 1 : 0) : 1 - Math.pow(1 - k0, 3);
    } else S.intro = 1;
    const spin = isMobile() ? MOBILE_SPIN * S.intro : BASE_SPIN;

    // orbit: idle spin + drag inertia
    if (!S.dragging) {
      S.angle += ((reduced ? 0 : spin) + S.vel) * dt;
      S.vel *= Math.exp(-dt * 2.2);
      if (Math.abs(S.vel) < 0.001) S.vel = 0;
    }

    render();

    const settled = raw === null || Math.abs(S.p - raw) < 0.0005;
    if (S.visible || S.dragging || !settled) requestAnimationFrame(tick);
    else S.running = false;
  }

  function ensure() {
    if (S.running) return;
    S.running = true; S.last = 0;
    requestAnimationFrame(tick);
  }

  /* pointer tilt */
  document.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || !S.visible || prefersReduced()) return;
    const nx = clamp((e.clientX - M.cx) / (window.innerWidth * 0.5), -1, 1);
    const ny = clamp((e.clientY - window.innerHeight * 0.45) / (window.innerHeight * 0.5), -1, 1);
    S.tRy = nx * 15;
    S.tRx = -ny * 10;
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { S.tRx = 0; S.tRy = 0; });

  /* drag to spin */
  scene.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    S.dragging = true; S.lastX = e.clientX; S.lastT = performance.now(); S.vel = 0;
    scene.classList.add('dragging');
    try { scene.setPointerCapture(e.pointerId); } catch (_) { /* older browsers */ }
    ensure();
  });
  scene.addEventListener('pointermove', e => {
    if (!S.dragging) return;
    const now = performance.now();
    const dx  = e.clientX - S.lastX;
    const dtm = Math.max((now - S.lastT) / 1000, 0.008);
    S.lastX = e.clientX; S.lastT = now;
    S.angle -= dx * 0.012;                                           // drag right → front of the ring follows
    S.vel = lerp(S.vel, clamp((-dx * 0.012) / dtm, -9, 9), 0.5);     // remembered for inertia on release
  });
  const endDrag = () => { S.dragging = false; scene.classList.remove('dragging'); };
  scene.addEventListener('pointerup', endDrag);
  scene.addEventListener('pointercancel', endDrag);
  scene.addEventListener('lostpointercapture', endDrag);

  /* only animate while the hero is on screen */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      S.visible = en.isIntersecting;
      if (S.visible) ensure();
    }).observe(hero);
  }
  window.addEventListener('scroll', ensure, { passive: true });
  window.addEventListener('resize', () => { measure(); ensure(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); ensure(); });

  if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); ensure(); }).observe(stage);
  window.addEventListener('orientationchange', () => setTimeout(() => { measure(); ensure(); }, 250));

  measure();
  S.angle = -Math.PI / 2 + 0.4;
  render();
  ensure();

  return {
    // called when the About page is shown again
    wake() {
      measure();
      const raw = scrollProgress();
      if (raw !== null) S.p = prefersReduced() ? 0 : raw;
      S.visible = true;
      ensure();
    },
  };
})();


/* ----------------------------------------------------------
   8. STAT COUNTERS  (play when the stats scroll into view)
---------------------------------------------------------- */
const STAT_DATA = [
  { num: 4,   suffix: '+', label: 'Projects Completed' },
  { num: 12,  suffix: '+', label: 'Certifications' },
  { num: 100, suffix: '%', label: 'Passion' },
];

let counterRun  = 0;
let statsPlayed = false;

function setCounter(el, value, suffix) {
  el.innerHTML = value + '<span>' + suffix + '</span>';
}

function resetCounters() {
  counterRun++;
  statsPlayed = false;
  $$('.stat-num').forEach((el, i) => {
    const d = STAT_DATA[i];
    if (d) setCounter(el, prefersReduced() ? d.num : 0, d.suffix);
  });
}

function animateCounters() {
  const run = ++counterRun;
  const els = $$('.stat-num');
  if (prefersReduced()) {
    els.forEach((el, i) => STAT_DATA[i] && setCounter(el, STAT_DATA[i].num, STAT_DATA[i].suffix));
    return;
  }
  const dur = 1500, t0 = performance.now();
  (function tick(now) {
    if (run !== counterRun) return;                       // superseded by a newer run
    const t = clamp((now - t0) / dur);
    const e = 1 - Math.pow(1 - t, 3);                     // ease-out cubic
    els.forEach((el, i) => {
      const d = STAT_DATA[i];
      if (d) setCounter(el, Math.round(d.num * e), d.suffix);
    });
    if (t < 1) requestAnimationFrame(tick);
  })(t0);
}

(function initCounters() {
  resetCounters();
  const row = $('.stats-row');
  if (!row || !('IntersectionObserver' in window)) { animateCounters(); return; }
  new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting && !statsPlayed) { statsPlayed = true; animateCounters(); }
    });
  }, { threshold: 0.5 }).observe(row);
})();


/* ----------------------------------------------------------
   9. LIGHTBOX  (certificates + project images / videos)
---------------------------------------------------------- */
let lastFocus = null;

function openMedia(src, caption, type, alt) {
  const lb  = $('#lightbox');
  const img = $('#lightbox-img');
  const vid = $('#lightbox-video');
  lastFocus = document.activeElement;

  if (type === 'video') {
    img.style.display = 'none';
    vid.style.display = 'block';
    vid.src = src;
    const pl = vid.play();
    if (pl && pl.catch) pl.catch(() => {});
  } else {
    vid.pause();
    vid.removeAttribute('src');
    vid.style.display = 'none';
    img.style.display = 'block';
    img.src = src;
    img.alt = alt || caption;
  }
  $('#lightbox-caption').textContent = caption;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
  $('.lightbox-close', lb).focus({ preventScroll: true });
}

function openLightbox(src, caption) { openMedia(src, caption, 'image', caption + ' — certificate'); }
function openProjectMedia(src, caption, type) {
  openMedia(src, caption, type, caption + ' — project preview');
}

function closeLightbox() {
  const lb = $('#lightbox');
  if (!lb.classList.contains('active')) return;
  lb.classList.remove('active');
  document.body.style.overflow = '';
  const vid = $('#lightbox-video');
  vid.pause();
  // clear media after the fade-out so nothing flashes
  setTimeout(() => {
    if (lb.classList.contains('active')) return;
    vid.removeAttribute('src');
    $('#lightbox-img').removeAttribute('src');
  }, 380);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

document.addEventListener('keydown', e => {
  const lb = $('#lightbox');
  if (e.key === 'Escape') { closeLightbox(); closeMenu(); return; }
  if (e.key === 'Tab' && lb.classList.contains('active')) {      // keep focus inside the dialog
    const vid = $('#lightbox-video');
    const stops = [$('.lightbox-close', lb)];
    if (vid.style.display !== 'none') stops.push(vid);
    const i = stops.indexOf(document.activeElement);
    e.preventDefault();
    stops[(i + (e.shiftKey ? stops.length - 1 : 1)) % stops.length].focus();
  }
});

$$('.cert-image').forEach(img => {
  const title = img.closest('.cert-card')?.querySelector('.cert-title')?.textContent || 'certificate';
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', 'Enlarge ' + title + ' certificate');
  const open = () => openLightbox(img.currentSrc || img.src, title);
  img.addEventListener('click', open);
  img.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
});

$$('.project-thumb[role="button"]').forEach(el => {
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
});


/* ----------------------------------------------------------
   10. PROJECT TABS
---------------------------------------------------------- */
function switchTab(tab) {
  $$('.proj-tab').forEach(b => {
    const on = b.id === 'tab-' + tab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
    b.tabIndex = on ? 0 : -1;
  });
  $$('.proj-tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tab));
  observeReveals();
}

(function initTabKeys() {
  const tabs = $$('.proj-tab');
  tabs.forEach(b => { b.tabIndex = b.classList.contains('active') ? 0 : -1; });
  const list = $('.proj-tabs');
  if (!list) return;
  list.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = tabs.findIndex(b => b === document.activeElement);
    if (i < 0) return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    next.click();
  });
})();


/* ----------------------------------------------------------
   11. CONTACT FORM  (Formspree — original endpoint + payload)
---------------------------------------------------------- */
const FORM_FIELDS = ['fname', 'lname', 'femail', 'fsubject', 'fmessage'];
const FIELD_LABELS = {
  fname: 'your first name', lname: 'your last name', femail: 'your email address',
  fsubject: 'a subject', fmessage: 'a message',
};

FORM_FIELDS.forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => { el.classList.remove('is-invalid'); el.removeAttribute('aria-invalid'); });
});

function flagInvalid(el, msg) {
  el.classList.add('is-invalid');
  el.setAttribute('aria-invalid', 'true');
  el.focus();
  showToast(msg);
}

async function submitForm() {
  // validate
  for (const id of FORM_FIELDS) {
    const el = document.getElementById(id);
    if (!el.value.trim()) { flagInvalid(el, '⚠️ Please enter ' + FIELD_LABELS[id] + '.'); return; }
    if (id === 'femail' && !el.checkValidity()) { flagInvalid(el, '⚠️ Please enter a valid email address.'); return; }
  }

  const btn = $('.form-submit');
  btn.disabled    = true;
  btn.textContent = 'Sending…';

  const fname   = document.getElementById('fname').value.trim();
  const lname   = document.getElementById('lname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  try {
    const res = await fetch('https://formspree.io/f/mvzvppog', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name: `${fname} ${lname}`, email, subject, message }),
    });

    if (res.ok) {
      FORM_FIELDS.forEach(id => { document.getElementById(id).value = ''; });
      showToast('✅ Message sent! I\'ll get back to you soon.');
    } else {
      showToast('❌ Something went wrong. Please try again.');
    }
  } catch (err) {
    showToast('❌ Network error. Please try again.');
  } finally {
    btn.disabled    = false;
    btn.textContent = 'Send Message ✦';
  }
}

let toastTimer = null;
function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ----------------------------------------------------------
   MEDIA: project video thumbnails
   · portrait videos get the full frame (object-fit: contain)
   · autoplay only while on screen (saves battery / data on phones)
---------------------------------------------------------- */
(function initThumbVideos() {
  const vids = $$('.project-thumb video');
  if (!vids.length) return;

  const markOrientation = v => {
    if (v.videoWidth && v.videoHeight) v.classList.toggle('is-portrait', v.videoHeight > v.videoWidth);
  };
  vids.forEach(v => {
    v.muted = true; v.playsInline = true;
    if (v.readyState >= 1) markOrientation(v);
    v.addEventListener('loadedmetadata', () => markOrientation(v));
  });

  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const v = en.target;
      if (en.isIntersecting && !prefersReduced()) {
        const p = v.play(); if (p && p.catch) p.catch(() => {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.25 });
  vids.forEach(v => io.observe(v));
})();