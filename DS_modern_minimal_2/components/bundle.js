/* @ds-bundle: {"format":4,"namespace":"ModernMinimal2","components":[]} */
/* DS_modern_minimal_2 motion runtime. Framework-free: components are plain HTML + bundle.css classes (mm2-*);
   this script reproduces the source's GSAP motion (every duration, stagger, offset and curve) with the Web Animations API.
   Curves are read from the token custom properties (exact GSAP eases as CSS linear()), so a token edit retimes everything. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tok(name, fallback) { var v = getComputedStyle(root).getPropertyValue('--' + name).trim(); return v || fallback; }
  function ms(name, fallback) { return parseFloat(tok(name, fallback)) || 0; }
  function num(name, fallback) { var v = parseFloat(tok(name, '')); return isNaN(v) ? fallback : v; }
  function ease(name) {
    var v = tok('ease-' + name, '');
    if (v && window.CSS && CSS.supports && !CSS.supports('transition-timing-function', v)) v = tok('ease-' + name + '-bezier', 'ease');
    return v || 'ease';
  }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function list(x) { return !x ? [] : x.length != null && !x.nodeType ? Array.prototype.slice.call(x) : [x]; }
  function anim(el, frames, opts) {
    if (!el || !el.animate) return null;
    opts = Object.assign({ fill: 'both' }, opts);
    if (reduce) { opts.duration = 1; opts.delay = 0; }
    return el.animate(frames, opts);
  }

  /* ---------- scroll triggers: GSAP-style "elementEdge viewportEdge" strings, e.g. "center bottom", "top+=20% bottom", "bottom bottom+=30%" ---------- */
  function edge(spec, size) {
    var m = /^(top|center|bottom)?([+-]=?)?(\d+(?:\.\d+)?)?(%|px)?$/.exec(spec.trim()) || [];
    var base = m[1] === 'center' ? size / 2 : m[1] === 'bottom' ? size : 0;
    if (m[3]) { var d = parseFloat(m[3]) * (m[4] === '%' ? size / 100 : 1); base += (m[2] && m[2][0] === '-') ? -d : d; }
    return base;
  }
  var watchers = [];
  function check() {
    var vh = window.innerHeight;
    watchers = watchers.filter(function (w) {
      var r = w.el.getBoundingClientRect();
      var parts = w.start.split(/\s+(?=top|center|bottom)/);
      var a = r.top + edge(parts[0] || 'top', r.height), b = edge(parts[1] || 'bottom', vh);
      if (a <= b) { w.cb(); return false; }
      return true;
    });
  }
  window.addEventListener('scroll', check, { passive: true }); window.addEventListener('resize', check);
  /** Fire cb once when `start` is reached ("<element edge> <viewport edge>"). */
  function when(el, start, cb) { if (!el) return; watchers.push({ el: el, start: start || 'top bottom', cb: cb }); requestAnimationFrame(check); }
  /** Progress 0..1 while el travels from `start` to `end` (scrub). */
  function scrub(el, start, end, cb) {
    function upd() {
      var vh = window.innerHeight, r = el.getBoundingClientRect();
      var s = start.split(' '), e = end.split(' ');
      var p0 = r.top + edge(s[0], r.height) - edge(s[1], vh), p1 = r.top + edge(e[0], r.height) - edge(e[1], vh);
      var range = p0 - p1 || 1; cb(Math.min(1, Math.max(0, p0 / range)));
    }
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
    return { update: upd, destroy: function () { window.removeEventListener('scroll', upd); window.removeEventListener('resize', upd); } };
  }

  /* ---------- text splitting (SplitText equivalent: lines, words, chars) ---------- */
  function split(el, type) {
    type = type || el.getAttribute('data-split') || 'chars';
    if (el.__mm2split) return el.__mm2split;
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    var wordEls = [], charEls = [], tokens = [];
    /* walk child nodes: text becomes word/char spans, <br> and other elements are kept in place */
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { tokens.push(document.createTextNode(' ')); return; }
          var we = document.createElement('span'); we.className = 'mm2-split-word';
          if (/chars/.test(type)) Array.from(part).forEach(function (ch) { var c = document.createElement('span'); c.className = 'mm2-split-char'; c.textContent = ch; we.appendChild(c); charEls.push(c); });
          else we.textContent = part;
          wordEls.push(we); tokens.push(we);
        });
      } else tokens.push(node);
    });
    el.textContent = '';
    tokens.forEach(function (t) { el.appendChild(t); });
    var lines = [];
    if (/lines/.test(type)) {
      var rows = [], lastTop = null;
      tokens.forEach(function (t) {
        if (t.nodeType === 1 && t.tagName === 'BR') { lastTop = null; return; }
        if (t.nodeType !== 1) { if (rows.length) rows[rows.length - 1].push(t); return; }
        var top = t.offsetTop; if (top !== lastTop) { rows.push([]); lastTop = top; } rows[rows.length - 1].push(t);
      });
      el.textContent = '';
      rows.forEach(function (row) {
        while (row.length && row[row.length - 1].nodeType === 3) row.pop();
        var le = document.createElement('span'); le.className = 'mm2-split-line';
        row.forEach(function (w) { le.appendChild(w); });
        el.appendChild(le); lines.push(le);
      });
    }
    el.setAttribute('aria-label', text);
    return (el.__mm2split = { lines: lines, words: wordEls, chars: charEls });
  }

  /** The source's text reveal (helper "Xt"): chars rise 45% with opacity, lines rise 100% (80% in groups), 1.6s expo.out.
      Lines+chars: each line rises 80% while its chars fade in over 0.56s, 20ms apart; lines step 100ms. */
  function revealText(els, o) {
    o = o || {};
    var dur = o.duration != null ? o.duration : ms('duration-1600', 1600), delay = o.delay || 0, ez = ease('expo-out');
    var targets = list(els);
    var splits = targets.map(function (t) { return split(t, o.type); });
    var anims = [];
    var hasChars = splits.some(function (s) { return s.chars.length; });
    var hasLines = splits.some(function (s) { return s.lines.length; });
    if (hasChars && hasLines) {
      var cs = o.stagger != null ? o.stagger : ms('stagger-char-in-line', 20), lineOff = o.lineOffset != null ? o.lineOffset : cs * 5, y = o.yPercent != null ? o.yPercent : 80, idx = 0;
      splits.forEach(function (s) {
        s.lines.forEach(function (line) {
          var at = delay + idx++ * lineOff;
          anims.push(anim(line, [{ transform: 'translateY(' + y + '%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: dur, delay: at, easing: ez }));
          $$('.mm2-split-char', line).forEach(function (c, i) { anims.push(anim(c, [{ opacity: 0 }, { opacity: 1 }], { duration: dur * .35, delay: at + i * cs, easing: ease('default') })); });
        });
      });
      return anims;
    }
    var kind = hasChars ? 'chars' : hasLines ? 'lines' : 'words';
    var items = splits.reduce(function (a, s) { return a.concat(s[kind]); }, []);
    var single = targets.length === 1;
    var st = o.stagger != null ? o.stagger : kind === 'chars' ? ms('stagger-char', 25) : single ? ms('stagger-line', 60) : ms('stagger-word', 40);
    var yp = o.yPercent != null ? o.yPercent : kind === 'chars' ? parseFloat(tok('rise-chars', '45')) : single ? 100 : 80;
    items.forEach(function (it, i) {
      anims.push(anim(it, [{ transform: 'translateY(' + yp + '%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: dur, delay: delay + i * st, easing: ez }));
    });
    return anims;
  }

  /** Clip-path mask reveal (helper "Cr"): data-mask="y" opens downward, "x" rightward; data-mask-delay in s. Default 1.6s expo.inOut. */
  function revealMask(els, o) {
    o = o || {};
    return list(els).map(function (el, i) {
      var axis = el.getAttribute('data-mask') || o.axis || 'y';
      var d = (parseFloat(el.getAttribute('data-mask-delay')) || 0) * 1000;
      var from = axis === 'y' ? 'inset(0 0 100% 0)' : 'inset(0 100% 0 0)';
      return anim(el, [{ clipPath: from }, { clipPath: 'inset(0 0 0 0)' }], { duration: o.duration || ms('duration-1600', 1600), delay: (o.delay || 0) + d + i * (o.stagger || 0), easing: o.easing || ease('expo-in-out') });
    });
  }

  /** Hairline draw (helper "Ui"): every [data-line] scales from 0 on its axis, 1.15s power3.out, 60ms apart. */
  function drawLines(els, o) {
    o = o || {};
    return list(els).map(function (el, i) {
      var p = el.getAttribute('data-line') === 'y' ? 'scaleY' : 'scaleX';
      return anim(el, [{ transform: p + '(0)' }, { transform: p + '(1)' }], { duration: o.duration || ms('duration-1150', 1150), delay: (o.delay || 0) + i * (o.stagger != null ? o.stagger : ms('stagger-line', 60)), easing: o.easing || ease('power3-out') });
    });
  }

  /** SVG stroke draw (Explore arrow): dashoffset length -> 0, 1.4s expo.out after 100ms. */
  function drawStroke(svg, o) {
    o = o || {};
    return $$('path', svg).map(function (p) {
      var len = Math.round(p.getTotalLength()); p.style.strokeDasharray = len;
      return anim(p, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: o.duration || ms('duration-1400', 1400), delay: o.delay != null ? o.delay : 100, easing: ease('expo-out') });
    });
  }

  /** Rise + fade any element(s): yPercent (default 45) and opacity, 1.6s expo.out. Used for form fields (200ms apart), dates (20%, power4.out). */
  function rise(els, o) {
    o = o || {};
    return list(els).map(function (el, i) {
      return anim(el, [{ transform: 'translateY(' + (o.yPercent != null ? o.yPercent : 45) + '%)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: o.duration || ms('duration-1600', 1600), delay: (o.delay || 0) + i * (o.stagger || 0), easing: o.easing || ease('expo-out') });
    });
  }

  /** Featured image entrance: wrapper opacity 0, scale 1.2, rotate 1deg -> rest in 2s power4.out; inner image scale 1.15 -> 1 in 1.6s power3.out. */
  function imageIn(wrapper) {
    var img = wrapper.firstElementChild;
    anim(wrapper, [{ opacity: 0, transform: 'scale(' + num('image-in-scale', 1.2) + ') rotate(1deg)' }, { opacity: 1, transform: 'none' }], { duration: ms('duration-2000', 2000), easing: ease('power4-out') });
    if (img) anim(img, [{ transform: 'scale(' + num('image-zoom', 1.15) + ')' }, { transform: 'scale(1)' }], { duration: ms('duration-1600', 1600), delay: 2000, easing: ease('power3-out') });
  }

  /** Status readout: every [data-binary] re-randomises 0/1 every 200ms while on screen. */
  function binary(els, o) {
    o = o || {};
    els = list(els);
    var orig = els.map(function (e) { return e.textContent.trim(); });
    function rnd(n) { var s = ''; for (var i = 0; i < n; i++) s += Math.random() > .5 ? '1' : '0'; return s; }
    function tick() { els.forEach(function (e, i) { e.textContent = orig[i].split(/\s+/).map(function (w) { return rnd(w.length || o.length || 8); }).join('  '); }); }
    tick();
    var id = null, io = new IntersectionObserver(function (en) {
      var vis = en.some(function (x) { return x.isIntersecting; });
      if (vis && !id && !reduce) id = setInterval(tick, o.interval || ms('binary-interval', 200));
      if (!vis && id) { clearInterval(id); id = null; }
    });
    if (els[0]) io.observe(els[0].parentElement || els[0]);
    return { stop: function () { clearInterval(id); io.disconnect(); } };
  }

  /** Graph bars breathe: scaleY to a random 0.1-1, 600ms sine.inOut, yoyo, infinite. */
  function graphBars(els) {
    var s = Math.round((0.1 + Math.random() * 0.9) * 100) / 100;
    return list(els).map(function (b) { b.style.transformBox = 'fill-box'; b.style.transformOrigin = 'bottom'; return anim(b, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(' + s + ')' }], { duration: ms('duration-600', 600), iterations: Infinity, direction: 'alternate', easing: ease('sine-in-out') }); });
  }

  /** Header: drops in (top -100px, opacity 0 -> rest, 1.6s expo.out, 1s delay); hides (translateY -100%) once scroll passes footer top minus half a viewport. */
  function header(el, o) {
    o = o || {};
    if (o.intro !== false) anim(el, [{ top: '-100px', opacity: 0 }, { top: '0px', opacity: 1 }], { duration: ms('duration-1600', 1600), delay: o.delay != null ? o.delay : ms('delay-header', 1000), easing: ease('expo-out') });
    var footer = o.footer;
    function upd() { if (!footer) return; var top = footer.getBoundingClientRect().top; el.classList.toggle('is-hidden', top < window.innerHeight / 2); }
    window.addEventListener('scroll', upd, { passive: true }); upd();
    return { update: upd };
  }

  /** Menu: scrim to .6 in 250ms; panel scales from top right in 800ms power4.out; links rise 30px + fade in 1s power4.out from 400ms, 50ms apart.
      Close: links fade 400ms, panel scales to 0 drifting (+10%, -10%) on power4.inOut, scrim out from 250ms. Esc and scrim click close. */
  function menu(panel, o) {
    o = o || {};
    var bg = panel.querySelector('.mm2-menu__bg'), items = $$('.mm2-menu__item', panel), scrim = o.scrim, toggles = list(o.toggles), open = false, busy = false;
    function setT(a) { toggles.forEach(function (t) { t.classList.toggle('is-active', a); t.setAttribute('aria-expanded', a); }); }
    function doOpen() {
      if (busy || open) return; busy = true; open = true; setT(true); panel.classList.add('is-open');
      if (scrim) { scrim.style.visibility = 'visible'; anim(scrim, [{ opacity: 0 }, { opacity: .6 }], { duration: ms('duration-250', 250), easing: ease('default') }); }
      anim(bg, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: ms('duration-800', 800), easing: ease('power4-out') });
      var last;
      items.forEach(function (it, i) { last = anim(it, [{ transform: 'translateY(30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: ms('duration-1000', 1000), delay: ms('delay-menu-links', 400) + i * ms('stagger-menu', 50), easing: ease('power4-out') }); });
      (last ? last.finished : Promise.resolve()).then(function () { busy = false; });
    }
    function doClose() {
      if (busy || !open) return; busy = true; open = false; setT(false);
      items.forEach(function (it) { anim(it, [{ opacity: 1 }, { opacity: 0 }], { duration: ms('duration-400', 400), easing: ease('default') }); });
      var a = anim(bg, [{ transform: 'scale(1)' }, { transform: 'translate(10%, -10%) scale(0)' }], { duration: 500, easing: ease('power4-in-out') });
      if (scrim) anim(scrim, [{ opacity: .6 }, { opacity: 0 }], { duration: ms('duration-250', 250), delay: 250, easing: ease('default') });
      (a ? a.finished : Promise.resolve()).then(function () { panel.classList.remove('is-open'); if (scrim) scrim.style.visibility = 'hidden'; busy = false; });
    }
    function toggle() { open ? doClose() : doOpen(); }
    toggles.forEach(function (t) { t.addEventListener('click', toggle); });
    if (scrim) scrim.addEventListener('click', doClose);
    window.addEventListener('keyup', function (e) { if (open && e.key === 'Escape') doClose(); });
    $$('[data-submenu]', panel).forEach(function (btn) {
      var sub = btn.nextElementSibling;
      btn.addEventListener('click', function () {
        var h = sub.scrollHeight, isOpen = sub.clientHeight > 0;
        anim(sub, [{ height: (isOpen ? h : 0) + 'px' }, { height: (isOpen ? 0 : h) + 'px' }], { duration: ms('duration-800', 800), easing: ease('power4-in-out') });
        btn.setAttribute('aria-expanded', !isOpen);
      });
    });
    return { open: doOpen, close: doClose, toggle: toggle };
  }

  /** Infinite slider: clones both ends, moves one card per click in 450ms power2.out. */
  function slider(el) {
    var track = el.querySelector('.mm2-slider__track'), cards = $$('.mm2-card', track), n = cards.length, cur = 0, busy = false;
    if (n < 2) return {};
    cards.forEach(function (c) { var a = c.cloneNode(true); a.setAttribute('aria-hidden', 'true'); a.classList.add('is-clone'); track.appendChild(a); });
    cards.slice().reverse().forEach(function (c) { var a = c.cloneNode(true); a.setAttribute('aria-hidden', 'true'); a.classList.add('is-clone'); track.insertBefore(a, track.firstChild); });
    function w() { return cards[0].getBoundingClientRect().width; }
    function set(i) { track.style.transform = 'translateX(' + (-i * w()) + 'px)'; }
    set(n);
    function go(next, jumpFrom) {
      if (busy) return; busy = true;
      if (jumpFrom != null) set(jumpFrom);
      var from = getComputedStyle(track).transform, to = 'translateX(' + (-(next + n) * w()) + 'px)';
      var a = anim(track, [{ transform: from }, { transform: to }], { duration: ms('duration-450', 450), easing: ease('power2-out'), fill: 'none' });
      track.style.transform = to; cur = next;
      (a ? a.finished : Promise.resolve()).then(function () { busy = false; });
    }
    function next() { cur >= n - 1 ? go(0, n - 1) : go(cur + 1); }
    function prev() { cur <= 0 ? go(n - 1, 2 * n) : go(cur - 1); }
    var l = el.querySelector('[data-prev]'), r = el.querySelector('[data-next]');
    if (l) l.addEventListener('click', prev); if (r) r.addEventListener('click', next);
    window.addEventListener('resize', function () { set(cur + n); });
    return { next: next, prev: prev };
  }

  /** Slider entrance: controls slide in from +100px (1s power2.out, 100ms apart); illustrations pop from scale .5 (1.4s expo.out, 100ms apart). */
  function sliderIn(el) {
    $$('[data-prev],[data-next]', el).forEach(function (c, i) { anim(c, [{ transform: 'translateX(100px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: ms('duration-1000', 1000), delay: i * 100, easing: ease('power2-out') }); });
    $$('.mm2-card:not(.is-clone) .mm2-card__icon', el).slice(0, 3).forEach(function (c, i) { anim(c, [{ transform: 'scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: ms('duration-1400', 1400), delay: i * ms('stagger-item', 100), easing: ease('expo-out') }); });
    drawLines($$('.mm2-card:not(.is-clone) [data-line]', el));
  }

  /** Film grain: 2D canvas, an 800px tile of random white pixels (65% density, alpha .5) redrawn at 24fps, blitted at .08 and the canvas at .5 opacity. */
  function grain(canvas, o) {
    o = o || {};
    if (!canvas) { canvas = document.createElement('canvas'); canvas.className = 'mm2-grain'; document.body.appendChild(canvas); }
    var ctx = canvas.getContext('2d'), tile = document.createElement('canvas'), tctx = tile.getContext('2d');
    var size = o.tile || num('grain-tile', 800), density = o.density != null ? o.density : num('grain-density', .65), alpha = o.opacity != null ? o.opacity : num('grain-opacity', .08), fps = o.fps || num('grain-fps', 24);
    var color = 0x80ffffff >>> 0; /* little-endian RGBA: white at 128/255 */
    tile.width = tile.height = size;
    function resize() { var dpr = window.devicePixelRatio || 1, r = canvas.getBoundingClientRect(); canvas.width = Math.max(1, r.width * dpr | 0); canvas.height = Math.max(1, r.height * dpr | 0); }
    resize(); window.addEventListener('resize', resize);
    var last = 0, raf;
    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (t - last < 1000 / fps) return; last = t;
      var img = tctx.createImageData(size, size), buf = new Uint32Array(img.data.buffer);
      for (var i = 0; i < buf.length; i++) if (Math.random() < density) buf[i] = color;
      tctx.putImageData(img, 0, 0);
      ctx.save(); ctx.globalAlpha = alpha; ctx.imageSmoothingEnabled = false; ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(tile, 0, 0, size, size, 0, 0, canvas.width, canvas.height); ctx.restore();
    }
    if (!reduce) raf = requestAnimationFrame(frame); else frame(1000);
    return { canvas: canvas, stop: function () { cancelAnimationFrame(raf); } };
  }

  /* Perlin field (contact background), the source's fragment shader verbatim (Gustavson classic noise). */
  var FIELD_FS = 'precision highp float;vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}vec3 fade(vec3 t){return t*t*t*(t*(t*6.0-15.0)+10.0);}' +
    'float cnoise(vec3 P){vec3 Pi0=floor(P);vec3 Pi1=Pi0+vec3(1.0);Pi0=mod(Pi0,289.0);Pi1=mod(Pi1,289.0);vec3 Pf0=fract(P);vec3 Pf1=Pf0-vec3(1.0);vec4 ix=vec4(Pi0.x,Pi1.x,Pi0.x,Pi1.x);vec4 iy=vec4(Pi0.yy,Pi1.yy);vec4 iz0=Pi0.zzzz;vec4 iz1=Pi1.zzzz;' +
    'vec4 ixy=permute(permute(ix)+iy);vec4 ixy0=permute(ixy+iz0);vec4 ixy1=permute(ixy+iz1);vec4 gx0=ixy0/7.0;vec4 gy0=fract(floor(gx0)/7.0)-0.5;gx0=fract(gx0);vec4 gz0=vec4(0.5)-abs(gx0)-abs(gy0);vec4 sz0=step(gz0,vec4(0.0));gx0-=sz0*(step(0.0,gx0)-0.5);gy0-=sz0*(step(0.0,gy0)-0.5);' +
    'vec4 gx1=ixy1/7.0;vec4 gy1=fract(floor(gx1)/7.0)-0.5;gx1=fract(gx1);vec4 gz1=vec4(0.5)-abs(gx1)-abs(gy1);vec4 sz1=step(gz1,vec4(0.0));gx1-=sz1*(step(0.0,gx1)-0.5);gy1-=sz1*(step(0.0,gy1)-0.5);' +
    'vec3 g000=vec3(gx0.x,gy0.x,gz0.x);vec3 g100=vec3(gx0.y,gy0.y,gz0.y);vec3 g010=vec3(gx0.z,gy0.z,gz0.z);vec3 g110=vec3(gx0.w,gy0.w,gz0.w);vec3 g001=vec3(gx1.x,gy1.x,gz1.x);vec3 g101=vec3(gx1.y,gy1.y,gz1.y);vec3 g011=vec3(gx1.z,gy1.z,gz1.z);vec3 g111=vec3(gx1.w,gy1.w,gz1.w);' +
    'vec4 norm0=taylorInvSqrt(vec4(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));g000*=norm0.x;g010*=norm0.y;g100*=norm0.z;g110*=norm0.w;vec4 norm1=taylorInvSqrt(vec4(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));g001*=norm1.x;g011*=norm1.y;g101*=norm1.z;g111*=norm1.w;' +
    'float n000=dot(g000,Pf0);float n100=dot(g100,vec3(Pf1.x,Pf0.yz));float n010=dot(g010,vec3(Pf0.x,Pf1.y,Pf0.z));float n110=dot(g110,vec3(Pf1.xy,Pf0.z));float n001=dot(g001,vec3(Pf0.xy,Pf1.z));float n101=dot(g101,vec3(Pf1.x,Pf0.y,Pf1.z));float n011=dot(g011,vec3(Pf0.x,Pf1.yz));float n111=dot(g111,Pf1);' +
    'vec3 fade_xyz=fade(Pf0);vec4 n_z=mix(vec4(n000,n100,n010,n110),vec4(n001,n101,n011,n111),fade_xyz.z);vec2 n_yz=mix(n_z.xy,n_z.zw,fade_xyz.y);float n_xyz=mix(n_yz.x,n_yz.y,fade_xyz.x);return 2.2*n_xyz;}' +
    'uniform float uTime;uniform float uNoiseStrength;uniform float uNoiseScale;uniform float uNoisePower;uniform vec3 uA;uniform vec3 uB;varying vec2 vUv;' +
    'void main(){float n=cnoise(vec3(vUv*uNoiseScale,uTime*0.3));n=clamp(n,0.0,1.0);n=pow(n,uNoisePower);n*=uNoiseStrength;float fineNoise=cnoise(vec3(vUv*uNoiseScale*2.0,uTime*0.7))*0.3;n+=fineNoise;vec3 baseColor=mix(uA,uB,n);vec3 noisyColor=mix(uA,baseColor,n);gl_FragColor=vec4(noisyColor,1.0);}';
  var FIELD_VS = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}';
  function hex3(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }
  /** Perlin field on a canvas. strength 3.2 at the section top, scrubbed to 0 as the section's bottom reaches the viewport bottom (o.scrubEl). uTime is fixed at 14.4 like the source unless o.animate. */
  function perlinField(canvas, o) {
    o = o || {};
    var gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) { canvas.style.background = tok('orange', '#ff5841'); return null; }
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, FIELD_VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FIELD_FS)); gl.linkProgram(pr); gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(pr, n); };
    var state = { strength: o.strength != null ? o.strength : num('field-noise-strength', 3.2), time: o.time != null ? o.time : num('field-time', 14.4) };
    var max = state.strength;
    gl.uniform1f(U('uNoiseScale'), o.scale || num('field-noise-scale', 5.2)); gl.uniform1f(U('uNoisePower'), 1);
    gl.uniform3fv(U('uA'), hex3(o.colorA || tok('orange', '#ff5841'))); gl.uniform3fv(U('uB'), hex3(o.colorB || tok('ink', '#202020')));
    function size() { var dpr = Math.min(window.devicePixelRatio || 1, 2), r = canvas.getBoundingClientRect(); canvas.width = Math.max(1, r.width * dpr | 0); canvas.height = Math.max(1, r.height * dpr | 0); gl.viewport(0, 0, canvas.width, canvas.height); }
    function draw() { gl.uniform1f(U('uTime'), state.time); gl.uniform1f(U('uNoiseStrength'), state.strength); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    size(); draw(); window.addEventListener('resize', function () { size(); draw(); });
    var sc = null;
    if (o.scrubEl) sc = scrub(o.scrubEl, 'top bottom', 'bottom bottom', function (p) { state.strength = max * (1 - p); draw(); });
    if (o.animate && !reduce) { (function loop(t) { state.time = num('field-time', 14.4) + t / 1000; draw(); requestAnimationFrame(loop); })(0); }
    return { set: function (k, v) { state[k] = v; draw(); }, draw: draw, scrub: sc };
  }

  /** Close button that follows the pointer inside a container (64px circle centred on the cursor, transform 600ms circ-out). */
  function cursorFollow(btn, container) {
    container.addEventListener('mousemove', function (e) { var r = container.getBoundingClientRect(); btn.style.transform = 'translate(' + (e.clientX - r.left - 32) + 'px,' + (e.clientY - r.top - 32) + 'px)'; });
  }

  /** Contact modal in/out: y -40% -> -50% with autoAlpha, 500ms power2.out. */
  function modal(el, show) {
    el.style.visibility = 'visible';
    var a = anim(el, show ? [{ opacity: 0, transform: 'translate(-50%,-40%)' }, { opacity: 1, transform: 'translate(-50%,-50%)' }] : [{ opacity: 1, transform: 'translate(-50%,-50%)' }, { opacity: 0, transform: 'translate(-50%,-40%)' }], { duration: ms('duration-500', 500), easing: ease('power2-out') });
    if (!show && a) a.finished.then(function () { el.style.visibility = 'hidden'; });
    return a;
  }

  /** Footer block wipe: clip-path inset(100% 0 0 0) -> 0, 1.6s expo.out when its centre reaches the viewport bottom. */
  function footerReveal(block) {
    when(block, 'center bottom', function () {
      var a = anim(block, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: ms('duration-1600', 1600), easing: ease('expo-out') });
      if (a) a.finished.then(function () { block.classList.add('is-revealed'); });
    });
  }

  /** Loader: stepped icon cycle (CSS), then the curtain lifts: clip-path inset(100% 0 0 0) in 1.6s expo.inOut. Resolves when gone. */
  function loaderOut(el, o) {
    o = o || {};
    var a = anim(el, [{ clipPath: 'inset(0% 0% 0 0%)' }, { clipPath: 'inset(100% 0% 0 0%)' }], { duration: ms('duration-1600', 1600), delay: o.delay || 0, easing: ease('expo-in-out') });
    return (a ? a.finished : Promise.resolve()).then(function () { if (!o.keep) el.style.display = 'none'; });
  }

  /** Smooth wheel scrolling like the source's virtual scroll: target += deltaY x 0.45, current lerps 0.115 per frame. Desktop pointers only. */
  function smoothScroll(o) {
    o = o || {};
    if (reduce || matchMedia('(pointer: coarse)').matches) return null;
    var lerp = o.lerp || num('scroll-lerp', .115), mult = o.wheel || (navigator.userAgent.indexOf('Windows') > -1 ? 1.1 : num('scroll-wheel', .45));
    var target = window.scrollY, cur = target, running = false;
    function max() { return document.documentElement.scrollHeight - window.innerHeight; }
    function loop() { cur += (target - cur) * lerp; if (Math.abs(target - cur) < .5) { cur = target; running = false; } window.scrollTo(0, Math.round(cur * 100) / 100); if (running) requestAnimationFrame(loop); }
    window.addEventListener('wheel', function (e) { if (e.ctrlKey) return; e.preventDefault(); target = Math.max(0, Math.min(max(), target + e.deltaY * mult)); if (!running) { running = true; cur = window.scrollY; requestAnimationFrame(loop); } }, { passive: false });
    window.addEventListener('scroll', function () { if (!running) target = cur = window.scrollY; }, { passive: true });
    return { scrollTo: function (y) { target = y; if (!running) { running = true; requestAnimationFrame(loop); } } };
  }

  /** 36-column overlay (9 on phones), toggled with Cmd/Ctrl+G. */
  function gridOverlay() {
    var el = document.createElement('div'); el.className = 'mm2-grid-overlay';
    function build() { var n = innerWidth >= 750 ? 36 : 9; el.style.padding = innerWidth >= 750 ? '0' : '0 15px'; el.innerHTML = new Array(n + 1).join('<i></i>'); }
    build(); addEventListener('resize', build); document.body.appendChild(el);
    addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'g') { e.preventDefault(); el.classList.toggle('is-on'); } });
    return el;
  }

  /** Inline the line illustrations: every [data-illustration="name"] gets the SVG from assets/illustrations.js (stroke/fill follow `color`). */
  function illustrate(scope) {
    var lib = window.MM2_ILLUSTRATIONS || {};
    $$('[data-illustration]', scope).forEach(function (el) {
      var svg = lib[el.getAttribute('data-illustration')];
      if (svg && !el.querySelector('svg')) { el.innerHTML = svg; var s = el.querySelector('svg'); s.setAttribute('role', 'presentation'); s.setAttribute('preserveAspectRatio', 'xMidYMid meet'); }
    });
  }

  /** Mark the root when the licensed Aux Mono is available, so .mm2-slash uses the real glyph. */
  function detectFonts() {
    if (!document.fonts) return;
    document.fonts.ready.then(function () { if (document.fonts.check('20px "Aux Mono"') && $$('link[href*="licensed.css"]').length) root.classList.add('mm2-has-aux'); });
  }
  detectFonts();

  /** Wire everything with data hooks in one call: [data-split] text reveals, [data-mask], [data-line], .mm2-explore__arrow, [data-binary], .mm2-footer__block. */
  function auto(scope) {
    scope = scope || document;
    illustrate(scope);
    $$('[data-reveal]', scope).forEach(function (group) {
      var start = group.getAttribute('data-reveal') || 'center bottom';
      var pre = $$('[data-split],[data-rise]', group);
      if (!reduce) {
        pre.forEach(function (e) { e.style.opacity = 0; });
        $$('[data-line]', group).forEach(function (e) { e.style.transform = e.getAttribute('data-line') === 'y' ? 'scaleY(0)' : 'scaleX(0)'; });
        $$('[data-mask]', group).forEach(function (e) { e.style.clipPath = e.getAttribute('data-mask') === 'x' ? 'inset(0 100% 0 0)' : 'inset(0 0 100% 0)'; });
      }
      when(group, start, function () {
        pre.forEach(function (e) { e.style.opacity = ''; });
        $$('[data-line],[data-mask]', group).forEach(function (e) { e.style.transform = ''; e.style.clipPath = ''; });
        var splits = $$('[data-split]', group); if (splits.length) revealText(splits, { delay: (parseFloat(group.getAttribute('data-delay')) || 0) * 1000 });
        drawLines($$('[data-line]', group));
        var m = $$('[data-mask]', group); if (m.length) revealMask(m);
        $$('.mm2-explore__arrow', group).forEach(function (a) { drawStroke(a); });
        $$('[data-rise]', group).forEach(function (r, i) { rise(r, { yPercent: parseFloat(r.getAttribute('data-rise')) || 45, delay: i * 200 }); });
      });
    });
    var bins = $$('[data-binary]', scope); if (bins.length) binary(bins);
    graphBars($$('.mm2-graph-bar', scope));
    $$('.mm2-footer__block', scope).forEach(footerReveal);
  }

  window.ModernMinimal2 = {
    token: tok, when: when, scrub: scrub, split: split, revealText: revealText, revealMask: revealMask, drawLines: drawLines, drawStroke: drawStroke, rise: rise,
    imageIn: imageIn, binary: binary, graphBars: graphBars, header: header, menu: menu, slider: slider, sliderIn: sliderIn, grain: grain, perlinField: perlinField,
    cursorFollow: cursorFollow, modal: modal, footerReveal: footerReveal, loaderOut: loaderOut, smoothScroll: smoothScroll, gridOverlay: gridOverlay, illustrate: illustrate, auto: auto
  };
})();
