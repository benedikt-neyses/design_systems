/* @ds-bundle: {"format":4,"namespace":"Modern1","components":[]} */
/* DS_modern_1 motion runtime. Framework-free: components are plain HTML + bundle.css classes (m1-*).
   It reproduces the source's GSAP / CSS motion (every duration, stagger, offset, step count and curve) with the Web Animations API.
   Durations and curves are read from the token custom properties (GSAP eases as exact CSS linear()), so a token edit retimes everything. */
(function () {
  var root = document.documentElement;
  root.classList.add('m1-js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tok(name, fallback) { var v = getComputedStyle(root).getPropertyValue('--' + name).trim(); return v || fallback; }
  function ms(name, fallback) { var v = parseFloat(tok(name, '')); return isNaN(v) ? fallback : v; }
  function str(name, fallback) { return tok(name, fallback).replace(/^["']|["']$/g, ''); }
  function ease(name) {
    var v = tok('ease-' + name, '');
    if (!v || (window.CSS && CSS.supports && !CSS.supports('transition-timing-function', v))) v = tok('ease-' + name + '-bezier', '');
    return v || 'ease';
  }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function list(x) { return !x ? [] : typeof x === 'string' ? $$(x) : x.length != null && !x.nodeType ? Array.prototype.slice.call(x) : [x]; }
  function anim(el, frames, opts) {
    if (!el || !el.animate) return null;
    opts = Object.assign({ fill: 'both' }, opts);
    if (reduce) { opts.duration = 1; opts.delay = 0; }
    return el.animate(frames, opts);
  }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }

  /* ---------- scroll triggers: GSAP-style "elementEdge viewportEdge" strings, e.g. "top+=45% bottom", "center bottom+=10%" ---------- */
  function edge(spec, size) {
    var m = /^(top|center|bottom)?([+-]=?)?(\d+(?:\.\d+)?)?(%|px)?$/.exec(String(spec).trim()) || [];
    var base = m[1] === 'center' ? size / 2 : m[1] === 'bottom' ? size : 0;
    if (m[3]) { var d = parseFloat(m[3]) * (m[4] === '%' ? size / 100 : 1); base += (m[2] && m[2][0] === '-') ? -d : d; }
    return base;
  }
  function parts(spec) { spec = String(spec).replace(/^clamp\((.*)\)$/, '$1'); return spec.split(/\s+(?=top|center|bottom)/); }
  var watchers = [];
  function check() {
    var vh = window.innerHeight;
    watchers = watchers.filter(function (w) {
      var r = w.el.getBoundingClientRect(), p = parts(w.start);
      if (r.top + edge(p[0] || 'top', r.height) <= edge(p[1] || 'bottom', vh)) { w.cb(); return false; }
      return true;
    });
  }
  window.addEventListener('scroll', check, { passive: true }); window.addEventListener('resize', check);
  /** Fire cb once when `start` is reached (ScrollTrigger once:true). */
  function when(el, start, cb) { if (!el) return; watchers.push({ el: el, start: start || str('trigger-text', 'top+=45% bottom'), cb: cb }); requestAnimationFrame(check); }
  /** Progress 0..1 while el travels from `start` to `end` (scrub:true). */
  function scrub(el, start, end, cb) {
    function upd() {
      var vh = window.innerHeight, r = el.getBoundingClientRect(), s = parts(start), e = parts(end);
      var p0 = r.top + edge(s[0], r.height) - edge(s[1], vh), p1 = r.top + edge(e[0], r.height) - edge(e[1], vh);
      cb(clamp01(p0 / ((p0 - p1) || 1)));
    }
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
    return { update: upd, destroy: function () { window.removeEventListener('scroll', upd); window.removeEventListener('resize', upd); } };
  }

  /* ---------- text splitting (SplitText: words in line masks, or chars) ---------- */
  function split(el, type) {
    if (el._m1split) return el._m1split;
    type = type || 'words';
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    var words = [], chars = [];
    text.split(' ').forEach(function (w, i, a) {
      var ws = document.createElement('span'); ws.className = 'm1-word'; ws.setAttribute('aria-hidden', 'true');
      if (type === 'chars') w.split('').forEach(function (c) { var cs = document.createElement('span'); cs.className = 'm1-char'; cs.textContent = c; ws.appendChild(cs); chars.push(cs); });
      else ws.textContent = w;
      el.appendChild(ws); words.push(ws);
      if (i < a.length - 1) el.appendChild(document.createTextNode(' '));
    });
    var lines = [];
    if (type !== 'chars') {
      var cur = null, top = null;
      words.forEach(function (w) { var t = w.offsetTop; if (top === null || Math.abs(t - top) > 2) { cur = []; lines.push(cur); top = t; } cur.push(w); });
      el.textContent = '';
      lines = lines.map(function (ws) {
        var m = document.createElement('span'); m.className = 'm1-line-mask';
        ws.forEach(function (w, i) { m.appendChild(w); if (i < ws.length - 1) m.appendChild(document.createTextNode(' ')); });
        el.appendChild(m); return m;
      });
    }
    el._m1split = { words: words, chars: chars, lines: lines };
    return el._m1split;
  }

  /* ---------- reveals ---------- */
  /** Words rise out of line masks: yPercent 100 + autoAlpha 0 -> 0 / 1, 0.8s power2.out, 0.02s stagger. */
  function revealWords(el, delay) {
    var s = split(el, 'words'), d = ms('duration-800', 800), st = ms('stagger-word', 20);
    return s.words.map(function (w, i) { return anim(w, [{ transform: 'translateY(' + tok('rise-word', '100%') + ')', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: d, delay: (delay || 0) + i * st, easing: ease('power2-out') }); });
  }
  /** opacity 0, y 32 -> 1 / 0 over 1s power3 (out). */
  function fadeUp(el, delay) { return anim(el, [{ opacity: 0, transform: 'translateY(' + tok('rise-fade', '32px') + ')' }, { opacity: 1, transform: 'none' }], { duration: ms('duration-1000', 1000), delay: delay || 0, easing: ease('power3-out') }); }
  /** scale 1.3 + autoAlpha 0 -> 1 / 1 over 1.6s expo.out, 0.1s delay. */
  function imageReveal(el, delay) { el.style.overflow = 'hidden'; var t = el.querySelector('img,svg,.m1-img') || el; if (t !== el) el.style.opacity = 1; return anim(t, [{ opacity: 0, transform: 'scale(' + tok('image-scale-from', '1.3') + ')' }, { opacity: 1, transform: 'none' }], { duration: ms('duration-1600', 1600), delay: (delay || 0) + ms('offset-group', 100), easing: ease('expo-out') }); }
  /** Hairline: scaleX / scaleY 0 -> 1, 1.2s ease none, origin top left. Dashed rule: width 0 -> full, 1.2s power1.out. */
  function drawLine(el, delay) {
    var v = el.classList.contains('m1-line--v'), dash = el.classList.contains('m1-line--dash');
    if (dash) return anim(el, [{ clipPath: v ? 'inset(0 0 100% 0)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: ms('duration-1200', 1200), delay: delay || 0, easing: ease('power1-out') });
    return anim(el, [{ transform: v ? 'scaleY(0)' : 'scaleX(0)' }, { transform: 'none' }], { duration: ms('duration-1200', 1200), delay: delay || 0, easing: 'linear' });
  }
  /** Rulers / frame ticks: opacity 0 -> 1, 1s power3. */
  function fadeFrame(el, delay) { return anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms('duration-1000', 1000), delay: delay || 0, easing: ease('power3-out') }); }

  /** Statement title: chars go from border grey to ink as it scrolls through (stagger 0.03, each 0.5s power1.out, scrub). */
  function scrubText(el, opts) {
    opts = opts || {};
    var chars = split(el, 'chars').chars, each = 500, st = ms('stagger-char-scrub', 30), total = each + st * (chars.length - 1);
    var from = hex(tok('border', '#b3b3af')), to = hex(tok('primary', '#282828'));
    var e = function (t) { return 1 - (1 - t) * (1 - t); }; /* power1.out */
    function paint(p) {
      var t = p * total;
      chars.forEach(function (c, i) { var k = e(clamp01((t - i * st) / each)); c.style.color = 'rgb(' + [0, 1, 2].map(function (j) { return Math.round(from[j] + (to[j] - from[j]) * k); }).join(',') + ')'; });
    }
    if (reduce) { paint(1); return null; }
    return scrub(el, opts.start || str('trigger-scrub-start', 'center bottom+=10%'), opts.end || str('trigger-scrub-end', 'center top+=40%'), paint);
  }
  function hex(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }

  /* ---------- pixel-fill button: the 20-frame pixel sprite walks in on hover (ink) and again on leave (back to the rest colour) ---------- */
  function pixelButton(btn) {
    if (btn._m1px) return; btn._m1px = true;
    var bg = btn.querySelector('.m1-btn__bg'); if (!bg) return;
    var busy = null, want = false, entered = false;
    function walk(done) {
      var steps = parseInt(tok('pixel-steps', '19'), 10) || 19;
      var a = anim(bg, [{ maskPosition: '0% 0', webkitMaskPosition: '0% 0' }, { maskPosition: '100% 0', webkitMaskPosition: '100% 0' }], { duration: ms('duration-580', 580), easing: 'steps(' + steps + ', end)', fill: 'forwards' });
      busy = a; if (!a) { done(); return; }
      a.onfinish = function () { busy = null; done(); };
    }
    function enter() {
      want = true; if (busy || entered) return;
      btn.classList.add('is-fill-active');
      walk(function () {
        bg.getAnimations && bg.getAnimations().forEach(function (x) { x.cancel(); });
        btn.classList.add('is-fill-entered'); entered = true;
        if (!want) leave();
      });
    }
    function leave() {
      want = false; if (busy || !entered) return;
      btn.classList.remove('is-fill-active'); btn.classList.add('is-fill-exiting');
      walk(function () {
        btn.classList.add('is-fill-resetting');
        btn.classList.remove('is-fill-entered', 'is-fill-exiting'); entered = false;
        bg.getAnimations && bg.getAnimations().forEach(function (x) { x.cancel(); });
        requestAnimationFrame(function () { btn.classList.remove('is-fill-resetting'); if (want) enter(); });
      });
    }
    btn.addEventListener('mouseenter', enter); btn.addEventListener('mouseleave', leave);
    btn.addEventListener('focus', enter); btn.addEventListener('blur', leave);
  }

  /* ---------- line illustrations: strokes draw on (homeProblemDraw), dashes appear then flow ---------- */
  /* [duration s, delay s] per stroke class, verbatim from the source. 'slow' timings were not published; they follow the same build order (marked inferred). */
  var DRAW = {
    'manual-database-top': [.8, 0], 'manual-database-inner': [.65, .12], 'manual-column-upper-left': [.45, .25], 'manual-column-upper-right': [.45, .25],
    'manual-package-top-left': [.75, .2], 'manual-package-top-right': [.75, .2], 'manual-package-upper-left': [.7, .4], 'manual-package-upper-right': [.7, .4],
    'manual-package-left-side': [.9, .55], 'manual-package-right-side': [.9, .55], 'manual-package-center': [.4, .9],
    'manual-column-lower-left': [.4, .95], 'manual-column-lower-right': [.4, .95], 'manual-database-bottom': [.45, 1.15],
    'automation-circle': [.8, 0], 'automation-left-top': [.35, .2], 'automation-right-top': [.35, .2], 'automation-left-side': [.4, .35], 'automation-right-side': [.4, .35],
    'automation-left-bottom': [.6, .45], 'automation-right-bottom': [.6, .45], 'automation-box-top-left': [.35, .42], 'automation-box-top-right': [.35, .42], 'automation-center-line': [.4, .48],
    'blind-circle': [1.25, 0],
    /* inferred */
    'slow-upper-left': [.5, 0], 'slow-upper-right': [.5, 0], 'slow-upper-left-side': [.45, .15], 'slow-upper-right-side': [.45, .15], 'slow-upper-left-bottom': [.45, .3], 'slow-upper-right-bottom': [.45, .3],
    'slow-upper-center-line': [.4, .35], 'slow-upper-center-left': [.4, .35], 'slow-upper-center-right': [.4, .35], 'slow-lower-left-top': [.45, .4], 'slow-lower-right-top': [.45, .4],
    'slow-lower-left-side': [.45, .55], 'slow-lower-right-side': [.45, .55], 'slow-lower-left-diagonal': [.5, .6], 'slow-lower-right-diagonal': [.5, .6], 'slow-lower-center-line': [.4, .75]
  };
  var DASH_DELAY = { manual: 1.45, automation: .65, blind: 1, slow: 1 };
  var ROTATE = { 'manual-database-top': 1, 'blind-circle': 1 };
  function draw(svg, opts) {
    opts = opts || {};
    svg = typeof svg === 'string' ? document.querySelector(svg) : svg; if (!svg) return;
    var host = svg.closest('.m1-draw') || svg; host.classList.add('m1-draw');
    var kind = (svg.getAttribute('class') || '').split(' ')[0].replace('-svg', '');
    if (DASH_DELAY[kind] != null) host.style.setProperty('--dash-delay', DASH_DELAY[kind] + 's');
    var i = 0;
    $$('path,line,ellipse,circle', svg).forEach(function (p) {
      var cls = (p.getAttribute('class') || '').split(/\s+/);
      if (cls.some(function (c) { return /-dash|mask-draw/.test(c); }) || p.closest('mask')) return;
      var len = p.getTotalLength ? Math.ceil(p.getTotalLength()) : 1000;
      p.style.setProperty('--path-length', len);
      var t = null; cls.forEach(function (c) { if (DRAW[c]) t = DRAW[c]; if (ROTATE[c]) { p.style.transformBox = 'fill-box'; p.style.transformOrigin = 'center'; p.style.transform = 'rotate(180deg)'; } });
      var dur = p.getAttribute('data-dur'), del = p.getAttribute('data-delay');
      if (!t) t = [dur ? parseFloat(dur) : .6, del ? parseFloat(del) : i * .08];
      p.setAttribute('data-draw', ''); p.style.setProperty('--d-dur', t[0] + 's'); p.style.setProperty('--d-delay', t[1] + 's'); i++;
    });
    function play() { host.classList.remove('is-drawing'); void host.getBoundingClientRect(); host.classList.add('is-drawing'); }
    function stop() { host.classList.remove('is-drawing'); }
    var trig = opts.trigger || 'hover';
    if (trig === 'hover') { var card = opts.hoverTarget || svg.closest('.m1-problem') || host; card.addEventListener('mouseenter', play); card.addEventListener('mouseleave', stop); }
    else if (trig === 'view') when(host, opts.start || 'top+=40% bottom', play);
    else if (trig === 'loop') { play(); setInterval(play, (opts.every || 4000)); }
    return { play: play, stop: stop };
  }

  /* ---------- marquee (30s linear, infinite): duplicates the track so the loop is seamless ---------- */
  function marquee(el) {
    if (el._m1mq) return; el._m1mq = true;
    var track = el.querySelector('.m1-marquee__track'); if (!track) return;
    var w = track.scrollWidth, need = Math.ceil((el.clientWidth * 2) / (w || 1));
    var html = track.innerHTML; for (var i = 1; i < need; i++) track.insertAdjacentHTML('beforeend', html);
    var clone = track.cloneNode(true); clone.setAttribute('aria-hidden', 'true'); el.appendChild(clone);
  }

  /* ---------- accordion: one open item; plus becomes minus (path-vertical scales to 0 over 0.4s) ---------- */
  function accordion(el) {
    $$('.m1-acc__btn', el).forEach(function (b) {
      b.addEventListener('click', function () {
        var item = b.closest('.m1-acc__item'), open = item.classList.contains('is-active');
        $$('.m1-acc__item', el).forEach(function (x) { x.classList.remove('is-active'); x.querySelector('.m1-acc__btn').setAttribute('aria-expanded', 'false'); });
        if (!open) { item.classList.add('is-active'); b.setAttribute('aria-expanded', 'true'); }
      });
    });
  }

  /* ---------- header: slides up (-101%, 0.4s) when scrolling down, back on scroll up ---------- */
  function header(el) {
    var last = window.scrollY;
    window.addEventListener('scroll', function () { var y = window.scrollY; el.classList.toggle('is-hidden', y > last && y > 80); el.classList.toggle('is-scrolled', y > 10); last = y; }, { passive: true });
  }

  /* ---------- crosshair cursor ---------- */
  function cursor(opts) {
    opts = opts || {};
    if (window.matchMedia && !matchMedia('(hover: hover)').matches) return null;
    var c = document.createElement('div'); c.className = 'm1-cursor'; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<i class="m1-cursor__x"></i><i class="m1-cursor__y"></i><i class="m1-cursor__dot"></i><span class="m1-cursor__label"></span>';
    var scope = opts.scope || document.body; if (opts.scope) { c.style.position = 'absolute'; scope.style.position = scope.style.position || 'relative'; scope.style.cursor = 'none'; }
    scope.appendChild(c);
    var x = c.children[0], y = c.children[1], d = c.children[2], l = c.children[3];
    scope.addEventListener('pointermove', function (e) {
      var r = opts.scope ? scope.getBoundingClientRect() : { left: 0, top: 0 }, px = e.clientX - r.left, py = e.clientY - r.top;
      x.style.transform = 'translateY(' + py + 'px)'; y.style.transform = 'translateX(' + px + 'px)';
      d.style.transform = l.style.transform = 'translate(' + px + 'px,' + py + 'px)';
      var t = e.target.closest && e.target.closest('[data-cursor]');
      c.classList.toggle('has-label', !!t); if (t) l.textContent = t.getAttribute('data-cursor');
    });
    return c;
  }

  /* ---------- page transition: crosshair lines close in and the page clips to nothing, swap, then open again ---------- */
  function pageTransition(el, swap) {
    el = typeof el === 'string' ? document.querySelector(el) : el;
    var d = ms('duration-800', 800);
    function tween(a, b, mask0, mask1, e, done) {
      if (reduce) { set(b, mask1); done(); return; }
      var t0 = performance.now(), f = e === 'in' ? function (t) { return t * t; } : function (t) { return 1 - (1 - t) * (1 - t); };
      (function step(now) { var p = clamp01((now - t0) / d), k = f(p); set(a + (b - a) * k, mask0 + (mask1 - mask0) * k); if (p < 1) requestAnimationFrame(step); else done(); })(t0);
    }
    function set(tp, mp) { el.style.setProperty('--trans-percent', tp + '%'); el.style.setProperty('--mask-percent', mp + '%'); }
    return new Promise(function (res) {
      tween(0, 50, 0, 50, 'in', function () { Promise.resolve(swap && swap()).then(function () { tween(50, 100, 50, 0, 'out', function () { set(0, 0); res(); }); }); });
    });
  }

  /* ---------- looping network (home-why): index lines and points for their staggers ---------- */
  function network(el) {
    $$('.line', el).forEach(function (l, i) { l.style.setProperty('--i', i); });
    $$('.m1-network__pt', el).forEach(function (p, i) { p.style.setProperty('--i', i); });
  }

  /* ---------- Lenis-like smooth wheel scroll (lerp 0.1, wheelMultiplier 1) ---------- */
  function smoothScroll(opts) {
    opts = opts || {};
    if (reduce || (window.matchMedia && matchMedia('(pointer: coarse)').matches)) return null;
    var lerp = opts.lerp || parseFloat(tok('scroll-lerp', '0.1')), mult = opts.wheelMultiplier || parseFloat(tok('scroll-wheel', '1'));
    var target = window.scrollY, cur = target, running = false;
    function max() { return document.documentElement.scrollHeight - window.innerHeight; }
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.target.closest('[data-lenis-prevent]')) return;
      e.preventDefault(); target = Math.max(0, Math.min(max(), target + e.deltaY * mult));
      if (!running) { running = true; cur = window.scrollY; requestAnimationFrame(tick); }
    }, { passive: false });
    function tick() { cur += (target - cur) * lerp; if (Math.abs(target - cur) < .5) { cur = target; running = false; } window.scrollTo(0, cur); if (running) requestAnimationFrame(tick); }
    window.addEventListener('scroll', function () { if (!running) target = cur = window.scrollY; }, { passive: true });
    return { scrollTo: function (y) { target = Math.max(0, Math.min(max(), y)); if (!running) { running = true; requestAnimationFrame(tick); } } };
  }

  /* ---------- auto: wire everything from data attributes ---------- */
  /* data-reveal="words|fade-up|image|line|frame|scrub|draw" ; data-start="top+=45% bottom" ; data-delay (ms)
     [data-reveal-group]: children reveal in one timeline, each 0.1s after the previous. */
  function run(el, delay) {
    var k = el.getAttribute('data-reveal');
    if (k === 'words') revealWords(el, delay); else if (k === 'fade-up') fadeUp(el, delay); else if (k === 'image') imageReveal(el, delay);
    else if (k === 'line') drawLine(el, delay); else if (k === 'frame') fadeFrame(el, delay);
  }
  function prehide(el) {
    if (reduce) return;
    var k = el.getAttribute('data-reveal');
    if (k === 'words') split(el, 'words').words.forEach(function (w) { w.style.opacity = 0; });
    if (k === 'line') el.style.transform = el.classList.contains('m1-line--v') ? 'scaleY(0)' : 'scaleX(0)';
    if (k === 'frame') el.style.opacity = 0;
  }
  function auto(ctx) {
    ctx = ctx || document;
    $$('[data-reveal-group]', ctx).forEach(function (g) {
      var kids = $$('[data-reveal]', g).filter(function (k) { return !/scrub|draw/.test(k.getAttribute('data-reveal')); });
      kids.forEach(function (k) { k._m1g = true; prehide(k); });
      when(g, g.getAttribute('data-start') || str('trigger-text', 'top+=45% bottom'), function () { kids.forEach(function (k, i) { k.style.transform = ''; run(k, i * ms('offset-group', 100) + (parseFloat(k.getAttribute('data-delay')) || 0)); }); });
    });
    $$('[data-reveal]', ctx).forEach(function (el) {
      if (el._m1g) return;
      var k = el.getAttribute('data-reveal');
      if (k === 'scrub') { scrubText(el); return; }
      if (k === 'draw') { draw(el.tagName.toLowerCase() === 'svg' ? el : el.querySelector('svg'), { trigger: el.getAttribute('data-trigger') || 'view' }); return; }
      prehide(el);
      when(el, el.getAttribute('data-start') || str('trigger-text', 'top+=45% bottom'), function () { el.style.transform = ''; run(el, parseFloat(el.getAttribute('data-delay')) || 0); });
    });
    $$('.m1-btn', ctx).forEach(pixelButton);
    $$('.m1-problem__art > svg', ctx).forEach(function (s) { draw(s); });
    $$('.m1-marquee', ctx).forEach(marquee);
    $$('.m1-acc', ctx).forEach(accordion);
    $$('.m1-network', ctx).forEach(network);
    $$('.m1-header[data-autohide]', ctx).forEach(header);
  }

  window.Modern1 = {
    auto: auto, tok: tok, ease: ease, when: when, scrub: scrub, split: split,
    revealWords: revealWords, fadeUp: fadeUp, imageReveal: imageReveal, drawLine: drawLine, fadeFrame: fadeFrame, scrubText: scrubText,
    pixelButton: pixelButton, draw: draw, marquee: marquee, accordion: accordion, header: header, cursor: cursor,
    pageTransition: pageTransition, network: network, smoothScroll: smoothScroll, reducedMotion: reduce
  };
})();
