/* عبايات رؤى مترفة — منطق الواجهة */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ===== إعدادات المتجر (مؤقت: تُعبّأ ببيانات المتجر الحقيقية) ===== */
  var STORE_WHATSAPP = ''; // مثال: '9665XXXXXXXX' بدون + أو أصفار بادئة
  var RAMADAN_START = new Date('2027-02-08T00:00:00+03:00'); // الموعد المتوقع، يُعتمد الإعلان الرسمي

  var COLORS = [
    { id: 'black', name: 'أسود', hex: '#1F1B22' },
    { id: 'navy', name: 'كحلي', hex: '#2C3A55' },
    { id: 'plum', name: 'برقوقي', hex: '#5B3A55' },
    { id: 'rose', name: 'وردي ترابي', hex: '#C9A9A3' },
    { id: 'beige', name: 'بيج', hex: '#D8C3A5' },
    { id: 'olive', name: 'زيتي', hex: '#8E9C86' }
  ];
  var CAT_NAMES = { abaya: 'عباءة', tarha: 'طرحة', acc: 'إكسسوار' };
  var SIZES = [50, 52, 54, 56, 58, 60, 62];

  // منتجات تجريبية: الأسعار null حتى تُضاف الأسعار الحقيقية
  var PRODUCTS = [
    { id: 1, cat: 'abaya', name: 'عباءة «ليل» كلاسيكية', colors: ['black', 'navy'], price: null, tag: 'الأكثر طلباً' },
    { id: 2, cat: 'abaya', name: 'عباءة «سَحَر» كريب مطرزة', colors: ['navy', 'black'], price: null, trim: true },
    { id: 3, cat: 'abaya', name: 'عباءة «برقوق» للمناسبات', colors: ['plum'], price: null, trim: true, tag: 'جديد' },
    { id: 4, cat: 'abaya', name: 'عباءة «رمل» بأكمام واسعة', colors: ['beige', 'rose'], price: null },
    { id: 5, cat: 'abaya', name: 'عباءة «زيتون» كتان خفيف', colors: ['olive', 'beige'], price: null },
    { id: 6, cat: 'abaya', name: 'عباءة «ورد» بقصة الفراشة', colors: ['rose', 'plum'], price: null, tag: 'جديد' },
    { id: 7, cat: 'tarha', name: 'طرحة شيفون ناعمة', colors: ['beige', 'rose', 'navy'], price: null },
    { id: 8, cat: 'tarha', name: 'شيلة كريب مطفي', colors: ['black', 'plum'], price: null },
    { id: 9, cat: 'tarha', name: 'طرحة جيرسي يومية', colors: ['rose', 'olive', 'beige'], price: null },
    { id: 10, cat: 'acc', name: 'دبوس طرحة لؤلؤي', colors: ['beige'], price: null },
    { id: 11, cat: 'acc', name: 'بروش عباءة مطلي', colors: ['navy', 'plum'], price: null },
    { id: 12, cat: 'acc', name: 'أساور أكمام مطرزة', colors: ['olive', 'black'], price: null }
  ];
  var LOOK = [2, 7, 10];

  /* ===== أدوات ===== */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var colorOf = function (id) { return COLORS.filter(function (c) { return c.id === id; })[0]; };
  var ar = function (n) { return Number(n).toLocaleString('ar-SA'); };
  var load = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function mix(hex, to, t) {
    var a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    var r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
    var g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
    var bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }

  /* ===== رسومات مؤقتة بدل الصور ===== */
  function art(hex, kind, opts) {
    opts = opts || {};
    var light = mix(hex, '#FFFFFF', 0.35), dark = mix(hex, '#000000', 0.25);
    var bg = opts.transparent ? '' : '<rect width="200" height="250" fill="' + mix(hex, '#F5EFE8', 0.8) + '"/>' +
      '<circle cx="100" cy="118" r="84" fill="' + mix(hex, '#FFFFFF', 0.72) + '"/>';
    var head = '<path d="M100 22c-12 0-18 10-18 22 0 10 4 16 8 20h20c4-4 8-10 8-20 0-12-6-22-18-22Z" fill="' + dark + '"/>';
    var shadow = '<ellipse cx="100" cy="242" rx="58" ry="5" fill="#000" opacity=".08"/>';
    var shape;
    if (kind === 'tarha') {
      shape = shadow + '<path d="M78 40c-2 30-14 52-30 74 26 20 44 22 52 20 8 2 26 0 52-20-16-22-28-44-30-74-12-24-32-24-44 0Z" fill="' + hex + '"/>' +
        '<path d="M120 72c26 44 26 96 16 150h-14c6-54 4-100-14-128Z" fill="' + dark + '" opacity=".55"/>' +
        '<path d="M86 46c4-14 24-14 28 0 2 12-4 24-14 26-10-2-16-14-14-26Z" fill="' + light + '" opacity=".55"/>';
    } else if (kind === 'acc') {
      var petals = '';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        petals += '<circle cx="' + (100 + Math.cos(a) * 34).toFixed(1) + '" cy="' + (120 + Math.sin(a) * 34).toFixed(1) + '" r="13" fill="' + light + '"/>';
      }
      shape = '<path d="M100 120 L100 214" stroke="' + dark + '" stroke-width="4" stroke-linecap="round"/>' + petals +
        '<circle cx="100" cy="120" r="26" fill="' + hex + '"/><circle cx="92" cy="112" r="7" fill="#fff" opacity=".6"/>';
    } else {
      shape = shadow + head +
        '<path d="M84 62q16-6 32 0l16 8q10 4 14 20l16 60q2 6-4 8l-8 2-12-42 8 120q-46 8-92 0l8-120-12 42-8-2q-6-2-4-8l16-60q4-16 14-20Z" fill="' + hex + '"/>' +
        '<path d="M100 66v172" stroke="' + light + '" stroke-width="1.5" opacity=".6"/>' +
        (opts.trim ? '<path d="M62 118l-8 118M138 118l8 118M146 152l-8-34M54 152l8-34" stroke="#C9A46A" stroke-width="3" stroke-linecap="round" opacity=".9"/>' : '');
    }
    var align = opts.align || 'xMidYMax meet';
    return '<svg viewBox="0 0 200 250" preserveAspectRatio="' + align + '" aria-hidden="true" focusable="false">' + bg + shape + '</svg>';
  }

  $$('[data-art]').forEach(function (el) {
    var inTile = el.classList.contains('tile-art');
    el.innerHTML = art(el.dataset.art, el.dataset.kind, { transparent: inTile, align: inTile ? 'xMinYMax meet' : 'xMidYMax meet', trim: el.classList.contains('art-1') });
  });

  /* ===== الحالة ===== */
  var state = { cat: 'all', color: 'all', favOnly: false };
  var cart = load('ruaa-cart', []);
  var favs = load('ruaa-favs', []);
  var suggested = load('ruaa-size', null);

  /* ===== فلاتر الألوان ===== */
  var colorWrap = $('#colorFilters');
  colorWrap.innerHTML = '<button class="sw sw-all" data-color="all" aria-pressed="true" aria-label="كل الألوان"><span>الكل</span></button>' +
    COLORS.map(function (c) {
      return '<button class="sw" data-color="' + c.id + '" aria-pressed="false" aria-label="' + c.name + '" title="' + c.name + '" style="background:' + c.hex + '"></button>';
    }).join('');

  /* ===== شبكة المنتجات ===== */
  var grid = $('#productGrid');

  function sizeSelect(id, cls) {
    return '<select class="' + (cls || '') + '" id="size-' + id + '" aria-label="المقاس">' +
      '<option value="">المقاس</option>' +
      SIZES.map(function (s) { return '<option value="' + s + '"' + (suggested === s ? ' selected' : '') + '>' + ar(s) + '</option>'; }).join('') +
      '</select>';
  }
  function priceHtml(p) { return p.price == null ? '<span class="ph">‹السعر›</span>' : ar(p.price) + ' ر.س'; }

  function renderGrid() {
    var list = PRODUCTS.filter(function (p) {
      return (state.cat === 'all' || p.cat === state.cat) &&
        (state.color === 'all' || p.colors.indexOf(state.color) > -1) &&
        (!state.favOnly || favs.indexOf(p.id) > -1);
    });
    grid.innerHTML = list.map(function (p) {
      var main = state.color !== 'all' && p.colors.indexOf(state.color) > -1 ? state.color : p.colors[0];
      var isFav = favs.indexOf(p.id) > -1;
      return '<article class="card" aria-labelledby="p' + p.id + '">' +
        '<div class="card-media">' + art(colorOf(main).hex, p.cat, { trim: p.trim }) +
          (p.tag ? '<span class="card-tag">' + p.tag + '</span>' : '') +
          '<button class="icon-btn fav" data-fav="' + p.id + '" aria-pressed="' + isFav + '" aria-label="إضافة ' + esc(p.name) + ' إلى المفضلة">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3 id="p' + p.id + '">' + esc(p.name) + '</h3>' +
          '<div class="card-meta"><span class="price">' + priceHtml(p) + '</span>' +
            '<span class="dots" aria-label="الألوان المتاحة: ' + p.colors.map(function (c) { return colorOf(c).name; }).join('، ') + '">' +
              p.colors.map(function (c) { return '<i style="background:' + colorOf(c).hex + '"></i>'; }).join('') + '</span></div>' +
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
      var id = +fav.dataset.fav, i = favs.indexOf(id);
      if (i > -1) favs.splice(i, 1); else favs.push(id);
      save('ruaa-favs', favs);
      fav.setAttribute('aria-pressed', i === -1);
      updateBadges('wish');
      toast(i === -1 ? 'أُضيف إلى المفضلة' : 'أُزيل من المفضلة');
      if (state.favOnly) renderGrid();
      return;
    }
    var add = e.target.closest('[data-add]');
    if (add) {
      var p = byId(+add.dataset.add), size = '';
      if (p.cat === 'abaya') {
        var sel = $('#size-' + p.id);
        size = sel.value;
        if (!size) { sel.focus(); toast('اختاري المقاس أولاً، أو استعيني بدليل المقاسات'); return; }
      }
      addToCart(p.id, add.dataset.color, size, 1);
      toast('أُضيفت «' + p.name + '» إلى السلة');
    }
  });

  /* ===== السلة ===== */
  function addToCart(id, color, size, qty) {
    var key = id + '|' + color + '|' + size;
    var line = cart.filter(function (l) { return l.key === key; })[0];
    if (line) line.qty += qty; else cart.push({ key: key, id: id, color: color, size: size, qty: qty });
    save('ruaa-cart', cart);
    renderCart(); updateBadges('cart');
  }

  function renderCart() {
    var box = $('#cartItems');
    if (!cart.length) {
      box.innerHTML = '<div class="cart-empty"><p>سلتكِ فارغة حالياً.</p><a class="btn btn-ghost" href="#shop" data-close>تصفحي المتجر</a></div>';
    } else {
      box.innerHTML = cart.map(function (l) {
        var p = byId(l.id), c = colorOf(l.color);
        return '<div class="line"><div class="line-thumb">' + art(c.hex, p.cat, { trim: p.trim }) + '</div>' +
          '<div class="line-info"><b>' + esc(p.name) + '</b><small>' + c.name + (l.size ? ' · مقاس ' + ar(l.size) : '') + '</small>' +
          '<small>' + priceHtml(p) + '</small>' +
          '<div class="qty"><button data-dec="' + l.key + '" aria-label="إنقاص الكمية">−</button><span aria-label="الكمية">' + ar(l.qty) + '</span>' +
          '<button data-inc="' + l.key + '" aria-label="زيادة الكمية">+</button>' +
          '<button class="remove" data-rm="' + l.key + '">حذف</button></div></div></div>';
      }).join('');
    }
    var unknown = cart.some(function (l) { return byId(l.id).price == null; });
    var total = cart.reduce(function (s, l) { return s + (byId(l.id).price || 0) * l.qty; }, 0);
    $('#cartTotal').innerHTML = cart.length && unknown ? '<span class="ph">‹يُحدَّد بعد إضافة الأسعار›</span>' : ar(total) + ' ر.س';
  }

  $('#cartItems').addEventListener('click', function (e) {
    var t = e.target, k;
    if (t.closest('[data-close]')) { closeCart(); return; }
    if ((k = t.dataset.inc)) { lineOf(k).qty++; }
    else if ((k = t.dataset.dec)) { var l = lineOf(k); l.qty--; if (l.qty < 1) remove(k); }
    else if ((k = t.dataset.rm)) { remove(k); toast('حُذف المنتج من السلة'); }
    else return;
    save('ruaa-cart', cart); renderCart(); updateBadges('cart');
    var again = $('[data-' + (t.dataset.inc ? 'inc' : 'dec') + '="' + k + '"]');
    if (again) again.focus(); else $('#closeCart').focus();
  });
  function lineOf(k) { return cart.filter(function (l) { return l.key === k; })[0]; }
  function remove(k) { cart = cart.filter(function (l) { return l.key !== k; }); }

  function updateBadges(which) {
    var c = cart.reduce(function (s, l) { return s + l.qty; }, 0);
    var cb = $('#cartCount'), wb = $('#wishCount');
    cb.hidden = !c; cb.textContent = ar(c);
    wb.hidden = !favs.length; wb.textContent = ar(favs.length);
    $('#cartBtn').setAttribute('aria-label', 'السلة، ' + ar(c) + ' منتجات');
    $('#wishBtn').setAttribute('aria-label', 'المفضلة، ' + ar(favs.length) + ' منتجات');
    var b = which === 'cart' ? cb : which === 'wish' ? wb : null;
    if (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  }

  var drawer = $('#cart'), overlay = $('#overlay'), outside = [$('main'), $('.site-header'), $('.site-footer'), $('.announce')];
  function openCart() {
    renderCart();
    drawer.hidden = false; overlay.hidden = false;
    outside.forEach(function (el) { el.inert = true; });
    $('#cartBtn').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    $('#closeCart').focus();
  }
  function closeCart() {
    drawer.hidden = true; overlay.hidden = true;
    outside.forEach(function (el) { el.inert = false; });
    $('#cartBtn').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    $('#cartBtn').focus();
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  drawer.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('button, a[href], select, input', drawer).filter(function (x) { return !x.disabled && x.offsetParent; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  $('#checkout').addEventListener('click', function () {
    if (!cart.length) { toast('السلة فارغة'); return; }
    var msg = 'السلام عليكم، أرغب بطلب:\n' + cart.map(function (l) {
      var p = byId(l.id);
      return '• ' + p.name + ' — ' + colorOf(l.color).name + (l.size ? ' — مقاس ' + l.size : '') + ' × ' + l.qty;
    }).join('\n');
    if (!STORE_WHATSAPP) { toast('مؤقت: رقم واتساب المتجر لم يُضف بعد'); return; }
    window.open('https://wa.me/' + STORE_WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  $('#wishBtn').addEventListener('click', function () {
    if (!favs.length) { toast('اضغطي ♡ على أي منتج لإضافته إلى المفضلة'); return; }
    state.favOnly = true; state.cat = 'all'; state.color = 'all';
    $$('.tabs .chip').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    $$('.sw', colorWrap).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.color === 'all'); });
    renderGrid();
    $('#shop').scrollIntoView();
    $('#shop-title').setAttribute('tabindex', '-1'); $('#shop-title').focus({ preventScroll: true });
  });

  /* ===== أكملي إطلالتك ===== */
  $('#lookList').innerHTML = LOOK.map(function (id, i) {
    var p = byId(id), c = colorOf(p.colors[0]);
    return '<li><label class="look-item"><input type="checkbox" checked data-look="' + id + '">' +
      '<span class="n" aria-hidden="true">' + ar(i + 1) + '</span>' +
      '<span class="look-thumb">' + art(c.hex, p.cat, { trim: p.trim }) + '</span>' +
      '<div><b>' + esc(p.name) + '</b><small>' + c.name + ' · ' + priceHtml(p) + '</small></div></label>' +
      (p.cat === 'abaya' ? '<div style="margin:8px 0 0">' + sizeSelect('look-' + id, 'look-size') + '</div>' : '') + '</li>';
  }).join('');
  $$('.look-size').forEach(function (s) { s.style.cssText = 'width:100%;min-height:44px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);padding:0 10px;color:var(--ink);font:inherit'; });

  $('#addLook').addEventListener('click', function () {
    var picked = $$('[data-look]:checked');
    if (!picked.length) { toast('اختاري قطعة واحدة على الأقل'); return; }
    for (var i = 0; i < picked.length; i++) {
      var p = byId(+picked[i].dataset.look);
      if (p.cat === 'abaya' && !$('#size-look-' + p.id).value) { $('#size-look-' + p.id).focus(); toast('اختاري مقاس العباءة أولاً'); return; }
    }
    picked.forEach(function (x) {
      var p = byId(+x.dataset.look);
      addToCart(p.id, p.colors[0], p.cat === 'abaya' ? $('#size-look-' + p.id).value : '', 1);
    });
    toast('أُضيفت ' + ar(picked.length) + ' قطع إلى السلة');
  });

  /* ===== دليل المقاسات ===== */
  var ROWS = SIZES.map(function (s, i) { return { from: 145 + i * 5, to: 149 + i * 5 + (i === SIZES.length - 1 ? 6 : 0), size: s }; });
  $('#sizeTable').innerHTML = ROWS.map(function (r) {
    return '<tr data-size="' + r.size + '"><td>' + ar(r.from) + '–' + ar(r.to) + '</td><td>' + ar(r.size) + '</td></tr>';
  }).join('');
  function suggest(h) { var i = Math.min(SIZES.length - 1, Math.max(0, Math.floor((h - 145) / 5))); return SIZES[i]; }

  $('#sizeForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#height'), h = parseInt(String(input.value).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }), 10), out = $('#sizeResult');
    if (!h || h < 130 || h > 200) { out.textContent = 'اكتبي طولكِ بالسنتيمتر بين ١٣٠ و٢٠٠'; input.focus(); return; }
    var s = suggest(h);
    suggested = s; save('ruaa-size', s);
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
    if (!em.checkValidity()) { toast('اكتبي بريداً إلكترونياً صحيحاً'); em.focus(); return; }
    em.value = '';
    toast('مؤقت: سيُربط الاشتراك بخدمة البريد لاحقاً');
  });

  /* ===== الوضع الداكن ===== */
  $('#themeBtn').addEventListener('click', function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem('ruaa-theme', root.dataset.theme);
    toast(dark ? 'الوضع الفاتح' : 'الوضع الداكن');
  });

  /* ===== القائمة على الجوال ===== */
  var nav = $('#mainNav'), menuBtn = $('#menuBtn');
  function setMenu(open) { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة'); }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!drawer.hidden) closeCart();
    else if (nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ===== الهيدر والظهور ===== */
  var header = $('.site-header');
  addEventListener('scroll', function () { header.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else $$('.reveal').forEach(function (el) { el.classList.add('in'); });

  /* ===== تنبيه ===== */
  var tEl = $('#toast'), tTimer;
  function toast(msg) { tEl.textContent = msg; tEl.classList.add('show'); clearTimeout(tTimer); tTimer = setTimeout(function () { tEl.classList.remove('show'); }, 2600); }

  $('#year').textContent = ar(new Date().getFullYear()).replace(/٬/g, '');
  renderGrid(); renderCart(); updateBadges();
})();
