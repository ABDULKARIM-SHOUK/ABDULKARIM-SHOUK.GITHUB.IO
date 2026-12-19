/* عبايات مطرف — طبقة الحركة (يعتمد على core.js)
   ١) دخول الشعار  ٢) دخول الواجهة  ٣) ظهور البطاقات المتتابع  ٤) تكبير صورة المنتج  ٥) طيران القطعة إلى السلة
   الانتقال بين الصفحات وتبديل صورة اللون: في styles.css وproduct.js.
   كل شيء يتوقف عند تفعيل «تقليل الحركة» في الجهاز. */
(function () {
  'use strict';
  var R = window.R, $ = R.$, $$ = R.$$;
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)', EASE_IO = 'cubic-bezier(0.65, 0, 0.35, 1)';

  /* ===== ١ و٢: دخول الشعار ثم الواجهة (الصفحة الرئيسية) ===== */
  function heroGo() { root.classList.add('hero-go'); }
  var intro = $('#intro');
  if (intro && root.classList.contains('play-intro')) {
    var ended = false;
    var finish = function () {
      if (ended) return; ended = true;
      try { sessionStorage.setItem('ruaa-intro', '1'); } catch (e) {}
      intro.classList.add('out');
      heroGo();
      setTimeout(function () { intro.remove(); root.classList.remove('play-intro'); }, 520);
    };
    setTimeout(finish, 1750);                       // مدة الدخول كاملة أقل من ثانيتين
    intro.addEventListener('click', finish);        // نقرة تتخطى الدخول
    addEventListener('keydown', finish, { once: true });
  } else {
    if (intro) intro.remove();
    if (root.classList.contains('js-motion')) requestAnimationFrame(heroGo);
  }

  if (reduce) return;

  /* ===== ٣: البطاقات تظهر متتابعة عند وصولها للشاشة ===== */
  var grids = ['#productGrid', '#rowNew', '#rowTarha'].map(function (q) { return $(q); }).filter(Boolean);
  if (grids.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.filter(function (x) { return x.isIntersecting; })
        .map(function (x) { return x.target; })
        .sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; })
        .forEach(function (el, i) {
          el.style.setProperty('--d', Math.min(i, 7) * 55 + 'ms');   // ٥٥ms بين كل بطاقة، وحد أقصى ٤٠٠ms تقريباً
          el.classList.add('m-in');
          io.unobserve(el);
        });
    }, { rootMargin: '0px 0px -6% 0px' });
    grids.forEach(function (grid) {
      var prep = function () { $$('.card:not(.m-pre)', grid).forEach(function (c) { c.classList.add('m-pre'); io.observe(c); }); };
      prep();
      new MutationObserver(prep).observe(grid, { childList: true });
    });
  }

  /* ===== ٤: تكبير صورة المنتج يتبع الماوس (أجهزة الماوس فقط) ===== */
  var track = $('#gTrack');
  if (track && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var raf = 0, lastE = null;
    var slideOf = function (e) { var s = e.target.closest && e.target.closest('.g-slide'); return s && s.querySelector('img.p-photo') ? s : null; };
    track.addEventListener('mousemove', function (e) {
      lastE = e;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var s = slideOf(lastE); if (!s) return;
        var r = s.getBoundingClientRect();
        var img = s.querySelector('img.p-photo');
        img.style.transformOrigin = ((lastE.clientX - r.left) / r.width * 100).toFixed(1) + '% ' + ((lastE.clientY - r.top) / r.height * 100).toFixed(1) + '%';
        if (!s.classList.contains('zoom')) { $$('.g-slide.zoom', track).forEach(function (z) { z.classList.remove('zoom'); }); s.classList.add('zoom'); }
      });
    });
    track.addEventListener('mouseleave', function () { $$('.g-slide.zoom', track).forEach(function (z) { z.classList.remove('zoom'); }); });
    track.addEventListener('scroll', function () { $$('.g-slide.zoom', track).forEach(function (z) { z.classList.remove('zoom'); }); }, { passive: true });
  }

  /* ===== ٥: صورة مصغرة تطير إلى أيقونة السلة عند الإضافة ===== */
  var lastHit = null;
  document.addEventListener('pointerdown', function (e) { lastHit = e.target; }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') lastHit = document.activeElement; }, true);

  function visible(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function sourceVisual() {
    var box = lastHit && lastHit.closest && lastHit.closest('.card, .look-item, .mini');
    if (box) return box.querySelector('img.p-photo, img, svg');
    if (track) {  // صفحة المنتج: الصورة الظاهرة حالياً في المعرض
      var tr = track.getBoundingClientRect(), best = null;
      $$('.g-slide', track).forEach(function (s) { var r = s.getBoundingClientRect(); if (!best && Math.abs(r.left - tr.left) < tr.width / 2) best = s; });
      return best && best.querySelector('img, svg');
    }
    return null;
  }
  function cartTarget() {
    var btn = $('#cartBtn');
    if (visible(btn)) return btn;
    var bn = $('#bnCount'); bn = bn && bn.closest('a,button');
    return visible(bn) ? bn : null;
  }
  var flying = false;
  function fly() {
    if (flying) return;   // عند إضافة الإطلالة كاملة: طيران واحد يكفي
    var src = sourceVisual(), dst = cartTarget();
    if (!visible(src) || !dst) return;
    flying = true; setTimeout(function () { flying = false; }, 400);
    var a = src.getBoundingClientRect(), b = dst.getBoundingClientRect();
    var w = Math.min(a.width, 140), h = w * (a.height / a.width || 1.25);
    var x0 = a.left + (a.width - w) / 2, y0 = a.top + (a.height - h) / 2;
    var ghost = src.cloneNode(true);
    ghost.removeAttribute('loading'); ghost.removeAttribute('srcset'); ghost.removeAttribute('id');
    ghost.className = 'fly-ghost';
    ghost.style.cssText = 'left:' + x0 + 'px;top:' + y0 + 'px;width:' + w + 'px;height:' + h + 'px';
    document.body.appendChild(ghost);
    var dx = b.left + b.width / 2 - (x0 + w / 2), dy = b.top + b.height / 2 - (y0 + h / 2);
    var anim = ghost.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx * 0.45 + 'px,' + (dy * 0.45 - 90) + 'px) scale(.62)', opacity: 1, offset: 0.45 },  // قوس للأعلى
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12)', opacity: 0.35 }
    ], { duration: 720, easing: EASE_IO });
    anim.onfinish = function () {
      ghost.remove();
      dst.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 360, easing: EASE_OUT });
    };
  }
  var origAdd = R.addToCart;
  R.addToCart = function () { var r = origAdd.apply(this, arguments); try { fly(); } catch (e) {} return r; };

  /* ===== صورة المنتج «تنتقل» من البطاقة إلى صفحة المنتج (مع الانتقال بين الصفحات) ===== */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.card a[href^="product.html"], .mini a[href^="product.html"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    $$('[style*="view-transition-name"]').forEach(function (el) { el.style.viewTransitionName = ''; });
    var box = a.closest('.card, .mini'), img = box && box.querySelector('img.p-photo');
    if (img) img.style.viewTransitionName = 'p-photo';
  });
  addEventListener('pageshow', function () { $$('img.p-photo').forEach(function (el) { if (!el.closest('.g-slide')) el.style.viewTransitionName = ''; }); });
  if (track) {
    var first = $('.g-slide img.p-photo', track);
    if (first) {
      first.style.viewTransitionName = 'p-photo';
      setTimeout(function () { if (first.isConnected) first.style.viewTransitionName = ''; }, 900);
    }
  }
})();
