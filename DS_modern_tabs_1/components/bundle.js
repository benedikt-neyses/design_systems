/* @ds-bundle: {"format":4,"namespace":"ModernTabs1","components":[]} */
/* DS_modern_tabs_1 motion runtime. Framework-free: components are plain HTML + bundle.css classes (mt1-*), and this file plays the
   source's GSAP timelines with the Web Animations API. Durations, staggers and start times are the ones in mosbyfiles.com's own
   transition classes; GSAP's power eases map to the cubic-bezier tokens (power2.out = ease-out-cubic, power3.out = ease-out-quart,
   power4.out = ease-out-quint, power3.inOut = ease-in-out-quart, ...). Hover states are CSS transitions driven by classes. */
(function () {
  var root = document.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function tok(name, fallback) { var v = getComputedStyle(root).getPropertyValue('--' + name).trim(); return v || fallback; }
  function ms(name, fallback) { var v = tok(name, ''); if (!v) return fallback; var n = parseFloat(v); return /ms$/.test(v) ? n : (/s$/.test(v) ? n * 1000 : n); }
  var EASE = {
    'power1.in': 'ease-in-quad', 'power2.in': 'ease-in-cubic', 'power3.in': 'ease-in-quart',
    'power2.out': 'ease-out-cubic', 'power3.out': 'ease-out-quart', 'power4.out': 'ease-out-quint',
    'power2.inOut': 'ease-in-out-cubic', 'power3.inOut': 'ease-in-out-quart', 'power4.inOut': 'ease-in-out-quint', 'none': 'ease-linear'
  };
  var FALLBACK = {
    'ease-in-quad': 'cubic-bezier(0.11, 0, 0.5, 0)', 'ease-in-cubic': 'cubic-bezier(0.32, 0, 0.67, 0)', 'ease-in-quart': 'cubic-bezier(0.5, 0, 0.75, 0)',
    'ease-out-cubic': 'cubic-bezier(0.33, 1, 0.68, 1)', 'ease-out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)', 'ease-out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
    'ease-in-out-cubic': 'cubic-bezier(0.65, 0, 0.35, 1)', 'ease-in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)', 'ease-in-out-quint': 'cubic-bezier(0.83, 0, 0.17, 1)', 'ease-linear': 'linear'
  };
  /** ease('power3.out') or ease('ease-out-quart') -> the CSS timing function. */
  function ease(name) { var t = EASE[name] || name; return tok(t, FALLBACK[t] || 'ease'); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function list(t, ctx) { if (!t) return []; if (typeof t === 'string') return $$(t, ctx); if (t.length !== undefined && !t.nodeType) return Array.prototype.slice.call(t); return [t]; }

  /* ------------------------------------------------------------------ tweens */
  // One GSAP-style tween on many targets: {from, to, duration (s), ease, at (s), stagger (s), keep}. keep = hold the end state.
  function tween(targets, o, base) {
    base = base || 0;
    var els = list(targets, o.ctx), out = [];
    var n = els.length;
    els.forEach(function (el, i) {
      if (!el.animate) return;
      var st = o.stagger || 0, idx = st < 0 ? (n - 1 - i) : i;
      var delay = ((o.at || 0) + Math.abs(st) * idx) * 1000 + base;
      var dur = (o.duration == null ? 0.5 : o.duration) * 1000;
      var from = typeof o.from === 'function' ? o.from(el, i) : o.from;
      var to = typeof o.to === 'function' ? o.to(el, i) : o.to;
      if (reduce) { dur = 1; delay = 0; }
      var a = el.animate([from || {}, to || {}], { duration: dur, delay: delay, easing: ease(o.ease || 'power2.out'), fill: o.fill || (o.keep ? 'both' : 'backwards') });
      out.push(a);
    });
    return out;
  }
  // A timeline: an array of tweens, each with its own start time (at). Returns {finished, cancel, duration}.
  function timeline(steps, defaults) {
    defaults = defaults || {};
    var anims = [], end = 0;
    steps.forEach(function (s) {
      if (!s) return;
      var o = Object.assign({}, defaults, s);
      var a = tween(o.targets, o);
      anims = anims.concat(a);
      var n = list(o.targets, o.ctx).length;
      end = Math.max(end, (o.at || 0) + (o.duration == null ? 0.5 : o.duration) + Math.abs(o.stagger || 0) * Math.max(0, n - 1));
    });
    return {
      animations: anims,
      duration: end,
      finished: Promise.all(anims.map(function (a) { return a.finished.catch(function () {}); })),
      cancel: function () { anims.forEach(function (a) { a.cancel(); }); }
    };
  }

  /* ------------------------------------------------------------------ SplitText */
  // Lines > words > chars, each char inside its own overflow mask (SplitText {type:"chars, words, lines", mask:"chars"}).
  function split(el) {
    if (el._mt1split) return el._mt1split;
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    el.classList.add('mt1-split');
    el.textContent = '';
    var words = text.split(' ').map(function (w) {
      var span = document.createElement('span'); span.className = 'mt1-word'; span.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(w, function (ch) {
        var m = document.createElement('span'); m.className = 'mt1-mask';
        var c = document.createElement('span'); c.className = 'mt1-char'; c.textContent = ch;
        m.appendChild(c); span.appendChild(m);
      });
      return span;
    });
    // group words into lines by offsetTop
    words.forEach(function (w, i) { el.appendChild(w); if (i < words.length - 1) el.appendChild(document.createTextNode(' ')); });
    var lines = [], top = null, cur = null;
    words.forEach(function (w) { if (w.offsetTop !== top) { top = w.offsetTop; cur = []; lines.push(cur); } cur.push(w); });
    el.textContent = '';
    var lineEls = lines.map(function (ws) {
      var l = document.createElement('span'); l.className = 'mt1-line';
      ws.forEach(function (w, i) { l.appendChild(w); if (i < ws.length - 1) l.appendChild(document.createTextNode(' ')); });
      el.appendChild(l); return l;
    });
    el._mt1split = { lines: lineEls, chars: $$('.mt1-char', el) };
    return el._mt1split;
  }

  /* ------------------------------------------------------------------ home: hero + stack intro */
  // index.vue page-transition: timeline defaults {ease: power4.out}; stack yPercent -50 -> 0 (0.5s), groups yPercent 200 scale 1.75 -> 0 / 1
  // (0.5s, stagger .015), each hero line's chars yPercent 100 / opacity 0 -> 0 / 1 (0.9s at .4 + line × .2), description y 2rem (0.65s at .9).
  function homeIntro(hero, stack) {
    var steps = [];
    if (stack) {
      stack.classList.remove('is-loading');
      steps.push({ targets: stack, from: { transform: 'translateY(-50%)' }, to: { transform: 'translateY(0)' }, at: 0 });
      steps.push({ targets: $$('.mt1-stack__group', stack), from: { transform: 'translateY(200%) scale(1.75)' }, to: { transform: 'translateY(0) scale(1)' }, duration: 0.5, stagger: 0.015, at: 0 });
    }
    if (hero) {
      var title = hero.querySelector('.mt1-hero__title');
      if (title) split(title).lines.forEach(function (line, v) {
        steps.push({ targets: $$('.mt1-char', line), from: { transform: 'translateY(100%)', opacity: 0 }, to: { transform: 'translateY(0)', opacity: 1 }, duration: 0.9, at: 0.4 + v * 0.2 });
      });
      steps.push({ targets: hero.querySelector('.mt1-hero__desc'), from: { transform: 'translateY(2rem)', opacity: 0 }, to: { transform: 'translateY(0)', opacity: 1 }, duration: 0.65, at: 0.9 });
    }
    return timeline(steps, { ease: 'power4.out' });
  }

  /* ------------------------------------------------------------------ FolderStack hover machine */
  // Port of the stack store: hovering a page tilts every page before it and every group in front (.is-rotated);
  // hovering the right third (unfold area) also shortens the groups in front (.is-unfolded) so the hovered group's description shows.
  function stack(el, opts) {
    opts = opts || {};
    var groups = $$('.mt1-stack__group', el);
    var n = groups.length;
    el.style.setProperty('--n', n);
    var s = { hovered: false, unfolded: false, group: -1, page: -1, locked: false };
    groups.forEach(function (g, gi) {
      g.style.setProperty('--i', gi); g.style.setProperty('--rest', n - gi - 1);
      $$('.mt1-stack__page', g).forEach(function (p, pi) {
        p.style.setProperty('--p', pi);
        p.addEventListener('mouseenter', function () { if (s.locked) return; set({ hovered: true, unfolded: false, page: pi, group: gi }); });
        p.addEventListener('mouseleave', function () { if (s.locked) return; set({ hovered: false, page: -1, group: -1 }); });
        p.addEventListener('focus', function () { if (s.locked) return; set({ hovered: true, unfolded: false, page: pi, group: gi }); });
        p.addEventListener('blur', function () { if (s.locked) return; set({ hovered: false, page: -1, group: -1 }); });
        var u = p.querySelector('.mt1-stack__unfold');
        if (u) {
          u.addEventListener('mouseenter', function () { if (s.locked) return; set({ hovered: true, unfolded: true, page: pi, group: gi }); });
          u.addEventListener('mouseleave', function () { if (s.locked) return; set({ unfolded: false }); });
        }
        p.addEventListener('click', function (e) {
          if (opts.onOpen) { e.preventDefault(); s.locked = true; opts.onOpen({ group: gi, page: pi, el: p, api: api }); }
        });
      });
    });
    function set(patch) { Object.assign(s, patch); paint(); }
    function paint() {
      groups.forEach(function (g, gi) {
        var mine = s.group === gi;
        g.classList.toggle('is-rotated', s.hovered && gi > s.group && s.group > -1);
        g.classList.toggle('is-unfolded', s.unfolded && gi > s.group && s.group > -1);
        var c = g.querySelector('.mt1-stack__cover');
        if (c) {
          c.classList.toggle('is-hovered', s.hovered && s.page === 0 && mine);
          c.classList.toggle('is-rotated', s.hovered && s.page >= 0 && mine);
          c.classList.toggle('is-unfolded', ((s.unfolded || s.hovered) && mine) || (!s.unfolded && s.page === -1 && gi === n - 1));
        }
        $$('.mt1-stack__page', g).forEach(function (p, pi) {
          p.classList.toggle('is-hovered', s.hovered && pi === s.page && mine);
          p.classList.toggle('is-rotated', s.hovered && pi < s.page && mine);
        });
      });
    }
    // folder-open leave: groups slide away, the opened group's other tabs drop, captions fade (FolderOpenLeave.js).
    function leave(gi, pi, hero) {
      var g = groups[gi], before = groups.slice(0, gi), after = groups.slice(gi + 1);
      var others = $$('.mt1-stack__page', g).filter(function (_, i) { return i !== pi; });
      var headers = others.map(function (p) { return p.querySelector('.mt1-stack__page-header'); });
      var steps = [
        hero && { targets: hero.querySelector('.mt1-hero__desc'), from: { transform: 'none', opacity: 1 }, to: { transform: 'translateY(2rem)', opacity: 0 }, duration: 0.45, at: 0.05, keep: true },
        hero && { targets: $$('.mt1-hero__title .mt1-line', hero), from: { transform: 'none', opacity: 1 }, to: { transform: 'translateY(2rem)', opacity: 0 }, duration: 0.45, stagger: -0.05, at: 0.15, keep: true },
        { targets: before.concat(after), from: { transform: 'translateY(0)' }, to: { transform: 'translateY(120%)' }, stagger: 0.1, at: 0, keep: true },
        { targets: [g.querySelector('.mt1-stack__desc'), g.querySelector('.mt1-stack__category')].filter(Boolean), from: { opacity: 1 }, to: { opacity: 0 }, duration: 0.15, at: 0, keep: true },
        headers.length && { targets: headers, from: { transform: 'translateY(0)' }, to: { transform: 'translateY(110%)' }, duration: 0.4, at: 0, keep: true }
      ];
      return timeline(steps, { duration: 0.75, ease: 'power2.out' });
    }
    // folder-close enter: the groups come back (FolderCloseEnter.js).
    function back(gi, hero) {
      var others = groups.filter(function (_, i) { return i !== gi; });
      var g = groups[gi] || groups[n - 1];
      var steps = [
        { targets: others, from: { transform: 'translateY(120%)' }, to: { transform: 'translateY(0)' }, duration: 0.9, stagger: 0.1, ease: 'power4.out', at: 0 },
        hero && { targets: $$('.mt1-hero__title .mt1-line', hero), from: { transform: 'translateY(2rem)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, duration: 0.9, stagger: 0.2, at: 0 },
        hero && { targets: hero.querySelector('.mt1-hero__desc'), from: { transform: 'translateY(2rem)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, duration: 0.65, at: 0.4 },
        { targets: $$('.mt1-stack__desc', el), from: { opacity: 0 }, to: { opacity: 1 }, duration: 0.45, at: 0.9 },
        { targets: g.querySelector('.mt1-stack__category'), from: { opacity: 0 }, to: { opacity: 1 }, duration: 0.45, at: 0.4 }
      ];
      return timeline(steps, { duration: 0.75, ease: 'power2.out' });
    }
    function reset() {
      list(el.getAnimations ? el.getAnimations({ subtree: true }) : []).forEach(function (a) { a.cancel(); });
      if (opts.hero && opts.hero.getAnimations) opts.hero.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
      s.locked = false; set({ hovered: false, unfolded: false, group: -1, page: -1 });
    }
    var api = { state: s, set: set, leave: leave, back: back, reset: reset };
    paint();
    return api;
  }

  /* ------------------------------------------------------------------ CaseFolder */
  // The cover hinges on its left edge: rotateY(0) = closed, rotateY(-180deg) = open. Timelines from FolderOpenEnter / FolderCloseLeave / PageTurn*.
  function folder(el) {
    var cover = el.querySelector('.mt1-folder__cover');
    var shadow = el.querySelector('.mt1-folder__shadow');
    var fshadow = el.querySelector('.mt1-folder__front-shadow');
    var tabs = $$('.mt1-folder__tabpage:not(.is-active) .mt1-tag:not(.is-ghost)', el);
    var title = el.querySelector('[data-mt1-case-title]') || document.querySelector(el.getAttribute('data-title') || '#__none');
    var strip = el.querySelector('.mt1-folder__tabstrip');
    function size() { if (strip) el.style.setProperty('--folder-h', el.offsetHeight + 'px'); }
    size(); window.addEventListener('resize', size);
    var chars = function () { return title ? split(title).chars : []; };
    function open() {
      return timeline([
        { targets: chars(), from: { transform: 'translateX(-150%)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, duration: 0.65, stagger: 0.025, ease: 'power2.out', at: 0.65 },
        { targets: cover, from: { transform: 'rotateY(0deg)' }, to: { transform: 'rotateY(-180deg)' }, at: 0 },
        { targets: shadow, from: { opacity: 0 }, to: { opacity: 1 }, duration: 0.35, at: 0.25, keep: false },
        { targets: shadow, from: { opacity: 1 }, to: { opacity: 0 }, duration: 0.3, at: 0.6, fill: 'none' },
        { targets: tabs, from: { transform: 'translateY(110%)' }, to: { transform: 'translateY(0)' }, duration: 0.75, ease: 'power3.out', at: 0.85 },
        { targets: $$('.mt1-scrap', el.parentNode), from: { transform: 'translateY(50vh)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, duration: 0.5, ease: 'power3.out', at: 1 }
      ], { duration: 1.5, ease: 'power3.inOut' });
    }
    function close() {
      return timeline([
        { targets: $$('.mt1-scrap', el.parentNode), from: { transform: 'none' }, to: { transform: 'translateY(50vh)' }, duration: 0.2, ease: 'power2.in', at: 0, keep: true },
        { targets: cover, from: { transform: 'rotateY(-180deg)' }, to: { transform: 'rotateY(0deg)' }, duration: 1.5, at: 0.2, keep: true },
        { targets: chars(), from: { transform: 'none', opacity: 1 }, to: { transform: 'translateX(-150%)', opacity: 0 }, duration: 1.15, stagger: 0.035, ease: 'power2.inOut', at: 0.2, keep: true },
        { targets: fshadow, from: { opacity: 0 }, to: { opacity: 1 }, duration: 1, at: 0.2, keep: true },
        { targets: fshadow, from: { opacity: 1 }, to: { opacity: 0 }, duration: 0.4, at: 1.2, fill: 'forwards' }
      ], { duration: 1.5, ease: 'power3.inOut' });
    }
    // page turn (PageTurnLeave then PageTurnEnter): cover closes over the sheet, then opens on the next case.
    function turn(swap) {
      var out = timeline([
        { targets: $$('.mt1-scrap', el.parentNode), from: { transform: 'none' }, to: { transform: 'translateY(50vh)' }, duration: 0.25, ease: 'power2.in', at: 0, keep: true },
        { targets: chars(), from: { transform: 'none', opacity: 1 }, to: { transform: 'translateX(150%)', opacity: 0 }, duration: 0.5, stagger: 0.02, at: 0.15, keep: true },
        { targets: cover, from: { transform: 'rotateY(-180deg)' }, to: { transform: 'rotateY(0deg)' }, at: 0.15, keep: true },
        { targets: fshadow, from: { opacity: 0 }, to: { opacity: 1 }, at: 0.15, keep: true }
      ], { duration: 0.75, ease: 'power3.out' });
      return out.finished.then(function () {
        if (swap) swap();
        out.cancel();
        return timeline([
          { targets: chars(), from: { transform: 'translateX(150%)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, duration: 0.5, stagger: -0.025, ease: 'power2.out', at: 0.2 },
          { targets: cover, from: { transform: 'rotateY(0deg)' }, to: { transform: 'rotateY(-180deg)' }, at: 0 },
          { targets: $$('.mt1-scrap', el.parentNode), from: { transform: 'translateY(50vh)' }, to: { transform: 'none' }, duration: 0.5, ease: 'power3.out', at: 0.55 },
          { targets: fshadow, from: { opacity: 1 }, to: { opacity: 0 }, at: 0 }
        ], { duration: 0.75, ease: 'power3.in' }).finished;
      });
    }
    // folder-prev / folder-next enter (no Flip): title chars, folder rises from the bottom of the window, sheet 10rem behind it.
    function rise() {
      var top = el.getBoundingClientRect().top;
      return timeline([
        { targets: chars(), from: { transform: 'translateX(-100%)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, duration: 0.65, stagger: 0.025, at: 0 },
        { targets: el, from: { transform: 'translateY(' + Math.max(200, window.innerHeight - top) + 'px)' }, to: { transform: 'none' }, duration: 1, at: 0 },
        { targets: el.querySelector('.mt1-sheet'), from: { transform: 'translateY(10rem)' }, to: { transform: 'none' }, duration: 1, at: 0.1 }
      ], { ease: 'power3.out' });
    }
    return { open: open, close: close, turn: turn, rise: rise, resize: size };
  }

  /* ------------------------------------------------------------------ case title */
  function caseTitle(el, mode) {
    var c = split(el).chars;
    if (mode === 'out') return timeline([{ targets: c, from: { transform: 'none', opacity: 1 }, to: { transform: 'translateX(-100%)', opacity: 0 }, duration: 0.65, stagger: 0.025, keep: true }], { ease: 'power3.out' });
    return timeline([{ targets: c, from: { transform: 'translateX(-100%)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, duration: 0.65, stagger: 0.025 }], { ease: 'power3.out' });
  }

  /* ------------------------------------------------------------------ Header */
  // Hidden (translateY(-100%), 325ms) while scrolling down past 300px on a case page, and always at the very bottom; shown again (650ms) on the way up.
  function header(el, opts) {
    opts = opts || {};
    var sc = opts.scroller || window, last = 0, after = opts.hideAfter == null ? parseFloat(tok('header-hide-after', '300')) : opts.hideAfter;
    function y() { return sc === window ? window.scrollY : sc.scrollTop; }
    function max() { return sc === window ? document.documentElement.scrollHeight - window.innerHeight : sc.scrollHeight - sc.clientHeight; }
    function on() {
      var cur = y(), dir = cur > last ? 1 : -1; last = cur;
      if (cur >= max() - 1 && max() > 0) { el.classList.add('is-hidden'); return; }
      el.classList.toggle('is-hidden', !!opts.casePage && dir === 1 && cur > after);
    }
    sc.addEventListener('scroll', on, { passive: true });
    return { destroy: function () { sc.removeEventListener('scroll', on); } };
  }

  /* ------------------------------------------------------------------ About gallery */
  // Every 5s: current image yPercent 0 -> -110, next 110 -> 0 (0.6s power2.out); captions crossfade (650ms CSS).
  function gallery(el, opts) {
    opts = opts || {};
    var imgs = $$('.mt1-gallery__images > *', el), caps = $$('.mt1-gallery__captions p', el), i = 0, z = 3;
    if (caps[0]) caps[0].classList.add('is-active');
    function go() {
      var cur = imgs[i], nx = imgs[(i + 1) % imgs.length];
      i = (i + 1) % imgs.length;
      nx.style.zIndex = ++z; nx.style.opacity = 1;
      tween(cur, { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(-110%)' }, duration: 0.6, ease: 'power2.out', keep: true });
      tween(nx, { from: { transform: 'translateY(110%)' }, to: { transform: 'translateY(0)' }, duration: 0.6, ease: 'power2.out', keep: true });
      caps.forEach(function (c, k) { c.classList.toggle('is-active', k === i); });
    }
    var t = reduce ? null : setInterval(go, opts.interval || ms('duration-gallery', 5000));
    return { next: go, stop: function () { clearInterval(t); } };
  }

  /* ------------------------------------------------------------------ About enter / leave */
  function about(el) {
    var q = function (s) { return el.querySelector(s); };
    function enter() {
      return timeline([
        { targets: q('.mt1-about__inner'), from: { transform: 'translateY(60vh)', opacity: 0 }, to: { transform: 'none', opacity: 1 }, at: 0 },
        { targets: q('.mt1-gallery'), from: { transform: 'translateY(-60vh)' }, to: { transform: 'none' }, at: 0 },
        { targets: q('.mt1-about__close'), from: { transform: 'translate(50%,-50%) translateY(60vh)', opacity: 0 }, to: { transform: 'translate(50%,-50%)', opacity: 1 }, at: 0 },
        { targets: q('.mt1-gallery__inner'), from: { transform: 'translateY(100%)' }, to: { transform: 'none' }, at: 0 },
        { targets: q('.mt1-gallery__images'), from: { transform: 'translateY(-100%)' }, to: { transform: 'none' }, at: 0 },
        { targets: [q('.about-title'), q('.mt1-about__desc')].filter(Boolean), from: { opacity: 0 }, to: { opacity: 1 }, at: 0.3 }
      ], { duration: 1, ease: 'power3.out' });
    }
    function leave() {
      return timeline([
        { targets: q('.mt1-about__inner'), from: { transform: 'none', opacity: 1 }, to: { transform: 'translateY(60vh)', opacity: 0 }, keep: true },
        { targets: q('.mt1-about__close'), from: { opacity: 1 }, to: { transform: 'translate(50%,-50%) translateY(60vh)', opacity: 0 }, keep: true },
        { targets: q('.mt1-gallery'), from: { transform: 'none' }, to: { transform: 'translateY(-60vh)' }, keep: true },
        { targets: q('.mt1-gallery__inner'), from: { transform: 'none' }, to: { transform: 'translateY(100%)' }, keep: true },
        { targets: q('.mt1-gallery__images'), from: { transform: 'none' }, to: { transform: 'translateY(-100%)' }, keep: true },
        { targets: [q('.about-title'), q('.mt1-about__desc')].filter(Boolean), from: { opacity: 1 }, to: { opacity: 0 }, duration: 0.3, keep: true }
      ], { duration: 0.75, ease: 'power3.out' });
    }
    return { enter: enter, leave: leave };
  }

  /* ------------------------------------------------------------------ Signature */
  // DrawSVG 0% -> 100% over 2.4s when its top reaches the bottom of the viewport; resets when it leaves. The source asks for
  // "power5.inOut", which GSAP does not define, so GSAP falls back to its default ease (power1.out); this plays that.
  function signature(path, opts) {
    opts = opts || {};
    var len = path.getTotalLength();
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    function play() {
      if (reduce) { path.style.strokeDashoffset = 0; return; }
      path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 2400, easing: 'cubic-bezier(0.5, 1, 0.89, 1)', fill: 'forwards' });
    }
    if (opts.immediate) play();
    else if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) play(); else { path.getAnimations().forEach(function (a) { a.cancel(); }); } }); }).observe(path.ownerSVGElement || path);
    } else play();
    return { play: play };
  }

  /* ------------------------------------------------------------------ WindRose */
  // Each rose turns to face the cursor: atan2(dy, dx) in degrees + 90 - 45.
  function rose(el) {
    var img = el.firstElementChild;
    function on(e) {
      var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var a = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI) + 90 - 45;
      img.style.transform = 'rotate(' + a + 'deg)';
    }
    window.addEventListener('mousemove', on);
    return { destroy: function () { window.removeEventListener('mousemove', on); } };
  }

  /* ------------------------------------------------------------------ Draggable with inertia */
  // GSAP Draggable {type:"x,y", inertia:true, edgeResistance:.75, throwResistance:15000, bounds}. Desktop only (min-width 1024px).
  function draggable(el, opts) {
    opts = opts || {};
    var bounds = opts.bounds || el.parentNode, edge = opts.edgeResistance == null ? 0.75 : opts.edgeResistance, resist = opts.throwResistance || 15000;
    var x = 0, y = 0, sx, sy, px, py, vx = 0, vy = 0, lt = 0, raf = 0, down = false;
    el.classList.add('is-draggable');
    function lim() {
      var b = bounds.getBoundingClientRect(), r = el.getBoundingClientRect();
      return { minX: x - (r.left - b.left), maxX: x + (b.right - r.right), minY: y - (r.top - b.top), maxY: y + (b.bottom - r.bottom) };
    }
    function damp(v, lo, hi) { return v < lo ? lo - (lo - v) * (1 - edge) : v > hi ? hi + (v - hi) * (1 - edge) : v; }
    function apply() { el.style.translate = x + 'px ' + y + 'px'; }
    var L0;
    el.addEventListener('pointerdown', function (e) {
      if (window.matchMedia && !window.matchMedia('(min-width: 1024px)').matches && !opts.always) return;
      down = true; cancelAnimationFrame(raf); el.setPointerCapture(e.pointerId); el.classList.add('is-dragging');
      sx = e.clientX - x; sy = e.clientY - y; px = e.clientX; py = e.clientY; lt = performance.now(); vx = vy = 0; L0 = lim();
    });
    el.addEventListener('pointermove', function (e) {
      if (!down) return;
      var now = performance.now(), dt = Math.max(1, now - lt);
      vx = 0.8 * ((e.clientX - px) / dt * 1000) + 0.2 * vx; vy = 0.8 * ((e.clientY - py) / dt * 1000) + 0.2 * vy;
      px = e.clientX; py = e.clientY; lt = now;
      x = damp(e.clientX - sx, L0.minX, L0.maxX); y = damp(e.clientY - sy, L0.minY, L0.maxY); apply();
    });
    function release() {
      if (!down) return; down = false; el.classList.remove('is-dragging');
      if (reduce) return;
      var l = lim(), last = performance.now();
      // throw: velocity decays at throwResistance px/s², then snaps back inside the bounds
      (function step(t) {
        var dt = Math.min(0.05, (t - last) / 1000); last = t;
        var sp = Math.hypot(vx, vy), dec = resist * dt;
        if (sp > dec) { vx -= vx / sp * dec; vy -= vy / sp * dec; } else { vx = vy = 0; }
        x += vx * dt; y += vy * dt;
        if (x < l.minX) { x += (l.minX - x) * 0.2; vx *= 0.5; } if (x > l.maxX) { x += (l.maxX - x) * 0.2; vx *= 0.5; }
        if (y < l.minY) { y += (l.minY - y) * 0.2; vy *= 0.5; } if (y > l.maxY) { y += (l.maxY - y) * 0.2; vy *= 0.5; }
        apply();
        var outside = x < l.minX - 0.5 || x > l.maxX + 0.5 || y < l.minY - 0.5 || y > l.maxY + 0.5;
        if (vx || vy || outside) raf = requestAnimationFrame(step);
      })(last);
    }
    el.addEventListener('pointerup', release); el.addEventListener('pointercancel', release);
    return { reset: function () { x = y = 0; apply(); } };
  }

  /* ------------------------------------------------------------------ NextWidget overscroll */
  // Within 100px of the bottom, wheel / touch deltas (clamped to 100 each) add up; 2000 = full. The button fills with paper
  // (translate -100% + 100% × progress) and the next case opens 350ms after it is full. Scrolling up resets.
  function next(el, opts) {
    opts = opts || {};
    var sc = opts.scroller || window, amount = 0, over = false, fired = false;
    var full = parseFloat(tok('overscroll-full', '2000')), thr = parseFloat(tok('overscroll-threshold', '100'));
    function atBottom() {
      if (opts.always) return true;
      var y = sc === window ? window.scrollY : sc.scrollTop;
      var max = sc === window ? document.documentElement.scrollHeight - window.innerHeight : sc.scrollHeight - sc.clientHeight;
      return y >= max - thr;
    }
    function paint() {
      el.classList.toggle('is-overscroll', over);
      el.style.setProperty('--progress', (over ? -100 + 100 * Math.min(amount / full, 1) : -100) + '%');
    }
    function add(d) {
      over = atBottom();
      if (!over) { amount = 0; fired = false; paint(); return; }
      if (d > 0) amount += Math.min(d, 100); else if (d < 0) { amount = 0; fired = false; }
      paint();
      if (amount >= full && !fired) { fired = true; setTimeout(function () { if (opts.onNext) opts.onNext(); }, 350); }
    }
    var target = opts.eventTarget || (sc === window ? window : sc);
    target.addEventListener('wheel', function (e) { add(e.deltaY); }, { passive: true });
    var ty = 0;
    target.addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
    target.addEventListener('touchmove', function (e) { var y = e.touches[0].clientY; add(ty - y); ty = y; }, { passive: true });
    sc.addEventListener('scroll', function () { if (!atBottom()) { over = false; amount = 0; fired = false; paint(); } }, { passive: true });
    return { add: add, reset: function () { amount = 0; over = false; fired = false; paint(); }, get progress() { return Math.min(amount / full, 1); } };
  }

  /* ------------------------------------------------------------------ auto */
  function auto(ctx) {
    ctx = ctx || document;
    $$('[data-mt1-split]', ctx).forEach(split);
    $$('.mt1-stack:not([data-manual])', ctx).forEach(function (s) { s._mt1 = stack(s); });
    $$('.mt1-header[data-hide-on-scroll]', ctx).forEach(function (h) { h._mt1 = header(h, { casePage: h.classList.contains('mt1-header--case') }); });
    $$('.mt1-gallery', ctx).forEach(function (g) { g._mt1 = gallery(g); });
    $$('.mt1-rose', ctx).forEach(function (r) { r._mt1 = rose(r); });
    $$('.mt1-scrap[data-draggable]', ctx).forEach(function (d) { d._mt1 = draggable(d, { bounds: d.closest('.mt1-scrapbook') || d.parentNode }); });
    $$('[data-mt1-signature] path', ctx).forEach(function (p) { signature(p); });
  }

  window.ModernTabs1 = {
    reduce: reduce, tok: tok, ms: ms, ease: ease, tween: tween, timeline: timeline, split: split,
    homeIntro: homeIntro, stack: stack, folder: folder, caseTitle: caseTitle, header: header, gallery: gallery, about: about,
    signature: signature, rose: rose, draggable: draggable, next: next, auto: auto
  };
})();
