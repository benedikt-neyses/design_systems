/* @ds-bundle: {"format":4,"namespace":"ModernMinimal","components":[]} */
/* DS_modern_minimal_1 motion runtime. Framework-free: every component is plain HTML + bundle.css classes;
   this script adds the source's scripted motion (Webflow IX2) with the exact curves, durations and delays.
   All timings read from the token custom properties, so a token edit retimes everything. */
(function () {
  var root = document.documentElement;
  function tok(name, fallback) {
    var v = getComputedStyle(root).getPropertyValue('--' + name).trim();
    return v || fallback;
  }
  function ms(name, fallback) { return parseFloat(tok(name, fallback)) || 0; }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function anim(el, frames, opts) {
    if (!el || !el.animate) return null;
    if (reduce) { opts = Object.assign({}, opts, { duration: 1, delay: 0 }); }
    return el.animate(frames, Object.assign({ fill: 'both' }, opts));
  }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }

  /* Headline lines: translateY(160%) rotate(-2deg) -> 0, 800ms ease-reveal, +100ms per line. Fires once on entry. */
  function revealLines(container, options) {
    options = options || {};
    var lines = $$('.mm-reveal-line', container);
    var play = function () {
      lines.forEach(function (line, i) {
        anim(line, [{ transform: 'translateY(160%) rotate(-2deg)' }, { transform: 'translateY(0) rotate(0deg)' }],
          { duration: ms('duration-800', 800), delay: i * ms('stagger-line', 100), easing: tok('ease-reveal', 'ease-out') });
      });
    };
    if (options.immediate || !('IntersectionObserver' in window)) { play(); return { replay: play }; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { play(); io.disconnect(); } });
    }, { threshold: 0.1 });
    io.observe(container);
    return { replay: play };
  }

  /* Page-load lockup: chips fade in narrow (12vw x 7vw), then widen to their widths; words un-blur last. */
  function lockupIntro(lockup) {
    var chips = $$('.mm-chip', lockup);
    var words = $$('.mm-chip__sans, .mm-chip__serif', lockup);
    var targets = chips.map(function (c) { return getComputedStyle(c).width; });
    var fadeAt = [300, 500, 700], wordAt = [1700, 1750, 1850], blurAt = [1800, 1850, 1950];
    chips.forEach(function (chip, i) {
      anim(chip, [{ opacity: 0 }, { opacity: 1 }], { duration: ms('duration-500', 500), delay: fadeAt[i] || 700, easing: 'linear' });
      anim(chip, [{ width: '12vw' }, { width: targets[i] }], { duration: ms('duration-1100', 1100), delay: ms('delay-lockup', 1000), easing: tok('ease-lockup', 'ease') });
    });
    words.forEach(function (w, i) {
      anim(w, [{ opacity: 0 }, { opacity: 1 }], { duration: ms('duration-600', 600), delay: wordAt[i] || 1850, easing: tok('ease-fade-late', 'ease') });
      anim(w, [{ filter: 'blur(5px)' }, { filter: 'blur(0px)' }], { duration: ms('duration-1000', 1000), delay: blurAt[i] || 1950, easing: 'linear' });
    });
  }

  /* Page-load bento: scale 0.85 -> 1 in 1600ms ease-bento after 400ms, fade in 800ms after 800ms. */
  function bentoIntro(bento, extras) {
    anim(bento, [{ transform: 'scale(0.85)' }, { transform: 'scale(1)' }], { duration: ms('duration-1600', 1600), delay: 400, easing: tok('ease-bento', 'ease') });
    anim(bento, [{ opacity: 0 }, { opacity: 1 }], { duration: ms('duration-800', 800), delay: 800, easing: 'linear' });
    (extras || []).forEach(function (el, i) {
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms('duration-500', 500), delay: i ? 1600 : 1400, easing: 'linear' });
    });
  }

  /* Bento follows the mouse: cell widths and heights interpolate with pointer x / y (IX2 "bento grid mouse move"). */
  function bentoMouse(bento, map) {
    map = map || {
      x: [['.mm-bento__left', 'width', '36vw', '60vw'], ['.mm-cell--dl1', 'width', '20%', '60%'],
          ['.mm-cell--mr2', 'width', '60%', '65%'], ['.mm-cell--tr2', 'width', '40%', '40%']],
      y: [['.mm-bento__dl', 'height', 80, 34, '%'], ['.mm-bento__tr', 'height', 13, 40, 'vh'],
          ['.mm-bento__mr', 'height', 40, 40, 'vh'], ['.mm-cell--dr', 'height', 36, 18, 'vw']]
    };
    function num(v) { return parseFloat(v); }
    function unit(v) { return String(v).replace(/[0-9.\-]/g, ''); }
    function onMove(ev) {
      var r = bento.getBoundingClientRect();
      var tx = clamp01((ev.clientX - r.left) / r.width), ty = clamp01((ev.clientY - r.top) / r.height);
      map.x.forEach(function (m) { $$(m[0], bento).forEach(function (el) { el.style[m[1]] = lerp(num(m[2]), num(m[3]), tx) + unit(m[2]); }); });
      map.y.forEach(function (m) { $$(m[0], bento).forEach(function (el) { el.style[m[1]] = lerp(m[2], m[3], ty) + m[4]; }); });
    }
    if (!reduce) bento.addEventListener('mousemove', onMove);
    return { destroy: function () { bento.removeEventListener('mousemove', onMove); } };
  }

  /* Scroll-linked keyframes, Webflow "while scrolling in view": progress 0 when the element's top meets the
     viewport bottom, 100 when its bottom leaves the viewport top. frames: [{at, opacity?, blur?, y?}] (y in %). */
  function scrub(el, frames, scroller) {
    scroller = scroller || window;
    function value(prop, p) {
      var f = frames.filter(function (k) { return k[prop] !== undefined; });
      if (!f.length) return null;
      if (p <= f[0].at) return f[0][prop];
      for (var i = 1; i < f.length; i++) {
        if (p <= f[i].at) return lerp(f[i - 1][prop], f[i][prop], (p - f[i - 1].at) / (f[i].at - f[i - 1].at));
      }
      return f[f.length - 1][prop];
    }
    function update() {
      var r = el.getBoundingClientRect();
      var vh = scroller === window ? window.innerHeight : scroller.getBoundingClientRect().height;
      var top = scroller === window ? 0 : scroller.getBoundingClientRect().top;
      var p = clamp01((top + vh - r.top) / (vh + r.height)) * 100;
      var o = value('opacity', p), b = value('blur', p), y = value('y', p);
      if (o !== null) el.style.opacity = o;
      if (b !== null) el.style.filter = 'blur(' + b + 'px)';
      if (y !== null) el.style.transform = 'translateY(' + y + '%)';
    }
    if (reduce) return { update: function () {} };
    (scroller === window ? window : scroller).addEventListener('scroll', update, { passive: true });
    update();
    return { update: update };
  }
  var presets = {
    displayHeading: [{ at: 5, y: 50 }, { at: 8, opacity: 0.4 }, { at: 9, blur: 14 }, { at: 24, blur: 0, opacity: 1 }, { at: 100, y: -30 }],
    displaySub: [{ at: 5, y: 50 }, { at: 16, opacity: 0 }, { at: 24, opacity: 1 }, { at: 100, y: -150 }],
    quote: [{ at: 0, blur: 8, opacity: 0.4 }, { at: 32, blur: 0, opacity: 1 }],
    dataParallax: [{ at: 0, y: -6 }, { at: 100, y: 6 }],
    footerParallax: [{ at: 50, y: 0 }, { at: 100, y: 30 }]
  };

  /* Fullscreen menu: nine night columns wipe down (1000ms ease-wipe, 30ms apart), rows fade in at 600/700/800/900ms;
     close collapses right-to-left and fades rows bottom-up. */
  function menu(menuEl, toggles) {
    var open = false, timer = null;
    var rows = $$('.mm-menu__row', menuEl);
    rows.forEach(function (r, i) { r.style.setProperty('--d', (600 + i * 100) + 'ms'); r.style.setProperty('--dc', Math.max(0, 150 - i * 50) + 'ms'); });
    function set(v) {
      open = v; clearTimeout(timer);
      (toggles || []).forEach(function (t) { t.classList.toggle('is-open', v); t.setAttribute('aria-expanded', String(v)); });
      if (v) {
        menuEl.classList.remove('is-closing');
        menuEl.style.display = 'flex';
        void menuEl.offsetWidth;
        menuEl.classList.add('is-open');
      } else {
        menuEl.classList.add('is-closing');
        menuEl.classList.remove('is-open');
        timer = setTimeout(function () { menuEl.classList.remove('is-closing'); menuEl.style.display = ''; }, reduce ? 0 : 1300);
      }
    }
    (toggles || []).forEach(function (t) { t.addEventListener('click', function () { set(!open); }); });
    return { open: function () { set(true); }, close: function () { set(false); }, toggle: function () { set(!open); } };
  }

  /* Lenis smooth-scroll settings used by the source (load Lenis yourself: new Lenis(ModernMinimal.lenisOptions)). */
  var lenisOptions = { lerp: 0.2, wheelMultiplier: 0.5, gestureOrientation: 'vertical', normalizeWheel: false, smoothTouch: false };

  window.ModernMinimal = Object.assign(window.ModernMinimal || {}, {
    revealLines: revealLines, lockupIntro: lockupIntro, bentoIntro: bentoIntro, bentoMouse: bentoMouse,
    scrub: scrub, presets: presets, menu: menu, lenisOptions: lenisOptions, token: tok
  });
})();
