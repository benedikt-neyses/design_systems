/* @ds-bundle: {"format":4,"namespace":"Retro1","components":[]} */
/* DS_retro_1 motion runtime. Framework-free: components are plain HTML + bundle.css classes (r1-*).
   It reproduces the source's Framer Motion / CSS / canvas motion with the values read from the page's own code: durations, delays and
   curves come from the token custom properties; springs are integrated per frame with the source's stiffness and damping. */
(function () {
  var root = document.documentElement;
  root.classList.add('r1-js');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function tok(name, fallback) { var v = getComputedStyle(root).getPropertyValue('--' + name).trim(); return v || fallback; }
  function ms(name, fallback) { var v = parseFloat(tok(name, '')); return isNaN(v) ? fallback : v; }
  function ease(name, fallback) { return tok('ease-' + name, fallback || 'ease'); }
  function nums(name, fallback) { var v = tok(name, ''); return v ? v.split(/\s+/).map(parseFloat) : fallback; }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function map(v, i0, i1, o0, o1) { return o0 + (o1 - o0) * clamp((v - i0) / (i1 - i0), 0, 1); }
  function anim(el, frames, opts) {
    if (!el || !el.animate) return null;
    opts = Object.assign({ fill: 'both' }, opts);
    if (reduce) { opts.duration = 1; opts.delay = 0; }
    return el.animate(frames, opts);
  }

  /* ---------- in view (Framer useInView / whileInView): IntersectionObserver with the source's margins ---------- */
  /** Calls cb(true|false) as el enters/leaves. opts: { margin: "top right bottom left", once: bool, amount: 0..1 } */
  function inView(el, opts, cb) {
    opts = opts || {};
    if (!('IntersectionObserver' in window)) { cb(true); return function () {}; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var hit = e.isIntersecting && e.intersectionRatio >= (opts.amount || 0);
        cb(hit, e);
        if (hit && opts.once) io.disconnect();
      });
    }, { rootMargin: opts.margin || '0px', threshold: opts.amount ? [opts.amount] : [0] });
    io.observe(el);
    return function () { io.disconnect(); };
  }

  /* ---------- springs (Framer's physics: stiffness, damping, mass) ---------- */
  /** A value that follows its target with a damped spring. onUpdate(v) each frame. */
  function spring(cfg, onUpdate, initial) {
    cfg = cfg || {}; var k = cfg.stiffness || 100, c = cfg.damping || 10, m = cfg.mass || 1;
    var x = initial || 0, v = 0, target = x, raf = 0, last = 0;
    function step(now) {
      var dt = Math.min((now - last) / 1000, 1 / 20); last = now;
      var n = Math.max(1, Math.ceil(dt / 0.001)), h = dt / n;
      for (var i = 0; i < n; i++) { var a = (-k * (x - target) - c * v) / m; v += a * h; x += v * h; }
      if (Math.abs(v) < (cfg.restSpeed || 0.01) && Math.abs(x - target) < (cfg.restDelta || 0.005)) { x = target; v = 0; onUpdate(x); raf = 0; return; }
      onUpdate(x); raf = requestAnimationFrame(step);
    }
    return {
      set: function (t) { target = t; if (reduce) { x = t; v = 0; onUpdate(x); return; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } },
      jump: function (t) { target = x = t; v = 0; onUpdate(x); },
      get: function () { return x; }
    };
  }
  function springTok(name, fallback) { var a = nums(name, fallback); return { stiffness: a[0], damping: a[1], mass: a[2] || 1 }; }

  /* ---------- swipe reveal: bar wipes up through the line while the text unclips (800ms, cubic-bezier(.77,0,.18,1)) ---------- */
  function swipe(el) { inView(el, { once: true, amount: 0 }, function (hit) { if (hit) el.classList.add('is-in'); }); }

  /* ---------- fade up: y 60 -> 0 (250ms ease-reveal) and opacity 0 -> 1 (300ms ease-out), both 100ms late ---------- */
  function fadeUp(el, opts) {
    opts = opts || {};
    var rise = parseFloat(tok('reveal-rise', '60px')) || 60;
    el.style.opacity = '0'; el.style.transform = 'translateY(' + rise + 'px)';
    inView(el, { once: true, margin: opts.margin || '0px 0px -50px 0px' }, function (hit) {
      if (!hit) return;
      var d = ms('delay-reveal', 100);
      var a = anim(el, [{ transform: 'translateY(' + rise + 'px)' }, { transform: 'none' }], { duration: ms('duration-250', 250), delay: d, easing: ease('reveal', 'cubic-bezier(.3,.03,.3,.97)'), composite: 'replace' });
      var b = anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms('duration-300', 300), delay: d, easing: 'ease-out', composite: 'add' });
      var done = function () { el.style.opacity = ''; el.style.transform = ''; };
      if (b) b.onfinish = done; else done();
    });
  }

  /* ---------- scroll helpers ---------- */
  var scrollers = [];
  function onScroll(fn) { scrollers.push(fn); fn(); return fn; }
  function tick() { for (var i = 0; i < scrollers.length; i++) scrollers[i](); }
  window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick);

  /** Section label: progress = 1 - top / viewport height; 0.2 -> 0.3 maps to y 0 -> -50px, smoothed by a spring (1000, 100). */
  function sectionLabel(el) {
    var row = el.querySelector('.r1-seclabel__row') || el.firstElementChild; if (!row) return;
    var rise = parseFloat(tok('section-label-rise', '-50px')) || -50;
    var s = spring(springTok('spring-label', [1000, 100, 1]), function (v) { row.style.transform = v ? 'translateY(' + v.toFixed(3) + 'px)' : 'none'; });
    onScroll(function () {
      if (reduce) return;
      var p = 1 - el.getBoundingClientRect().top / window.innerHeight;
      s.set(map(p, 0.2, 0.3, 0, rise));
    });
  }
  /** Hero title: y = scrollY mapped [0, 1000] -> [0, -500], clamped (no smoothing). */
  function heroParallax(el) {
    var to = parseFloat(tok('hero-parallax', '-500px')) || -500;
    onScroll(function () { if (reduce) return; var y = map(window.scrollY, 0, 1000, 0, to); el.style.transform = y ? 'translateY(' + y + 'px)' : 'none'; });
  }
  /** Header bar: scaleX = scroll progress of the page (raw). */
  function progress(el) {
    onScroll(function () { var h = document.documentElement.scrollHeight - window.innerHeight; el.style.transform = 'scaleX(' + (h > 0 ? clamp(window.scrollY / h, 0, 1) : 0) + ')'; });
  }
  /** Nav: the last [data-section] whose top is above the middle of the viewport marks its link (href="#id") with brackets. */
  function nav(header) {
    var links = $$('.r1-navlink', header);
    links.forEach(function (a) {
      a.addEventListener('click', function (e) { var id = (a.getAttribute('href') || '').slice(1), t = id && document.getElementById(id); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); } });
    });
    onScroll(function () {
      var cur = null;
      $$('[data-section]').forEach(function (s) { if (s.getBoundingClientRect().top < window.innerHeight / 2) cur = s.id; });
      links.forEach(function (a) { a.classList.toggle('is-active', !!cur && a.getAttribute('href') === '#' + cur); });
    });
    var bar = header.querySelector('.r1-header__progress'); if (bar) progress(bar);
  }

  /* ---------- section colour: a wrapper sets --active when it crosses the middle of the viewport ---------- */
  var RAMPS = {
    '#fb8569_#9b99ff': ['#fb8569', '#f0877a', '#e6898a', '#db8c9b', '#d08eac', '#c690bc', '#bb92cd', '#b095de', '#a697ee', '#9b99ff'],
    '#9b99ff_#f4fcc0': ['#9b99ff', '#a5a4f8', '#afaff1', '#b9baea', '#c3c5e3', '#ccd0dc', '#d6dbd5', '#e0e6ce', '#eaf1c7', '#f4fcc0'],
    '#f4fcc0_#fb8569': ['#f4fcc0', '#f5efb6', '#f6e2ad', '#f6d4a3', '#f7c799', '#f8ba90', '#f9ad86', '#f99f7c', '#fa9273', '#fb8569']
  };
  function ramp(a, b) { var r = RAMPS[a + '_' + b]; if (r) return r; r = RAMPS[b + '_' + a]; return r ? r.slice().reverse() : [a, b]; }
  var active = null, listeners = [];
  function setActive(color) {
    color = String(color).trim().toLowerCase();
    if (color === active) return;
    var prev = active || color; active = color;
    root.style.setProperty('--active', color);
    listeners.forEach(function (fn) { fn(color, prev); });
  }
  function onActive(fn) { listeners.push(fn); }
  function theme(el) {
    var c = el.getAttribute('data-active-color'); if (!c) return;
    inView(el, { margin: '-50% 0% -50% 0%' }, function (hit) { if (hit) setActive(c); });
  }

  /* ---------- canvas dot field: a dot every 20px; the pointer pushes dots out of a circle whose radius is its speed ---------- */
  function field(canvas, opts) {
    opts = opts || {};
    var ctx = canvas.getContext && canvas.getContext('2d'); if (!ctx) return;
    var pitch = parseFloat(tok('dot-pitch', '20px')) || 20, strength = ms('dot-push-strength', 50), maxSpeed = ms('dot-push-speed-max', 50);
    var lerpBack = parseFloat(tok('lerp-dots', '0.03')) || 0.03, lerpSpeed = parseFloat(tok('lerp-speed', '0.2')) || 0.2;
    var last = { x: 0, y: 0 }, ptr = { x: -9999, y: -9999 }, speed = 0, radius = ms('dot-push-base', 20);
    var dots = [], dpr = window.devicePixelRatio || 1, colour = opts.color || active || tok('active', '#fb8569'), steps = [], step = 10, raf = 0;
    var box = opts.box || null; /* when given, the field fills this element instead of the window */
    function size() { return box ? { w: box.clientWidth, h: box.clientHeight } : { w: window.innerWidth, h: window.innerHeight }; }
    function build() {
      var s = size(); dpr = window.devicePixelRatio || 1;
      canvas.width = s.w * dpr; canvas.height = s.h * dpr; canvas.style.width = s.w + 'px'; canvas.style.height = s.h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dots = [];
      for (var i = 0; i <= Math.floor(s.w / pitch); i++) for (var j = 0; j <= Math.floor(s.h / pitch); j++) dots.push({ x: pitch * i, y: pitch * j, ox: pitch * i, oy: pitch * j });
    }
    function move(e) {
      var r = canvas.getBoundingClientRect(), a = e.clientX - r.left, l = e.clientY - r.top, dx = a - last.x, dy = l - last.y;
      var m = Math.min(Math.sqrt(dx * dx + dy * dy), maxSpeed);
      speed += (m - speed) * lerpSpeed; last = { x: a, y: l }; ptr.x = a; ptr.y = l; radius = speed;
    }
    function frame() {
      raf = requestAnimationFrame(frame);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i], dx = d.ox - ptr.x, dy = d.oy - ptr.y, a = Math.sqrt(dx * dx + dy * dy);
        if (a < radius && !reduce) { var push = (1 - a / radius) * strength, ang = Math.atan2(dy, dx); d.x = ptr.x + Math.cos(ang) * (radius + push); d.y = ptr.y + Math.sin(ang) * (radius + push); }
        else { d.x += (d.ox - d.x) * lerpBack; d.y += (d.oy - d.y) * lerpBack; }
      }
      var s = size(); ctx.clearRect(0, 0, s.w, s.h);
      ctx.fillStyle = steps[step] || colour;
      for (var k = 0; k < dots.length; k++) { ctx.beginPath(); ctx.arc(dots[k].x, dots[k].y, 1, 0, 2 * Math.PI); ctx.fill(); }
      step = Math.min(step + 1, 10);
    }
    build(); window.addEventListener('resize', build); window.addEventListener('mousemove', move);
    onActive(function (c, prev) { steps = ramp(prev, c); step = 0; colour = c; });
    frame();
    return { stop: function () { cancelAnimationFrame(raf); window.removeEventListener('mousemove', move); window.removeEventListener('resize', build); }, color: function (c) { var p = colour; steps = ramp(p, c); step = 0; colour = c; } };
  }

  /* ---------- odometer: each digit is a ribbon 0..d (+10 per position, max 20) that rolls up 2000ms after 300ms ---------- */
  function odometer(el) {
    var value = el.getAttribute('data-value') || el.textContent.trim(); el.textContent = ''; el.classList.add('r1-odo');
    el.setAttribute('aria-label', value);
    Array.prototype.forEach.call(value, function (ch, idx) {
      if (!/\d/.test(ch)) { var s = document.createElement('span'); s.className = 'r1-odo__sep'; s.style.display = 'inline-block'; s.textContent = ch; s.setAttribute('aria-hidden', 'true'); el.appendChild(s); return; }
      var n = parseInt(ch, 10) + 1 + 10 * Math.min(idx, 2);
      var d = document.createElement('span'); d.className = 'r1-odo__d'; d.setAttribute('aria-hidden', 'true');
      var g = document.createElement('span'); g.className = 'r1-odo__ghost'; g.textContent = ch; d.appendChild(g);
      var rb = document.createElement('span'); rb.className = 'r1-odo__ribbon';
      for (var i = 0; i < n; i++) { var c = document.createElement('span'); c.textContent = i % 10; rb.appendChild(c); }
      d.appendChild(rb); el.appendChild(d);
    });
    inView(el, { once: true }, function (hit) { if (hit) requestAnimationFrame(function () { el.classList.add('is-in'); }); });
    return { replay: function () { el.classList.remove('is-in'); void el.offsetWidth; el.classList.add('is-in'); } };
  }

  /* ---------- quote carousel: chars 0.2 -> 1 (300ms, 20ms apart), 5s per quote, paused off screen ---------- */
  function splitQuote(p) {
    var words = p.textContent.trim().split(/\s+/); p.textContent = ''; var chars = [];
    words.forEach(function (w) {
      var ws = document.createElement('span'); ws.className = 'r1-quote__word';
      Array.prototype.forEach.call(w, function (ch) { var c = document.createElement('span'); c.className = 'r1-quote__c'; c.textContent = ch; ws.appendChild(c); chars.push(c); });
      ws.appendChild(document.createTextNode(' ')); p.appendChild(ws);
    });
    return chars;
  }
  function quote(el) {
    var items = $$('.r1-quote__item', el), idx = $$('.r1-quote__idx', el), cur = -1, period = ms('duration-quote', 5000);
    var chars = items.map(function (it) { var p = it.querySelector('.r1-quote__text'); return p ? splitQuote(p) : []; });
    var dur = ms('duration-300', 300), stag = ms('stagger-char', 20), e = ease('tween', 'cubic-bezier(.25,.1,.35,1)');
    function show(i) {
      if (i === cur) return;
      if (cur > -1) { items[cur].classList.remove('is-active'); if (idx[cur]) idx[cur].classList.remove('is-active');
        chars[cur].forEach(function (c) { anim(c, [{ opacity: getComputedStyle(c).opacity }, { opacity: 0.2 }], { duration: dur, easing: e }); }); }
      cur = i; items[i].classList.add('is-active');
      if (idx[i]) { idx[i].classList.remove('is-active'); void idx[i].offsetWidth; idx[i].classList.add('is-active'); }
      chars[i].forEach(function (c, k) { anim(c, [{ opacity: 0.2 }, { opacity: 1 }], { duration: dur, delay: k * stag, easing: e }); });
      started = Date.now();
    }
    var started = Date.now(), visible = false, pausedAt = 0;
    idx.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    inView(el, {}, function (hit) {
      visible = hit; el.classList.toggle('is-paused', !hit);
      if (hit) { if (cur < 0) show(0); else if (pausedAt) started += Date.now() - pausedAt; pausedAt = 0; }
      else pausedAt = Date.now();
    });
    (function loop() { if (visible && items.length > 1 && Date.now() - started >= period) show((cur + 1) % items.length); requestAnimationFrame(loop); })();
    return { show: show };
  }

  /* ---------- partnership dots: lid springs to -40%/-40% on hover (500/25), back with a critically damped spring (550/46.9) ---------- */
  function eyes(el) {
    $$('.r1-eye', el).forEach(function (cell) {
      var lid = cell.querySelector('.r1-eye__lid'); if (!lid) return;
      var pos = 0, open = springTok('spring-eye-open', [500, 25, 1]), close = springTok('spring-eye-close', [550, 46.9, 1]);
      var draw = function (v) { pos = v; lid.style.transform = v ? 'translate(' + v + '%,' + v + '%)' : 'none'; };
      var sOpen = null, sClose = null;
      function go(to, cfg) { var s = spring(Object.assign({ restSpeed: 0.1, restDelta: 0.05 }, cfg), draw, pos); s.set(to); }
      cell.addEventListener('mouseenter', function () { go(parseFloat(tok('eye-open', '-40%')) || -40, open); });
      cell.addEventListener('mouseleave', function () { go(0, close); });
    });
  }

  /* ---------- careers rings: follow the pointer (lerp 0.15), clamped to the frame's circle; each ring moves by its factor ---------- */
  function rings(el) {
    var frame = el.querySelector('.r1-rings__frame'), list = $$('.r1-rings__ring', el); if (!frame) return;
    var f = nums('ring-factors', [0.02, 0.32, 0.42, 0.52, 0.62, 0.72, 0.8, 0.9]), lerp = parseFloat(tok('lerp-rings', '0.15')) || 0.15;
    var m = null, t = { x: 0, y: 0 }, near = false, raf = 0; /* no pull until the pointer has moved */
    window.addEventListener('mousemove', function (e) { m = { x: e.clientX, y: e.clientY }; });
    function loop() {
      var r = frame.getBoundingClientRect(), c = r.width / 2, dx = m ? m.x - (r.left + c) : 0, dy = m ? m.y - (r.top + c) : 0, x, y;
      if (Math.sqrt(dx * dx + dy * dy) > c) { var a = Math.atan2(dy, dx); x = Math.cos(a) * c; y = Math.sin(a) * c; } else { x = dx; y = dy; }
      t.x += (x - t.x) * lerp; t.y += (y - t.y) * lerp;
      frame.style.transform = 'translate3d(' + f[0] * t.x + 'px,' + f[0] * t.y + 'px,0)';
      list.forEach(function (ring, i) { var k = f[i + 1] || 1; ring.style.transform = 'translate3d(' + k * t.x + 'px,' + k * t.y + 'px,0)'; });
      raf = near && !reduce ? requestAnimationFrame(loop) : 0;
    }
    inView(el, { margin: '10% 0% 10% 0%' }, function (hit) { near = hit; if (hit && !raf) raf = requestAnimationFrame(loop); });
  }

  /* ---------- suite card: hover fills the card (CSS, 260ms) and opens the description (height + opacity, 300ms ease-tween) ---------- */
  function suite(card) {
    var more = card.querySelector('.r1-suitecard__more'); if (!more) return;
    var mq = window.matchMedia('(min-width: 640px)'), dur = ms('duration-300', 300), e = ease('tween', 'cubic-bezier(.25,.1,.35,1)');
    function to(open) {
      if (!mq.matches) { more.style.height = ''; more.style.opacity = ''; return; }
      var from = more.getBoundingClientRect().height, h = open ? more.scrollHeight : 0, o0 = getComputedStyle(more).opacity;
      more.style.height = h + 'px'; more.style.opacity = open ? '1' : '0';
      anim(more, [{ height: from + 'px', opacity: o0 }, { height: h + 'px', opacity: open ? 1 : 0 }], { duration: dur, easing: e, fill: 'none' });
    }
    card.addEventListener('mouseenter', function () { to(true); });
    card.addEventListener('mouseleave', function () { to(false); });
    card.addEventListener('focusin', function () { to(true); });
    card.addEventListener('focusout', function () { to(false); });
  }

  /* ---------- wire everything ---------- */
  function auto(ctx) {
    ctx = ctx || document;
    $$('.r1-swipe', ctx).forEach(swipe);
    $$('[data-reveal="fade-up"]', ctx).forEach(function (el) { fadeUp(el, { margin: el.getAttribute('data-reveal-margin') || undefined }); });
    $$('.r1-seclabel', ctx).forEach(sectionLabel);
    $$('[data-parallax="hero"]', ctx).forEach(heroParallax);
    $$('.r1-header', ctx).forEach(nav);
    $$('[data-active-color]', ctx).forEach(theme);
    $$('canvas.r1-field', ctx).forEach(function (c) { if (window.matchMedia('(min-width: 640px)').matches) field(c, { box: c.hasAttribute('data-contained') ? c.parentElement : null }); });
    $$('[data-odometer]', ctx).forEach(odometer);
    $$('.r1-quote', ctx).forEach(quote);
    $$('.r1-eyes', ctx).forEach(eyes);
    $$('.r1-rings', ctx).forEach(rings);
    $$('.r1-suitecard', ctx).forEach(suite);
  }

  window.Retro1 = {
    reduce: reduce, tok: tok, ease: ease, ms: ms, inView: inView, spring: spring,
    swipe: swipe, fadeUp: fadeUp, sectionLabel: sectionLabel, heroParallax: heroParallax, progress: progress, nav: nav,
    theme: theme, setActive: setActive, onActive: onActive, ramp: ramp, field: field,
    odometer: odometer, quote: quote, eyes: eyes, rings: rings, suite: suite, auto: auto
  };
})();
