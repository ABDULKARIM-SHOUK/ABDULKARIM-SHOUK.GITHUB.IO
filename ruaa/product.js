/* عبايات مطرف — صفحة تفاصيل المنتج (يعتمد على core.js) */
(function () {
  'use strict';
  var R = window.R, $ = R.$, $$ = R.$$, ar = R.ar, esc = R.esc;

  var params = new URLSearchParams(location.search);
  var p = R.byId(parseInt(params.get('id'), 10));

  $('#wishBtn').addEventListener('click', function () { location.href = 'index.html?fav=1#shop'; });

  if (!p) {
    $('#pdp').hidden = true; $('#notFound').hidden = false;
    document.title = 'المنتج غير موجود | عبايات مطرف';
    return;
  }

  var isAbaya = p.cat === 'abaya';
  var state = {
    color: p.colors.indexOf(params.get('color')) > -1 ? params.get('color') : p.colors[0],
    size: isAbaya ? R.load('ruaa-size', null) : null,
    qty: 1,
    logo: ''
  };
  // هل لبعض ألوان المنتج صور «محاكاة لون» (إعادة تلوين رقمية)؟
  var hasSim = !!(p.photos && p.colors.some(function (c) { return p.photos[c] && (p.photos[c].sim || p.photos[c].orig); }));
  function colorNote() {
    if (p.notes && p.notes[state.color]) return p.notes[state.color];
    if (!hasSim) return '';
    var ph = p.photos[state.color] || {};
    if (ph.sim) return 'صور هذا اللون محاكاة رقمية للون على التصميم نفسه، وقد يختلف اللون الفعلي قليلاً.';
    if (ph.orig) return 'هذا اللون متاح للتصميم، لكن الصور المعروضة باللون الأصلي (' + R.colorOf(ph.orig).name + ') حتى تتوفر صور هذا اللون.';
    return 'صور هذا اللون هي الصور الأصلية للتصميم.';
  }

  // زوايا المعرض حسب الصور المتوفرة للون المختار (تختلف بين العبايات والطرح وبين لون وآخر)
  var VIEW_ORDER = ['front', 'back', 'side', 'wrap', 'folded', 'detail'];
  function viewsFor(c) {
    var set = p.photos && (p.photos[c] || (p.photos.front ? p.photos : null));
    if (!set) return [{ id: 'front', name: 'من الأمام' }, { id: 'back', name: 'من الخلف' }, { id: 'detail', name: 'التفاصيل عن قرب' }, { id: 'fabric', name: 'القماش' }];
    return VIEW_ORDER.filter(function (k) { return set[k]; }).map(function (k) { return { id: k, name: R.VIEW_NAMES[k] }; });
  }
  var VIEWS = viewsFor(state.color);
  var catName = R.CATS[p.cat];

  document.title = p.name + ' | عبايات مطرف';
  var meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = p.desc;

  /* ===== مسار التصفح ===== */
  $('#crumbs').innerHTML += '<li><a href="index.html#shop">' + catName + '</a></li><li aria-current="page">' + esc(p.name) + '</li>';

  /* ===== المعرض ===== */
  var track = $('#gTrack'), thumbs = $('#gThumbs');
  function renderGallery() {
    VIEWS = viewsFor(state.color);
    track.innerHTML = VIEWS.map(function (v, i) {
      return '<div class="g-slide" id="slide-' + i + '" role="group" aria-roledescription="صورة" aria-label="' + ar(i + 1) + ' من ' + ar(VIEWS.length) + ': ' + v.name + '">' +
        R.media(p, state.color, { view: v.id, strict: true, sizes: '(max-width: 820px) 100vw, 50vw' }) + '</div>';
    }).join('');
    thumbs.innerHTML = VIEWS.map(function (v, i) {
      return '<button class="g-thumb" data-slide="' + i + '" aria-label="عرض الصورة: ' + v.name + '"' + (i === 0 ? ' aria-current="true"' : '') + '>' +
        R.media(p, state.color, { view: v.id, strict: true, sizes: '80px' }) + '</button>';
    }).join('');
    track.scrollLeft = 0;
    watchSlides();
  }
  // تبديل ناعم عند تغيير اللون: الصورة القديمة تتلاشى فوق الجديدة
  function swapGallery() {
    var tr = track.getBoundingClientRect(), old = null;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      $$('.g-slide', track).forEach(function (s) { var r = s.getBoundingClientRect(); if (!old && Math.abs(r.left - tr.left) < tr.width / 2) old = s.querySelector('img.p-photo'); });
    }
    var ghost = null;
    if (old) {
      ghost = old.cloneNode(true);
      ghost.removeAttribute('loading'); ghost.className = 'g-ghost';
      ghost.style.cssText = 'left:' + track.offsetLeft + 'px;top:' + track.offsetTop + 'px;width:' + track.offsetWidth + 'px;height:' + track.offsetHeight + 'px';
      track.parentNode.appendChild(ghost);
    }
    renderGallery();
    if (!ghost) return;
    var fresh = $('.g-slide img.p-photo', track), started = false;
    function fade() {
      if (started) return; started = true;
      ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }).onfinish = function () { ghost.parentNode && ghost.parentNode.removeChild(ghost); };
    }
    if (fresh && !fresh.complete) { fresh.addEventListener('load', fade, { once: true }); setTimeout(fade, 350); } else fade();
  }
  function goTo(i) {
    var s = $('#slide-' + i); if (!s) return;
    s.scrollIntoView({ block: 'nearest', inline: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setActive(i);
  }
  function setActive(i) { $$('.g-thumb', thumbs).forEach(function (b) { if (+b.dataset.slide === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
  thumbs.addEventListener('click', function (e) { var b = e.target.closest('[data-slide]'); if (b) goTo(+b.dataset.slide); });
  track.addEventListener('keydown', function (e) {
    var cur = +($('.g-thumb[aria-current]', thumbs) || { dataset: { slide: 0 } }).dataset.slide;
    // في الواجهة العربية: السهم الأيسر يعني «التالي»
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(Math.min(VIEWS.length - 1, cur + 1)); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(Math.max(0, cur - 1)); }
  });
  var slideIO;
  function watchSlides() {
    if (!('IntersectionObserver' in window)) return;
    if (slideIO) slideIO.disconnect();
    slideIO = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) setActive(+x.target.id.split('-')[1]); });
    }, { root: track, threshold: 0.6 });
    $$('.g-slide', track).forEach(function (s) { slideIO.observe(s); });
  }

  /* ===== معلومات المنتج ===== */
  var sizesHtml = isAbaya ?
    '<fieldset class="opt" id="sizeSet"><legend>المقاس (طول العباءة بالإنش): <b id="sizeName">' + (state.size ? ar(state.size) : 'اختاري') + '</b></legend>' +
      '<div class="size-pills">' + R.SIZES.map(function (s) {
        return '<label class="pill"><input type="radio" name="size" value="' + s + '"' + (state.size === s ? ' checked' : '') + '><span>' + ar(s) + '</span></label>';
      }).join('') + '</div>' +
      '<button type="button" class="linkish" id="fitToggle" aria-expanded="false" aria-controls="fitHelper">لا تعرفين مقاسكِ؟ احسبيه من طولكِ</button>' +
      '<div class="fit-helper" id="fitHelper" hidden>' +
        '<label for="pHeight">طولكِ بالسنتيمتر</label>' +
        '<div class="size-input"><input id="pHeight" type="number" inputmode="numeric" min="140" max="185" placeholder="مثال: 160">' +
        '<button type="button" class="btn btn-ghost" id="fitGo">اقترحي</button></div>' +
        '<p class="tiny muted" id="fitOut" aria-live="polite">تقريبي حسب القاعدة الشائعة. <span class="ph">مؤقت</span> يُعتمد جدول المتجر الفعلي.</p>' +
      '</div>' +
    '</fieldset>' : '';

  // خيار تطريز شعار مِطْرَف (للعبايات فقط)
  var logoHtml = isAbaya ?
    '<fieldset class="opt logo-opt" id="logoSet"><legend>إضافة شعار مِطْرَف مطرّزاً: <b id="logoName">' + R.LOGO_SPOTS[0].name + '</b></legend>' +
      '<div class="logo-choice">' +
        '<span class="logo-chip" aria-hidden="true"><img class="lm-light" src="assets/emblem-deep.webp" alt="" width="40" height="40"><img class="lm-dark" src="assets/emblem-gold.webp" alt="" width="40" height="40"></span>' +
        '<div class="size-pills">' + R.LOGO_SPOTS.map(function (s) {
          return '<label class="pill"><input type="radio" name="logo" value="' + s.id + '"' + (s.id === state.logo ? ' checked' : '') + '><span>' + s.name + '</span></label>';
        }).join('') + '</div>' +
      '</div>' +
      '<p class="tiny muted"><span class="ph">مؤقت</span> تكلفة التطريز ومقاس الشعار ‹تُحدَّد›، والصورة لا تعرض مكانه على العباءة.</p>' +
    '</fieldset>' : '';

  $('#info').innerHTML =
    (p.tag ? '<span class="pdp-tag">' + p.tag + '</span>' : '') +
    '<p class="eyebrow">' + catName + '</p>' +
    '<h1 class="pdp-title">' + esc(p.name) + '</h1>' +
    '<p class="pdp-price">' + R.priceHtml(p) + ' <small class="muted">شامل الضريبة</small></p>' +
    '<p class="pdp-desc">' + esc(p.desc) + '</p>' +

    '<form id="buyForm" novalidate>' +
      '<fieldset class="opt"><legend>اللون: <b id="colorName">' + R.colorOf(state.color).name + '</b></legend>' +
        (p.notes || hasSim ? '<p class="color-note" id="colorNote" aria-live="polite">' + esc(colorNote()) + '</p>' : '') +
        '<div class="color-pills">' + p.colors.map(function (id) {
          var c = R.colorOf(id);
          return '<label class="cpill" title="' + c.name + '"><input type="radio" name="color" value="' + id + '"' + (id === state.color ? ' checked' : '') + ' aria-label="' + c.name + '">' +
            '<span style="background:' + c.hex + '"></span></label>';
        }).join('') + '</div>' +
      '</fieldset>' +
      sizesHtml +
      logoHtml +
      '<div class="buy-row">' +
        '<div class="stepper" role="group" aria-label="الكمية">' +
          '<button type="button" data-q="-1" aria-label="إنقاص الكمية">−</button>' +
          '<output id="qtyOut" aria-live="polite">' + ar(1) + '</output>' +
          '<button type="button" data-q="1" aria-label="زيادة الكمية">+</button>' +
        '</div>' +
        '<button type="submit" class="btn btn-primary buy-btn" id="addBtn">أضيفي للسلة</button>' +
        '<button type="button" class="icon-btn fav pdp-fav" id="pFav" aria-pressed="' + R.isFav(p.id) + '" aria-label="إضافة إلى المفضلة">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>' +
      '</div>' +
      '<p class="form-err" id="buyErr" role="alert"></p>' +
    '</form>' +

    '<ul class="perks">' +
      '<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg><span>مدة التجهيز قبل الشحن <span class="ph">‹عدد› أيام عمل</span></span></li>' +
      '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg><span>التوصيل إلى <b data-country-name>' + R.country().name + '</b> خلال <span class="ph">‹المدة›</span></span></li>' +
      '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg><span>استبدال خلال <span class="ph">‹عدد›</span> أيام</span></li>' +
    '</ul>' +

    '<div class="acc">' +
      '<details open><summary>التفاصيل</summary><div class="acc-body"><dl class="specs">' +
        '<dt>الخامة</dt><dd>' + esc(p.fabric) + ' <span class="ph">مؤقت</span></dd>' +
        (p.fit ? '<dt>القصّة</dt><dd>' + esc(p.fit) + '</dd>' : '') +
        '<dt>الألوان المتاحة</dt><dd>' + p.colors.map(function (c) { return R.colorOf(c).name; }).join('، ') + '</dd>' +
        (isAbaya ? '<dt>المقاسات</dt><dd>' + ar(R.SIZES[0]) + '–' + ar(R.SIZES[R.SIZES.length - 1]) + ' إنش</dd>' : '') +
        (p.trim ? '<dt>التطريز</dt><dd>على الأطراف والأكمام</dd>' : '') +
      '</dl></div></details>' +
      '<details><summary>العناية بالقطعة</summary><div class="acc-body"><p><span class="ph">مؤقت</span> تُكتب تعليمات الغسيل والكي حسب بطاقة الخامة الفعلية.</p></div></details>' +
      '<details><summary>الشحن والاستبدال</summary><div class="acc-body"><p><span class="ph">مؤقت</span> ملخص سياسة الشحن والاستبدال، مع رابط <a href="#">السياسة الكاملة</a>.</p></div></details>' +
    '</div>';

  /* ===== التفاعل ===== */
  var form = $('#buyForm');
  form.addEventListener('change', function (e) {
    if (e.target.name === 'color') {
      state.color = e.target.value;
      $('#colorName').textContent = R.colorOf(state.color).name;
      if (p.notes || hasSim) $('#colorNote').textContent = colorNote();
      swapGallery();
      params.set('color', state.color);
      history.replaceState(null, '', '?' + params.toString());
    }
    if (e.target.name === 'logo') {
      state.logo = e.target.value;
      $('#logoName').textContent = R.LOGO_SPOTS.filter(function (s) { return s.id === state.logo; })[0].name;
    }
    if (e.target.name === 'size') {
      state.size = +e.target.value;
      $('#sizeName').textContent = ar(state.size);
      $('#buyErr').textContent = '';
      $('#sizeSet').classList.remove('has-err');
    }
  });
  form.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'); if (!q) return;
    state.qty = Math.max(1, Math.min(10, state.qty + +q.dataset.q));
    $('#qtyOut').textContent = ar(state.qty);
  });

  function add() {
    if (isAbaya && !state.size) {
      var fs = $('#sizeSet');
      fs.classList.add('has-err');
      $('#buyErr').textContent = 'اختاري المقاس قبل الإضافة للسلة.';
      fs.scrollIntoView({ block: 'center' });
      fs.querySelector('input').focus({ preventScroll: true });
      return;
    }
    R.addToCart(p.id, state.color, isAbaya ? String(state.size) : '', state.qty, isAbaya ? state.logo : '');
    R.toast('أُضيفت «' + p.name + '» إلى السلة');
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); add(); });
  $('#bbAdd').addEventListener('click', add);

  $('#pFav').addEventListener('click', function () { this.setAttribute('aria-pressed', R.toggleFav(p.id)); });

  if (isAbaya) {
    $('#fitToggle').addEventListener('click', function () {
      var h = $('#fitHelper'), open = h.hidden;
      h.hidden = !open; this.setAttribute('aria-expanded', open);
      if (open) $('#pHeight').focus();
    });
    function fit() {
      var h = parseInt(R.toEn($('#pHeight').value), 10);
      if (!h || h < 130 || h > 200) { $('#fitOut').textContent = 'اكتبي طولكِ بالسنتيمتر بين ١٣٠ و٢٠٠'; return; }
      var s = R.suggest(h);
      R.save('ruaa-size', s);
      var r = form.querySelector('input[name="size"][value="' + s + '"]');
      r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
      $('#fitOut').innerHTML = 'المقاس المقترح: <b>' + ar(s) + '</b> إنش، واخترناه لكِ.';
    }
    $('#fitGo').addEventListener('click', fit);
    $('#pHeight').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); fit(); } });
  }

  /* ===== شريط الشراء الثابت على الجوال ===== */
  var bb = $('#buybar');
  $('#bbName').textContent = p.name;
  $('#bbPrice').innerHTML = R.priceHtml(p);
  var addBtn = $('#addBtn'), ticking = false;
  function syncBar() { ticking = false; bb.hidden = addBtn.getBoundingClientRect().bottom > 0; }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(syncBar); } }, { passive: true });
  syncBar();

  /* ===== أكملي الإطلالة / قد يعجبكِ ===== */
  function mini(q) {
    var color = q.colors.indexOf(state.color) > -1 ? state.color : q.colors[0];
    return '<article class="mini reveal"><a href="' + R.link(q, color) + '">' +
      '<div class="mini-media">' + R.media(q, color) + '</div>' +
      '<h3>' + esc(q.name) + '</h3><span class="price">' + R.priceHtml(q) + '</span></a></article>';
  }
  var others = R.PRODUCTS.filter(function (q) { return q.id !== p.id; });
  var match = others.filter(function (q) { return q.cat !== p.cat; })
    .sort(function (a, b) { return (b.colors.indexOf(state.color) > -1) - (a.colors.indexOf(state.color) > -1); }).slice(0, 4);
  var same = others.filter(function (q) { return q.cat === p.cat; }).slice(0, 4);
  if (match.length) { $('#clGrid').innerHTML = match.map(mini).join(''); $('#completeLook').hidden = false; }
  if (same.length) { $('#relGrid').innerHTML = same.map(mini).join(''); $('#related').hidden = false; }
  $('#pReviews').hidden = false;

  document.addEventListener('ruaa:country', function () {
    $$('[data-country-name]').forEach(function (el) { el.textContent = R.country().name; });
    $('.pdp-price').innerHTML = R.priceHtml(p) + ' <small class="muted">شامل الضريبة</small>';
    $('#bbPrice').innerHTML = R.priceHtml(p);
    if (match.length) $('#clGrid').innerHTML = match.map(mini).join('');
    if (same.length) $('#relGrid').innerHTML = same.map(mini).join('');
    $$('.mini').forEach(function (m) { m.classList.add('in'); });
  });

  renderGallery();
  R.observeReveal();
})();
