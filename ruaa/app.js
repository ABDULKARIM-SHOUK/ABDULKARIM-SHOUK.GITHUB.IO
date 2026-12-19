/* عبايات مطرف — الصفحة الرئيسية (يعتمد على core.js) */
(function () {
  'use strict';
  var R = window.R, $ = R.$, $$ = R.$$, ar = R.ar, esc = R.esc;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var LOOK = [2, 34, 11];
  var NEW_IDS = [2, 3, 16, 19, 22, 13, 20, 17, 4, 18];   // صف «وصل حديثاً»
  var TARHA_IDS = [24, 35, 27, 26, 34, 29, 36, 25];      // صف «طرح وشيلات»
  var CAT_LABEL = { abaya: 'عبايات', tarha: 'طرح وشيلات', acc: 'إكسسوارات' };

  // coll: تشكيلة بالاسم («ليل»، «سَحَر»…) أو «يومية» حسب الوسم
  var state = { cat: 'all', color: 'all', coll: '', favOnly: false };
  var suggested = R.load('ruaa-size', null);

  var ICON_BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.2 12.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>';
  var ICON_HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';

  function sizeSelect(id, cls) {
    return '<select class="size-sel ' + (cls || '') + '" ' + (id ? 'id="size-' + id + '" ' : '') + 'aria-label="المقاس">' +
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

  /* ===== بطاقة المنتج (واحدة لكل الصفحة) ===== */
  function card(p, main, uid) {
    var href = R.link(p, main), hid = uid + '-' + p.id;
    return '<article class="card" aria-labelledby="' + hid + '">' +
      '<div class="card-media"><a class="card-cover" href="' + href + '" tabindex="-1" aria-hidden="true">' + R.media(p, main, { sizes: '(max-width: 760px) 50vw, 20vw' }) + altPhoto(p, main) + '</a>' +
        (p.tag ? '<span class="card-tag">' + p.tag + '</span>' : '') +
        '<button class="icon-btn fav" data-fav="' + p.id + '" aria-pressed="' + R.isFav(p.id) + '" aria-label="إضافة ' + esc(p.name) + ' إلى المفضلة">' + ICON_HEART + '</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<span class="card-cat">' + CAT_LABEL[p.cat] + '</span>' +
        '<h3 id="' + hid + '"><a href="' + href + '">' + esc(p.name) + '</a></h3>' +
        '<span class="dots" aria-label="الألوان المتاحة: ' + p.colors.map(function (c) { return R.colorOf(c).name; }).join('، ') + '">' +
          p.colors.map(function (c) { return '<i style="background:' + R.colorOf(c).hex + '"></i>'; }).join('') + '</span>' +
        '<span class="price">' + R.priceHtml(p) + '</span>' +
        '<div class="card-actions">' + (p.cat === 'abaya' ? sizeSelect('', 'card-size') : '') +
          '<button class="btn add" data-add="' + p.id + '" data-color="' + main + '">' + ICON_BAG + '<span>أضيفي للسلة</span></button></div>' +
      '</div></article>';
  }

  /* ===== صفوف المنتجات الأفقية ===== */
  function renderRow(el, ids, uid) {
    if (!el) return;
    el.innerHTML = ids.map(R.byId).filter(Boolean).map(function (p) { return card(p, p.colors[0], uid); }).join('');
  }
  function renderRows() { renderRow($('#rowNew'), NEW_IDS, 'n'); renderRow($('#rowTarha'), TARHA_IDS, 't'); }
  $$('[data-row-nav]').forEach(function (b) {
    b.addEventListener('click', function () {
      var row = $('#' + b.dataset.rowNav), dir = +b.dataset.dir;   // ١ = التالي (يساراً في الواجهة العربية)
      row.scrollBy({ left: -dir * row.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ===== فلاتر الألوان ===== */
  var colorWrap = $('#colorFilters');
  colorWrap.innerHTML = '<button class="sw sw-all" data-color="all" aria-pressed="true" aria-label="كل الألوان"><span>الكل</span></button>' +
    R.COLORS.filter(function (c) { return R.PRODUCTS.some(function (p) { return p.colors.indexOf(c.id) > -1; }); }).map(function (c) {
      return '<button class="sw" data-color="' + c.id + '" aria-pressed="false" aria-label="' + c.name + '" title="' + c.name + '" style="background:' + c.hex + '"></button>';
    }).join('');

  /* ===== شبكة كل المنتجات ===== */
  var grid = $('#productGrid');
  function inColl(p) {
    if (!state.coll) return true;
    if (state.coll === 'يومية') return p.tag === 'يومية';
    return p.name.indexOf('«' + state.coll) > -1;
  }
  function renderGrid() {
    var list = R.PRODUCTS.filter(function (p) {
      return (state.cat === 'all' || p.cat === state.cat) &&
        (state.color === 'all' || p.colors.indexOf(state.color) > -1) &&
        inColl(p) && (!state.favOnly || R.isFav(p.id));
    });
    grid.innerHTML = list.map(function (p) {
      return card(p, state.color !== 'all' && p.colors.indexOf(state.color) > -1 ? state.color : p.colors[0], 'g');
    }).join('');
    var title = state.favOnly ? 'المفضلة' : state.coll ? (state.coll === 'يومية' ? 'العبايات اليومية' : 'تشكيلة «' + state.coll + '»') : (state.cat === 'all' ? 'كل المنتجات' : CAT_LABEL[state.cat]);
    $('#shop-title').textContent = title;
    $('#shopCount').textContent = ar(list.length) + ' منتج';
    $('#clearColl').hidden = !state.coll && !state.favOnly;
    $('#emptyState').hidden = list.length > 0;
    $('#emptyState').textContent = state.favOnly ? 'لم تضيفي منتجات إلى المفضلة بعد.' : 'لا توجد منتجات بهذا اللون في هذا القسم حالياً.';
    $('#resultsLive').textContent = 'عدد المنتجات المعروضة: ' + ar(list.length);
  }

  function setChips() { $$('.tabs .chip').forEach(function (b) { var on = !state.favOnly && b.dataset.cat === state.cat; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); }
  function setCat(cat, coll) {
    state.cat = cat; state.coll = coll || ''; state.favOnly = false;
    setChips(); renderGrid();
  }
  $$('.tabs .chip').forEach(function (b) { b.addEventListener('click', function () { setCat(b.dataset.cat); }); });
  colorWrap.addEventListener('click', function (e) {
    var b = e.target.closest('.sw'); if (!b) return;
    state.color = b.dataset.color;
    $$('.sw', colorWrap).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    renderGrid();
  });
  // روابط الأقسام والتشكيلات في كل الصفحة: data-filter = القسم، data-coll = التشكيلة
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-filter], [data-coll]'); if (!t) return;
    setCat(t.dataset.filter || 'all', t.dataset.coll);
  });
  $('#clearColl').addEventListener('click', function () { setCat('all'); });

  /* ===== أزرار البطاقات (المفضلة والإضافة للسلة) في أي مكان ===== */
  $('#main').addEventListener('click', function (e) {
    var fav = e.target.closest('.card [data-fav]');
    if (fav) {
      var on = R.toggleFav(+fav.dataset.fav);
      $$('.card [data-fav="' + fav.dataset.fav + '"]').forEach(function (x) { x.setAttribute('aria-pressed', on); });
      if (state.favOnly) renderGrid();
      return;
    }
    var add = e.target.closest('.card [data-add]');
    if (add) {
      var p = R.byId(+add.dataset.add), size = '';
      if (p.cat === 'abaya') {
        var sel = add.closest('.card').querySelector('.card-size');
        size = sel.value;
        if (!size) { sel.focus(); R.toast('اختاري المقاس أولاً، أو استعيني بدليل المقاسات'); return; }
      }
      R.addToCart(p.id, add.dataset.color, size, 1);
      R.toast('أُضيفت «' + p.name + '» إلى السلة');
    }
  });

  function showFavs() {
    if (!R.favs.length) { R.toast('اضغطي ♡ على أي منتج لإضافته إلى المفضلة'); return; }
    state.favOnly = true; state.cat = 'all'; state.color = 'all'; state.coll = '';
    setChips();
    $$('.sw', colorWrap).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.color === 'all'); });
    renderGrid();
    $('#shop').scrollIntoView();
    $('#shop-title').setAttribute('tabindex', '-1'); $('#shop-title').focus({ preventScroll: true });
  }
  $('#wishBtn').addEventListener('click', showFavs);

  /* ===== البنر الرئيسي المتحرك ===== */
  var slider = $('#heroSlider');
  if (slider) {
    var slides = $$('.slide', slider), dots = $$('.dots button', slider), cur = 0, timer = null;
    var show = function (i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === cur); s.setAttribute('aria-hidden', k !== cur); s.inert = k !== cur; });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
    };
    var play = function () { if (reduce) return; clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 6500); };
    $('#slNext').addEventListener('click', function () { show(cur + 1); play(); });
    $('#slPrev').addEventListener('click', function () { show(cur - 1); play(); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); play(); }); });
    slider.addEventListener('mouseenter', function () { clearInterval(timer); });
    slider.addEventListener('mouseleave', play);
    slider.addEventListener('focusin', function () { clearInterval(timer); });
    show(0); play();
  }

  /* ===== أكملي إطلالتك ===== */
  $('#lookList').innerHTML = LOOK.map(function (id, i) {
    var p = R.byId(id), c = R.colorOf(p.colors[0]);
    return '<li><label class="look-item"><input type="checkbox" checked data-look="' + id + '">' +
      '<span class="n" aria-hidden="true">' + ar(i + 1) + '</span>' +
      '<span class="look-thumb">' + R.media(p, p.colors[0], { sizes: '56px' }).replace(/<span class="ph[^<]*<\/span>/g, '') + '</span>' +
      '<div><b>' + esc(p.name) + '</b><small>' + c.name + ' · ' + R.priceHtml(p) + '</small></div></label>' +
      (p.cat === 'abaya' ? '<div class="look-size-wrap">' + sizeSelect('look-' + id, 'look-size') + '</div>' : '') + '</li>';
  }).join('');
  var lookPhoto = $('#lookPhoto');
  if (lookPhoto) lookPhoto.innerHTML = R.media(R.byId(LOOK[0]), R.byId(LOOK[0]).colors[0], { sizes: '(max-width: 760px) 100vw, 40vw' });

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
    $$('select.size-sel').forEach(function (sel) { if (!sel.value) sel.value = String(s); });
  });
  if (suggested) $$('#sizeTable tr').forEach(function (tr) { tr.classList.toggle('hit', +tr.dataset.size === suggested); });

  /* ===== الاشتراك ===== */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var em = $('#email');
    if (!em.checkValidity() || !em.value) { R.toast('اكتبي بريداً إلكترونياً صحيحاً'); em.focus(); return; }
    em.value = '';
    R.toast('مؤقت: سيُربط الاشتراك بخدمة البريد لاحقاً');
  });

  document.addEventListener('ruaa:country', function () {
    renderGrid(); renderRows();
    $$('[data-look]').forEach(function (x) {
      var p = R.byId(+x.dataset.look);
      x.closest('.look-item').querySelector('small').innerHTML = R.colorOf(p.colors[0]).name + ' · ' + R.priceHtml(p);
    });
  });

  renderRows();
  renderGrid();
  if (new URLSearchParams(location.search).get('fav') === '1') showFavs();
})();
