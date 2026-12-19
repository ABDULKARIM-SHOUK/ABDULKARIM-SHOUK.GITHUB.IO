/* عبايات مطرف — الصفحة الرئيسية (يعتمد على core.js) */
(function () {
  'use strict';
  var R = window.R, $ = R.$, $$ = R.$$, ar = R.ar, esc = R.esc;

  var RAMADAN_START = new Date('2027-02-08T00:00:00+03:00'); // الموعد المتوقع، يُعتمد الإعلان الرسمي
  var LOOK = [2, 34, 11];

  var state = { cat: 'all', color: 'all', favOnly: false };
  var suggested = R.load('ruaa-size', null);

  /* ===== فلاتر الألوان ===== */
  var colorWrap = $('#colorFilters');
  colorWrap.innerHTML = '<button class="sw sw-all" data-color="all" aria-pressed="true" aria-label="كل الألوان"><span>الكل</span></button>' +
    R.COLORS.map(function (c) {
      return '<button class="sw" data-color="' + c.id + '" aria-pressed="false" aria-label="' + c.name + '" title="' + c.name + '" style="background:' + c.hex + '"></button>';
    }).join('');

  /* ===== شبكة المنتجات ===== */
  var grid = $('#productGrid');

  function sizeSelect(id, cls) {
    return '<select class="' + (cls || '') + '" id="size-' + id + '" aria-label="المقاس">' +
      '<option value="">المقاس</option>' +
      R.SIZES.map(function (s) { return '<option value="' + s + '"' + (suggested === s ? ' selected' : '') + '>' + ar(s) + '</option>'; }).join('') +
      '</select>';
  }

  // صورة ثانية (من الخلف أو التفاصيل) تظهر بتلاشٍ ناعم عند مرور الماوس على البطاقة
  function altPhoto(p, color) {
    var set = R.photoSet(p, color), v = set && ['back', 'detail', 'wrap', 'side', 'folded'].filter(function (k) { return set[k]; })[0];
    if (!v) return '';
    return '<span class="card-alt">' + R.media(p, color, { view: v, strict: true }).replace(/<span class="ph[^<]*<\/span>/g, '') + '</span>';
  }

  function renderGrid() {
    var list = R.PRODUCTS.filter(function (p) {
      return (state.cat === 'all' || p.cat === state.cat) &&
        (state.color === 'all' || p.colors.indexOf(state.color) > -1) &&
        (!state.favOnly || R.isFav(p.id));
    });
    grid.innerHTML = list.map(function (p) {
      var main = state.color !== 'all' && p.colors.indexOf(state.color) > -1 ? state.color : p.colors[0];
      var href = R.link(p, main);
      return '<article class="card" aria-labelledby="p' + p.id + '">' +
        '<div class="card-media"><a class="card-cover" href="' + href + '" tabindex="-1" aria-hidden="true">' + R.media(p, main) + altPhoto(p, main) + '</a>' +
          (p.tag ? '<span class="card-tag">' + p.tag + '</span>' : '') +
          '<button class="icon-btn fav" data-fav="' + p.id + '" aria-pressed="' + R.isFav(p.id) + '" aria-label="إضافة ' + esc(p.name) + ' إلى المفضلة">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3 id="p' + p.id + '"><a href="' + href + '">' + esc(p.name) + '</a></h3>' +
          '<div class="card-meta"><span class="price">' + R.priceHtml(p) + '</span>' +
            '<span class="dots" aria-label="الألوان المتاحة: ' + p.colors.map(function (c) { return R.colorOf(c).name; }).join('، ') + '">' +
              p.colors.map(function (c) { return '<i style="background:' + R.colorOf(c).hex + '"></i>'; }).join('') + '</span></div>' +
          '<div class="card-actions">' + (p.cat === 'abaya' ? sizeSelect(p.id) : '') +
            '<button class="btn btn-primary add" data-add="' + p.id + '" data-color="' + main + '">أضيفي للسلة</button></div>' +
        '</div></article>';
    }).join('');
    $('#emptyState').hidden = list.length > 0;
    $('#emptyState').textContent = state.favOnly ? 'لم تضيفي منتجات إلى المفضلة بعد.' : 'لا توجد منتجات بهذا اللون في هذا التصنيف حالياً.';
    $('#resultsLive').textContent = 'عدد المنتجات المعروضة: ' + ar(list.length);
  }

  function setCat(cat) {
    state.cat = cat; state.favOnly = false;
    $$('.tabs .chip').forEach(function (b) { var on = b.dataset.cat === cat; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    renderGrid();
  }
  $$('.tabs .chip').forEach(function (b) { b.addEventListener('click', function () { setCat(b.dataset.cat); }); });
  colorWrap.addEventListener('click', function (e) {
    var b = e.target.closest('.sw'); if (!b) return;
    state.color = b.dataset.color;
    $$('.sw', colorWrap).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    renderGrid();
  });
  $$('[data-filter]').forEach(function (t) { t.addEventListener('click', function () { setCat(t.dataset.filter); }); });

  grid.addEventListener('click', function (e) {
    var fav = e.target.closest('[data-fav]');
    if (fav) {
      fav.setAttribute('aria-pressed', R.toggleFav(+fav.dataset.fav));
      if (state.favOnly) renderGrid();
      return;
    }
    var add = e.target.closest('[data-add]');
    if (add) {
      var p = R.byId(+add.dataset.add), size = '';
      if (p.cat === 'abaya') {
        var sel = $('#size-' + p.id);
        size = sel.value;
        if (!size) { sel.focus(); R.toast('اختاري المقاس أولاً، أو استعيني بدليل المقاسات'); return; }
      }
      R.addToCart(p.id, add.dataset.color, size, 1);
      R.toast('أُضيفت «' + p.name + '» إلى السلة');
    }
  });

  function showFavs() {
    if (!R.favs.length) { R.toast('اضغطي ♡ على أي منتج لإضافته إلى المفضلة'); return; }
    state.favOnly = true; state.cat = 'all'; state.color = 'all';
    $$('.tabs .chip').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    $$('.sw', colorWrap).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.color === 'all'); });
    renderGrid();
    $('#shop').scrollIntoView();
    $('#shop-title').setAttribute('tabindex', '-1'); $('#shop-title').focus({ preventScroll: true });
  }
  $('#wishBtn').addEventListener('click', showFavs);

  /* ===== أكملي إطلالتك ===== */
  $('#lookList').innerHTML = LOOK.map(function (id, i) {
    var p = R.byId(id), c = R.colorOf(p.colors[0]);
    return '<li><label class="look-item"><input type="checkbox" checked data-look="' + id + '">' +
      '<span class="n" aria-hidden="true">' + ar(i + 1) + '</span>' +
      '<span class="look-thumb">' + R.media(p, p.colors[0], { sizes: '56px' }).replace(/<span class="ph[^<]*<\/span>/g, '') + '</span>' +
      '<div><b>' + esc(p.name) + '</b><small>' + c.name + ' · ' + R.priceHtml(p) + '</small></div></label>' +
      (p.cat === 'abaya' ? '<div class="look-size-wrap">' + sizeSelect('look-' + id, 'look-size') + '</div>' : '') + '</li>';
  }).join('');

  $('#addLook').addEventListener('click', function () {
    var picked = $$('[data-look]:checked');
    if (!picked.length) { R.toast('اختاري قطعة واحدة على الأقل'); return; }
    for (var i = 0; i < picked.length; i++) {
      var p = R.byId(+picked[i].dataset.look);
      if (p.cat === 'abaya' && !$('#size-look-' + p.id).value) { $('#size-look-' + p.id).focus(); R.toast('اختاري مقاس العباءة أولاً'); return; }
    }
    picked.forEach(function (x) {
      var p = R.byId(+x.dataset.look);
      R.addToCart(p.id, p.colors[0], p.cat === 'abaya' ? $('#size-look-' + p.id).value : '', 1);
    });
    R.toast('أُضيفت ' + ar(picked.length) + ' قطع إلى السلة');
  });

  /* ===== دليل المقاسات ===== */
  var ROWS = R.SIZES.map(function (s, i) { return { from: 145 + i * 5, to: 149 + i * 5 + (i === R.SIZES.length - 1 ? 6 : 0), size: s }; });
  $('#sizeTable').innerHTML = ROWS.map(function (r) {
    return '<tr data-size="' + r.size + '"><td>' + ar(r.from) + '–' + ar(r.to) + '</td><td>' + ar(r.size) + '</td></tr>';
  }).join('');

  $('#sizeForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#height'), h = parseInt(R.toEn(input.value), 10), out = $('#sizeResult');
    if (!h || h < 130 || h > 200) { out.textContent = 'اكتبي طولكِ بالسنتيمتر بين ١٣٠ و٢٠٠'; input.focus(); return; }
    var s = R.suggest(h);
    suggested = s; R.save('ruaa-size', s);
    out.innerHTML = 'المقاس المقترح لكِ: <b>' + ar(s) + '</b> إنش. حدّدناه لكِ في بطاقات العبايات.';
    $$('#sizeTable tr').forEach(function (tr) { tr.classList.toggle('hit', +tr.dataset.size === s); });
    $$('select[id^="size-"]').forEach(function (sel) { if (!sel.value) sel.value = String(s); });
  });
  if (suggested) $$('#sizeTable tr').forEach(function (tr) { tr.classList.toggle('hit', +tr.dataset.size === suggested); });

  /* ===== العدّاد ===== */
  function tick() {
    var ms = RAMADAN_START - Date.now();
    if (ms <= 0) { $('#countdown').hidden = true; return; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    $('[data-cd="d"]').textContent = ar(d); $('[data-cd="h"]').textContent = ar(h); $('[data-cd="m"]').textContent = ar(m);
  }
  tick(); setInterval(tick, 30000);

  /* ===== الاشتراك ===== */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var em = $('#email');
    if (!em.checkValidity() || !em.value) { R.toast('اكتبي بريداً إلكترونياً صحيحاً'); em.focus(); return; }
    em.value = '';
    R.toast('مؤقت: سيُربط الاشتراك بخدمة البريد لاحقاً');
  });

  document.addEventListener('ruaa:country', function () {
    renderGrid();
    $$('[data-look]').forEach(function (x) {
      var p = R.byId(+x.dataset.look);
      x.closest('.look-item').querySelector('small').innerHTML = R.colorOf(p.colors[0]).name + ' · ' + R.priceHtml(p);
    });
  });

  renderGrid();
  if (new URLSearchParams(location.search).get('fav') === '1') showFavs();
})();
