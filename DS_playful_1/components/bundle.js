/* @ds-bundle: {"format":4,"namespace":"Playful1","components":[]} */
/* DS_playful_1 motion runtime, window.Playful1. Framework-free: components are plain HTML + bundle.css classes (p1-*), and this
   file replays units.gr's GSAP code with the Web Animations API and requestAnimationFrame:
   the shape-overlay colour wave on buttons, the marquee loop, the falling arrows, the footer paint grid, the scroll batch
   reveal, the word-by-word scrub, the mobile menu wipe, the booking drawer, the dropdown, the newsletter submit arrow, the
   pinned horizontal gallery and the skeleton page change. Durations, delays and eases are the source's; GSAP eases map to
   the cubic-bezier tokens (expo.out = ease-expo-out, power2.inOut = ease-in-out-cubic, power4.out = ease-out-quint ...). */
(function () {
  var root = document.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  root.classList.add('p1-js');

  function tok(name, fallback) { var v = getComputedStyle(root).getPropertyValue('--' + name).trim(); return v || fallback; }
  var EASE = {
    'expo.out': 'ease-expo-out', 'expo.in': 'ease-expo-in', 'expo.inOut': 'ease-expo-in-out',
    'power2.inOut': 'ease-in-out-cubic', 'power2.in': 'ease-in-cubic', 'power4.out': 'ease-out-quint',
    'back.out': 'ease-back-out', 'none': 'ease-linear'
  };
  var FALLBACK = {
    'ease-expo-out': 'cubic-bezier(0.19, 1, 0.22, 1)', 'ease-expo-in': 'cubic-bezier(0.7, 0, 0.84, 0)', 'ease-expo-in-out': 'cubic-bezier(0.87, 0, 0.13, 1)',
    'ease-in-out-cubic': 'cubic-bezier(0.65, 0, 0.35, 1)', 'ease-in-cubic': 'cubic-bezier(0.32, 0, 0.67, 0)', 'ease-out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
    'ease-back-out': 'cubic-bezier(0.34, 1.4, 0.64, 1)', 'ease-linear': 'linear'
  };
  /** ease('expo.out') or ease('ease-expo-out') -> the CSS timing function. */
  function ease(name) { var t = EASE[name] || name; return tok(t, FALLBACK[t] || 'ease'); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function list(t, ctx) { if (!t) return []; if (typeof t === 'string') return $$(t, ctx); if (t.length !== undefined && !t.nodeType) return Array.prototype.slice.call(t); return [t]; }
  function inOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var SVGNS = 'http://www.w3.org/2000/svg';

  /* ------------------------------------------------------------------ tween: one GSAP-style tween on many targets */
  // {from, to, duration (s), ease, delay (s), stagger (s)}. Holds the end state. Returns a Promise for the last target.
  function tween(targets, o) {
    var els = list(targets), last = Promise.resolve();
    els.forEach(function (el, i) {
      if (!el.animate) return;
      var delay = ((o.delay || 0) + (o.stagger || 0) * i) * 1000;
      var dur = reduce ? 1 : (o.duration == null ? 0.5 : o.duration) * 1000;
      var a = el.animate([o.from || {}, o.to], { duration: dur, delay: reduce ? 0 : delay, easing: ease(o.ease || 'expo.out'), fill: 'both' });
      last = a.finished.then(function () { try { a.commitStyles(); a.cancel(); } catch (e) {} return el; });
    });
    return last;
  }

  /* ------------------------------------------------------------------ fill: the shape-overlay colour wave (class fr in the source) */
  // Three SVG layers rise through a button from the bottom with a wobbly 3-point edge on hover and drain upwards on leave.
  // Each point runs 0.3s (power2.inOut) after a random delay up to 0.2s; each layer starts 0.2s after the one before.
  // Layers 1 and 2 take random colours of the wave palette; layer 3, the one that stays, takes data-fill (a token name or hex; default purple).
  // The source leaves the label white over the last layer; here it turns black (5.3:1 on purple) unless data-fill-ink="white".
  var WAVE = ['wave-1', 'wave-2', 'wave-3', 'wave-4', 'wave-5'];
  function fill(el, opts) {
    if (!el || el.__p1fill) return el && el.__p1fill;
    opts = opts || {};
    var color = opts.color || el.getAttribute('data-fill') || 'purple';
    var svg = el.querySelector('svg.p1-wave');
    if (!svg) {
      svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('class', 'p1-wave'); svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
      for (var k = 1; k <= 3; k++) { var p = document.createElementNS(SVGNS, 'path'); p.setAttribute('class', 'p1-wave__path _' + k); svg.appendChild(p); }
      el.insertBefore(svg, el.firstChild);
    }
    var paths = svg.querySelectorAll('path'), N = paths.length, P = 3;
    var colors = WAVE.map(function (n) { return tok(n, '#000'); });
    var pts = [], delays = [], opened = false, start = 0, raf = 0, DUR = 0.3, MAXD = 0.2, PER = 0.2;
    for (var a = 0; a < N; a++) { pts.push([100, 100, 100]); }
    function render() {
      for (var a = 0; a < N; a++) {
        var n = pts[a], d = opened ? 'M 0 0 V ' + n[0] + ' C' : 'M 0 ' + n[0] + ' C';
        for (var o = 0; o < P - 1; o++) { var s = (o + 1) / (P - 1) * 100, c = s - 1 / (P - 1) * 100 / 2; d += ' ' + c + ' ' + n[o] + ' ' + c + ' ' + n[o + 1] + ' ' + s + ' ' + n[o + 1]; }
        d += opened ? ' V 100 H 0' : ' V 0 H 0';
        paths[a].setAttribute('d', d);
      }
    }
    function frame(now) {
      var t = (now - start) / 1000, done = true;
      for (var a = 0; a < N; a++) {
        var lag = PER * (opened ? a : N - a - 1);
        for (var u = 0; u < P; u++) {
          var p = Math.min(1, Math.max(0, (t - delays[u] - lag) / DUR)); if (p < 1) done = false;
          pts[a][u] = 100 - 100 * inOutCubic(p);
        }
      }
      render(); raf = done ? 0 : requestAnimationFrame(frame);
    }
    function toggle(open) {
      opened = open;
      if (open) {
        shuffle(colors);
        paths[0].setAttribute('fill', colors[0]); paths[1].setAttribute('fill', colors[1]); paths[2].setAttribute('fill', color ? resolve(color) : colors[2]);
      }
      el.classList.toggle('is-filled', open);
      for (var u = 0; u < P; u++) delays[u] = Math.random() * MAXD;
      for (var a = 0; a < N; a++) pts[a] = [100, 100, 100];
      if (reduce) { for (var b = 0; b < N; b++) pts[b] = [0, 0, 0]; render(); return; }
      cancelAnimationFrame(raf); start = performance.now(); raf = requestAnimationFrame(frame);
    }
    function resolve(c) { return /^--|^[a-z-]+$/.test(c) && c.indexOf('#') < 0 ? tok(c.replace(/^--/, ''), c) : c; }
    function enter() { toggle(true); } function leave() { toggle(false); }
    el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave);
    el.addEventListener('focus', enter); el.addEventListener('blur', leave);
    opened = false; for (var z = 0; z < N; z++) pts[z] = [0, 0, 0]; render();
    var api = { open: enter, close: leave, destroy: function () { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave); el.removeEventListener('focus', enter); el.removeEventListener('blur', leave); cancelAnimationFrame(raf); el.__p1fill = null; } };
    el.__p1fill = api; return api;
  }

  /* ------------------------------------------------------------------ marquee: seamless loop (GSAP horizontalLoop, speed 1 = 100px/s) */
  function marquee(el, opts) {
    if (!el || el.__p1marquee) return el && el.__p1marquee;
    opts = opts || {};
    var speed = (opts.speed || parseFloat(el.getAttribute('data-speed')) || 1) * parseFloat(tok('marquee-speed', '100'));
    var dir = (opts.reverse || el.hasAttribute('data-reverse')) ? 1 : -1;
    var track = el.querySelector('.p1-marquee__track');
    if (!track) return null;
    // repeat the items until one track is at least as wide as the band, then add one clone track for the seam
    var guard = 0; var items = track.innerHTML;
    while (track.scrollWidth < el.clientWidth && guard++ < 12) track.insertAdjacentHTML('beforeend', items);
    var clone = track.cloneNode(true); clone.setAttribute('aria-hidden', 'true'); el.appendChild(clone);
    var w = track.offsetWidth, x = 0, last = performance.now(), raf = 0, paused = false;
    function step(now) {
      var dt = Math.min(64, now - last) / 1000; last = now;
      if (!paused) { x += dir * speed * dt; if (x <= -w) x += w; if (x > 0) x -= w; }
      track.style.transform = clone.style.transform = 'translate3d(' + x + 'px,0,0)';
      raf = requestAnimationFrame(step);
    }
    if (!reduce) raf = requestAnimationFrame(step);
    window.addEventListener('resize', function () { w = track.offsetWidth; });
    var api = { pause: function () { paused = true; }, play: function () { paused = false; last = performance.now(); }, destroy: function () { cancelAnimationFrame(raf); clone.remove(); el.__p1marquee = null; } };
    if (el.hasAttribute('data-hover-pause')) { el.addEventListener('mouseenter', api.pause); el.addEventListener('mouseleave', api.play); }
    el.__p1marquee = api; return api;
  }

  /* ------------------------------------------------------------------ arrows: two arrows drop in, stretch and fall out, forever */
  // Per arrow (stagger 0.1s): from yPercent -400, scaleY 2 to rest (1s expo.out); then yPercent 280 with scaleY 2 (1s expo.in). repeatDelay 0.1s.
  function arrows(svg) {
    if (!svg || svg.__p1arrows) return;
    var groups = svg.querySelectorAll('.p1-arrow-group'), n = groups.length, S = 0.1, T = S * (n - 1) + 1, cycle = T * 2 + 0.1;
    var out = [];
    Array.prototype.forEach.call(groups, function (g, i) {
      g.style.transformBox = 'fill-box'; g.style.transformOrigin = '50% 0%';
      if (reduce || !g.animate) return;
      var inA = i * S, inB = inA + 1, outA = T + i * S, outB = outA + 1;
      var up = 'translateY(-400%) scaleY(2)', rest = 'translateY(0) scaleY(1)', down = 'translateY(280%) scaleY(2)';
      out.push(g.animate([
        { offset: 0, transform: up },
        { offset: inA / cycle, transform: up, easing: ease('expo.out') },
        { offset: inB / cycle, transform: rest },
        { offset: outA / cycle, transform: rest, easing: ease('expo.in') },
        { offset: outB / cycle, transform: down },
        { offset: 1, transform: down }
      ], { duration: cycle * 1000, iterations: Infinity }));
    });
    svg.__p1arrows = out; return out;
  }

  /* ------------------------------------------------------------------ paint: the footer box grid */
  // The short side holds `boxes` squares (10; 9 under 1024). Six colours are seeded at evenly spaced cells with a ±25% jitter.
  // Click a box to paint it a random colour; hold the mouse and sweep to paint many. Colours rotate on every rebuild.
  function paint(el, opts) {
    if (!el) return null;
    opts = opts || {};
    var names = opts.colors || ['purple', 'blue', 'yellow', 'orange', 'green', 'red'];
    var colors = names.map(function (c) { return c.charAt(0) === '#' ? c : tok(c, c); });
    var down = false;
    function count() { return opts.boxes || parseInt(el.getAttribute('data-boxes'), 10) || (window.innerWidth < 1024 ? 9 : 10); }
    function build() {
      el.innerHTML = '';
      var W = el.clientWidth, H = el.clientHeight, size = Math.floor(Math.min(W, H) / count());
      if (!size) return;
      var cols = Math.ceil(W / size), rows = Math.ceil(H / size), total = cols * rows;
      el.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)'; el.style.gridTemplateRows = 'repeat(' + rows + ', 1fr)';
      var step = Math.floor(total / (colors.length + 1));
      var seeds = colors.map(function (c, i) { var base = step * (i + 1), j = Math.floor(0.25 * step), r = Math.floor(Math.random() * (2 * j + 1)) - j; return Math.min(Math.max(base + r, 0), total - 1); });
      var frag = document.createDocumentFragment();
      for (var d = 0; d < total; d++) {
        var b = document.createElement('i'), s = seeds.indexOf(d);
        if (s !== -1) b.style.background = colors[s];
        frag.appendChild(b);
      }
      el.appendChild(frag);
      colors.push(colors.shift());
    }
    function pick() { return colors[Math.floor(Math.random() * colors.length)]; }
    el.addEventListener('pointerdown', function (e) { down = true; if (e.target.parentNode === el) e.target.style.background = pick(); });
    el.addEventListener('pointerover', function (e) { if (down && e.target.parentNode === el) e.target.style.background = pick(); });
    window.addEventListener('pointerup', function () { down = false; });
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 300); });
    build();
    return { rebuild: build };
  }

  /* ------------------------------------------------------------------ pixel: draw a pixel icon on its hairline grid */
  var PIXELS = {"smile":["................","....########....","...#........#...","..#..........#..","..#..##..##..#..","..#..........#..","..#..........#..","..#.#......#.#..","..#..######..#..","...#........#...","....########....","................","................"],"house":["................",".......##.......","......####......",".....##..##.....","....##....##....","...##......##...","..############..","...#........#...","...#..##....#...","...#..##..###...","...#..##..###...","...##########...","................"],"heart":["................","................","...###....###...","..#####..#####..","..############..","..############..","..############..","...##########...","....########....",".....######.....","......####......",".......##.......","................"],"bolt":["................","........###.....",".......###......","......###.......",".....###........","....#######.....","......####......",".....###........","....###.........","...###..........","..##............","................","................"]};
  // pixel(el, 'heart' | rows[], {color, draw}) ; draw: true lights the cells in reading order (40ms apart) when called.
  function pixel(el, art, opts) {
    if (!el) return;
    opts = opts || {};
    var rows = typeof art === 'string' ? PIXELS[art] : art || PIXELS[el.getAttribute('data-pixel')];
    if (!rows) return;
    var c = rows[0].length, r = rows.length;
    el.classList.add('p1-pixel'); el.style.setProperty('--cols', c); el.style.setProperty('--rows', r);
    var color = opts.color || el.getAttribute('data-color');
    if (color) el.style.setProperty('--pixel', color.charAt(0) === '#' ? color : 'var(--' + color + ')');
    el.innerHTML = '';
    var on = [];
    rows.forEach(function (row) { for (var x = 0; x < c; x++) { var i = document.createElement('i'); if (row.charAt(x) === '#') { on.push(i); if (!opts.draw) i.className = 'is-on'; } el.appendChild(i); } });
    if (opts.draw) on.forEach(function (i, k) { setTimeout(function () { i.className = 'is-on'; }, reduce ? 0 : k * 40); });
    el.setAttribute('role', 'img');
    return on.length;
  }

  /* ------------------------------------------------------------------ reveal: ScrollTrigger.batch (autoAlpha 0 -> 1, y 40 -> 0, 1.6s expo.out) */
  function reveal(targets, opts) {
    opts = opts || {};
    var els = list(targets || '[data-reveal]').filter(function (e) { return !e.classList.contains('is-revealed'); });
    function show(el) {
      var delay = parseFloat(el.getAttribute('data-delay') || 0) || 0, fade = el.getAttribute('data-reveal') === 'fade';
      el.classList.add('is-revealed');
      tween(el, { from: { opacity: 0, transform: fade ? 'none' : 'translateY(' + tok('reveal-distance', '40px') + ')' }, to: { opacity: 1, transform: 'none' }, duration: 1.6, delay: delay, ease: 'expo.out' });
    }
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('is-revealed'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); show(en.target); } });
    }, { root: opts.root || null, threshold: 0.01 });
    els.forEach(function (e) { io.observe(e); });
    return io;
  }

  /* ------------------------------------------------------------------ words: opacity .2 -> 1 word by word as the block scrolls through */
  function words(el, opts) {
    if (!el || el.__p1words) return;
    opts = opts || {};
    var text = el.textContent.trim().split(/\s+/);
    el.innerHTML = text.map(function (w) { return '<span class="p1-word">' + w.replace(/</g, '&lt;') + '</span>'; }).join(' ');
    el.classList.add('p1-words');
    var spans = el.querySelectorAll('.p1-word'), scroller = opts.scroller || window;
    function update() {
      var r = el.getBoundingClientRect(), vh = scroller === window ? window.innerHeight : scroller.getBoundingClientRect().bottom;
      var top = scroller === window ? 0 : scroller.getBoundingClientRect().top;
      var p = Math.min(1, Math.max(0, (vh - 100 - r.top) / Math.max(1, (vh - top) * 0.7)));
      var n = Math.round(p * spans.length);
      for (var i = 0; i < spans.length; i++) spans[i].classList.toggle('is-lit', i < n);
    }
    (scroller === window ? window : scroller).addEventListener('scroll', update, { passive: true }); update();
    el.__p1words = true;
  }

  /* ------------------------------------------------------------------ menu: the mobile tile menu wipes down (clipPath 1s power2.inOut), items rise 40px, 70ms apart */
  function menu(bar, panel) {
    if (!bar) return;
    panel = panel || document.querySelector(bar.getAttribute('data-menu') || '.p1-menu');
    var btn = bar.querySelector('.p1-sidebar__burger'), open = false;
    function set(o) {
      open = o; bar.classList.toggle('is-open', o); if (btn) btn.setAttribute('aria-expanded', o);
      if (o) {
        panel.style.display = 'flex';
        tween(panel, { from: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' }, to: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }, duration: 1, ease: 'power2.inOut' });
        tween(panel.children, { from: { opacity: 0, transform: 'translateY(40px)' }, to: { opacity: 1, transform: 'none' }, duration: 0.4, stagger: 0.07, ease: 'expo.out' });
      } else {
        tween(panel, { from: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }, to: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' }, duration: 1, ease: 'power2.inOut' }).then(function () { if (!open) panel.style.display = 'none'; });
      }
    }
    if (btn) btn.addEventListener('click', function () { set(!open); });
    return { open: function () { set(true); }, close: function () { set(false); }, toggle: function () { set(!open); } };
  }

  /* ------------------------------------------------------------------ drawer: the booking panel ("pinned" modal theme) */
  // Open: scrim fades in and the panel slides from the right, 0.8s power2.inOut. Close: 1s. Esc and the scrim close it.
  function drawer(el) {
    if (!el) return null;
    if (el.__p1drawer) return el.__p1drawer;
    var scrim = el.querySelector('.p1-drawer__scrim'), panel = el.querySelector('.p1-drawer__panel'), isOpen = false, last = null;
    function open() {
      if (isOpen) return; isOpen = true; last = document.activeElement;
      el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
      tween(scrim, { from: { opacity: 0 }, to: { opacity: 1 }, duration: 0.8, ease: 'power2.inOut' });
      tween(panel, { from: { transform: 'translateX(110%)' }, to: { transform: 'translateX(0)' }, duration: 0.8, ease: 'power2.inOut' });
      $$('.p1-arrows__art', el).forEach(arrows);
      var f = el.querySelector('.p1-close'); if (f) setTimeout(function () { f.focus(); }, 50);
    }
    function close() {
      if (!isOpen) return; isOpen = false;
      tween(scrim, { from: { opacity: 1 }, to: { opacity: 0 }, duration: 1, ease: 'power2.inOut' });
      tween(panel, { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(110%)' }, duration: 1, ease: 'power2.inOut' }).then(function () { if (!isOpen) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } });
      if (last && last.focus) last.focus();
    }
    if (scrim) scrim.addEventListener('click', close);
    $$('[data-close]', el).forEach(function (b) { b.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    var api = { open: open, close: close }; el.__p1drawer = api; return api;
  }

  /* ------------------------------------------------------------------ select: the dropdown pane unrolls (clipPath + height, 1s expo.out; closes in 0.7s) */
  function select(el) {
    if (!el || el.__p1select) return;
    var btn = el.querySelector('.p1-select__button'), pane = el.querySelector('.p1-select__pane'), value = el.querySelector('.p1-select__value'), open = false;
    function set(o) {
      open = o; el.classList.toggle('is-open', o); btn.setAttribute('aria-expanded', o);
      var h = pane.scrollHeight;
      if (o) tween(pane, { from: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', height: '0px' }, to: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', height: h + 'px' }, duration: 1, ease: 'expo.out' });
      else tween(pane, { from: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', height: pane.offsetHeight + 'px' }, to: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', height: '0px' }, duration: 0.7, ease: 'expo.out' });
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!open); });
    $$('.p1-select__option', el).forEach(function (o) { o.addEventListener('click', function () { $$('.p1-select__option', el).forEach(function (x) { x.classList.remove('is-active'); }); o.classList.add('is-active'); if (value) value.textContent = o.textContent; set(false); }); });
    document.addEventListener('click', function (e) { if (open && !el.contains(e.target)) set(false); });
    el.__p1select = true;
  }

  /* ------------------------------------------------------------------ submit: the newsletter arrow flies out up-right, a check rises in, then they swap back after 4s */
  function submit(form, onSubmit) {
    if (!form || form.__p1submit) return;
    var btn = form.querySelector('.p1-news__submit'), arrow = form.querySelector('.p1-news__arrow'), check = form.querySelector('.p1-news__check'), field = form.querySelector('.p1-news__field'), err = form.querySelector('.p1-news__error');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = field && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
      if (field) field.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (err) err.textContent = ok ? '' : (field.value ? 'Check the email format.' : 'Please add your email.');
      if (!ok) return;
      if (onSubmit) onSubmit(field.value);
      tween(arrow, { from: { transform: 'translate(0,0)' }, to: { transform: 'translate(120%,-120%)' }, duration: 0.4, ease: 'power4.out' });
      tween(check, { from: { transform: 'translateY(110%)', opacity: 1 }, to: { transform: 'translateY(0)', opacity: 1 }, duration: 0.7, ease: 'power4.out' });
      setTimeout(function () {
        form.reset();
        tween(check, { from: { transform: 'translateY(0)', opacity: 1 }, to: { transform: 'translateY(-140%)', opacity: 1 }, duration: 0.7, ease: 'power4.out' });
        tween(arrow, { from: { transform: 'translate(-100%,100%)' }, to: { transform: 'translate(0,0)' }, duration: 0.7, ease: 'power4.out' });
      }, 4000);
    });
    form.__p1submit = true;
  }

  /* ------------------------------------------------------------------ hscroll: a pinned row that moves sideways as the page scrolls */
  function hscroll(section, opts) {
    if (!section || section.__p1h) return;
    opts = opts || {};
    var pin = section.querySelector('.p1-hscroll__pin'), track = section.querySelector('.p1-hscroll__track'), scroller = opts.scroller || window;
    if (window.innerWidth < 1024) return;
    var dist = 0;
    function measure() { dist = Math.max(0, track.scrollWidth - pin.clientWidth); section.style.height = (pin.offsetHeight + dist + (opts.extra || 400)) + 'px'; update(); }
    function update() {
      var r = section.getBoundingClientRect(), top = scroller === window ? 0 : scroller.getBoundingClientRect().top;
      var total = section.offsetHeight - pin.offsetHeight, p = Math.min(1, Math.max(0, (top - r.top) / Math.max(1, total)));
      track.style.transform = 'translate3d(' + (-dist * p) + 'px,0,0)';
    }
    (scroller === window ? window : scroller).addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure); measure();
    section.__p1h = true;
  }

  /* ------------------------------------------------------------------ skeleton: the page-change curtain */
  // Blocks rise 200px into place (0.5s back.out(1.2), 0.1s apart), then fade (0.5s power2.in, 0.1s apart). Returns a Promise.
  function skeleton(el, between) {
    if (!el) return Promise.resolve();
    var items = $$('.p1-skeleton__item', el);
    el.classList.add('is-active');
    items.forEach(function (i) { i.style.opacity = 0; i.style.transform = 'translateY(200px)'; });
    return tween(items, { from: { opacity: 0, transform: 'translateY(200px)' }, to: { opacity: 1, transform: 'translateY(0)' }, duration: 0.5, stagger: 0.1, ease: 'back.out' })
      .then(function () { if (between) between(); return tween(items, { from: { opacity: 1 }, to: { opacity: 0 }, duration: 0.5, stagger: 0.1, ease: 'power2.in' }); })
      .then(function () { el.classList.remove('is-active'); });
  }

  /* ------------------------------------------------------------------ auto: bind everything marked up in the page */
  function auto(ctx) {
    ctx = ctx || document;
    $$('[data-fill], .p1-cta, .p1-strip, .p1-book, .p1-news__submit', ctx).forEach(function (el) { if (!el.hasAttribute('data-no-fill')) fill(el); });
    $$('.p1-marquee', ctx).forEach(function (el) { marquee(el); });
    $$('.p1-arrows__art', ctx).forEach(function (el) { if (!el.closest('.p1-drawer')) arrows(el); });
    $$('[data-paint]', ctx).forEach(function (el) { paint(el); });
    $$('[data-pixel]', ctx).forEach(function (el) { pixel(el); });
    $$('[data-words]', ctx).forEach(function (el) { words(el); });
    $$('.p1-select', ctx).forEach(select);
    $$('form.p1-news', ctx).forEach(function (f) { submit(f); });
    $$('.p1-sidebar', ctx).forEach(function (s) { if (s.querySelector('.p1-sidebar__burger')) menu(s); });
    $$('.p1-drawer', ctx).forEach(drawer);
    $$('[data-drawer-open]', ctx).forEach(function (b) { b.addEventListener('click', function (e) { var d = document.querySelector(b.getAttribute('data-drawer-open')); if (d) { e.preventDefault(); drawer(d).open(); } }); });
    $$('.p1-hscroll', ctx).forEach(function (s) { hscroll(s); });
    reveal($$('[data-reveal]', ctx));
  }

  window.Playful1 = {
    version: '1.0.0', reduceMotion: reduce, ease: ease, tween: tween,
    fill: fill, marquee: marquee, arrows: arrows, paint: paint, pixel: pixel, pixels: PIXELS,
    reveal: reveal, words: words, menu: menu, drawer: drawer, select: select, submit: submit, hscroll: hscroll, skeleton: skeleton,
    auto: auto
  };
})();
