/* عبايات رؤى مترفة — المشترك بين الصفحات: البيانات، الرسومات المؤقتة، السلة، المفضلة، الوضع الداكن */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ===== إعدادات المتجر (مؤقت: تُعبّأ ببيانات المتجر الحقيقية) ===== */
  var STORE_WHATSAPP = ''; // مثال: '9665XXXXXXXX' بدون + أو أصفار بادئة

  var COLORS = [
    { id: 'black', name: 'أسود', hex: '#1F1B22' },
    { id: 'navy', name: 'كحلي', hex: '#2C3A55' },
    { id: 'plum', name: 'برقوقي', hex: '#5B3A55' },
    { id: 'rose', name: 'وردي ترابي', hex: '#C9A9A3' },
    { id: 'beige', name: 'بيج', hex: '#D8C3A5' },
    { id: 'olive', name: 'زيتي', hex: '#8E9C86' }
  ];
  var CATS = { abaya: 'عبايات', tarha: 'طرح وشيلات', acc: 'إكسسوارات' };
  var SIZES = [50, 52, 54, 56, 58, 60, 62];

  // منتجات تجريبية: الأسعار null حتى تُضاف الأسعار الحقيقية، والأوصاف والخامات مؤقتة
  var PRODUCTS = [
    { id: 1, cat: 'abaya', name: 'عباءة «ليل» كلاسيكية', colors: ['black', 'navy'], price: null, tag: 'الأكثر طلباً',
      desc: 'قصّة مستقيمة كلاسيكية بخطوط نظيفة، تناسب الدوام والمشاوير اليومية وتبقى أنيقة طوال اليوم.', fabric: 'نِدا', fit: 'مستقيمة' },
    { id: 2, cat: 'abaya', name: 'عباءة «سَحَر» كريب مطرزة', colors: ['navy', 'black'], price: null, trim: true,
      desc: 'كريب منسدل بتطريز ذهبي رفيع على الأطراف والأكمام، لإطلالة مسائية هادئة.', fabric: 'كريب', fit: 'منسدلة' },
    { id: 3, cat: 'abaya', name: 'عباءة «برقوق» للمناسبات', colors: ['plum'], price: null, trim: true, tag: 'جديد',
      desc: 'لون برقوقي عميق وتطريز ناعم، صُممت لمناسبات العيد والزيارات العائلية.', fabric: 'كريب ثقيل', fit: 'واسعة' },
    { id: 4, cat: 'abaya', name: 'عباءة «رمل» بأكمام واسعة', colors: ['beige', 'rose'], price: null,
      desc: 'أكمام واسعة وقماش خفيف بلون رملي دافئ، مثالية للنهار والأجواء المعتدلة.', fabric: 'لينن مخلوط', fit: 'واسعة' },
    { id: 5, cat: 'abaya', name: 'عباءة «زيتون» كتان خفيف', colors: ['olive', 'beige'], price: null,
      desc: 'كتان خفيف يسمح بمرور الهواء، بلون زيتي هادئ لإطلالة طبيعية مريحة.', fabric: 'كتان', fit: 'مستقيمة' },
    { id: 6, cat: 'abaya', name: 'عباءة «ورد» بقصة الفراشة', colors: ['rose', 'plum'], price: null, tag: 'جديد',
      desc: 'قصّة الفراشة بحركة ناعمة عند المشي، بلون وردي ترابي يناسب المناسبات النهارية.', fabric: 'شيفون مبطّن', fit: 'فراشة' },
    { id: 7, cat: 'tarha', name: 'طرحة شيفون ناعمة', colors: ['beige', 'rose', 'navy'], price: null,
      desc: 'شيفون خفيف سهل اللف، بحواف نظيفة ولا يحتاج كيّاً كثيراً.', fabric: 'شيفون' },
    { id: 8, cat: 'tarha', name: 'شيلة كريب مطفي', colors: ['black', 'plum'], price: null,
      desc: 'كريب مطفي ثابت على الرأس، بملمس ناعم ولون عميق.', fabric: 'كريب' },
    { id: 9, cat: 'tarha', name: 'طرحة جيرسي يومية', colors: ['rose', 'olive', 'beige'], price: null,
      desc: 'جيرسي مرن ومريح للاستخدام اليومي، لا ينزلق ولا يحتاج دبابيس كثيرة.', fabric: 'جيرسي' },
    { id: 10, cat: 'acc', name: 'دبوس طرحة لؤلؤي', colors: ['beige'], price: null,
      desc: 'دبوس بلمسة لؤلؤية يثبّت الطرحة بأناقة دون أن يترك أثراً على القماش.', fabric: 'معدن مطلي ولؤلؤ صناعي' },
    { id: 11, cat: 'acc', name: 'بروش عباءة مطلي', colors: ['navy', 'plum'], price: null,
      desc: 'بروش بتصميم زهري يُثبَّت على الكتف أو الصدر ليمنح العباءة لمسة مميزة.', fabric: 'معدن مطلي ومينا' },
    { id: 12, cat: 'acc', name: 'أساور أكمام مطرزة', colors: ['olive', 'black'], price: null,
      desc: 'أساور قماشية تُلبس على الأكمام لتضبط طولها وتضيف تفصيلاً مطرزاً ناعماً.', fabric: 'قطن مطرز' }
  ];

  /* ===== أدوات ===== */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var colorOf = function (id) { return COLORS.filter(function (c) { return c.id === id; })[0]; };
  var ar = function (n) { return Number(n).toLocaleString('ar-SA', { useGrouping: false }); };
  var load = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function link(p, color) { return 'product.html?id=' + p.id + (color ? '&color=' + color : ''); }
  function priceHtml(p) { return p.price == null ? '<span class="ph">‹السعر›</span>' : ar(p.price) + ' ر.س'; }
  function suggest(h) { var i = Math.min(SIZES.length - 1, Math.max(0, Math.floor((h - 145) / 5))); return SIZES[i]; }
  function toEn(s) { return String(s).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }

  function mix(hex, to, t) {
    var a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    var r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
    var g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
    var bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }

  /* ===== رسومات مؤقتة بدل الصور =====
     opts.view: 'front' (افتراضي) | 'back' | 'detail' | 'fabric' */
  function art(hex, kind, opts) {
    opts = opts || {};
    var light = mix(hex, '#FFFFFF', 0.35), dark = mix(hex, '#000000', 0.25);
    var bg = opts.transparent ? '' : '<rect x="-200" y="-200" width="600" height="650" fill="' + mix(hex, '#F5EFE8', 0.8) + '"/>' +
      '<circle cx="100" cy="118" r="84" fill="' + mix(hex, '#FFFFFF', 0.72) + '"/>';
    var view = opts.view || 'front';
    var vb = '0 0 200 250';

    if (view === 'fabric') {
      var lines = '';
      for (var y = -40; y < 300; y += 14) lines += '<path d="M-20 ' + y + ' Q50 ' + (y + 10) + ' 100 ' + y + ' T220 ' + y + '" stroke="' + light + '" stroke-width="5" fill="none" opacity=".45"/>';
      return '<svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="200" height="250" fill="' + hex + '"/>' + lines +
        (opts.trim ? '<path d="M150 -10 L150 260" stroke="#C9A46A" stroke-width="6"/><path d="M162 -10 L162 260" stroke="#C9A46A" stroke-width="2"/>' : '') + '</svg>';
    }

    var head = '<path d="M100 22c-12 0-18 10-18 22 0 10 4 16 8 20h20c4-4 8-10 8-20 0-12-6-22-18-22Z" fill="' + dark + '"/>';
    var shadow = '<ellipse cx="100" cy="242" rx="58" ry="5" fill="#000" opacity=".08"/>';
    var shape;
    if (kind === 'tarha') {
      shape = shadow + '<path d="M78 40c-2 30-14 52-30 74 26 20 44 22 52 20 8 2 26 0 52-20-16-22-28-44-30-74-12-24-32-24-44 0Z" fill="' + hex + '"/>' +
        (view === 'back' ? '' : '<path d="M120 72c26 44 26 96 16 150h-14c6-54 4-100-14-128Z" fill="' + dark + '" opacity=".55"/>' +
        '<path d="M86 46c4-14 24-14 28 0 2 12-4 24-14 26-10-2-16-14-14-26Z" fill="' + light + '" opacity=".55"/>');
      if (view === 'detail') vb = '50 20 100 125';
    } else if (kind === 'acc') {
      var petals = '';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4 + (view === 'back' ? Math.PI / 8 : 0);
        petals += '<circle cx="' + (100 + Math.cos(a) * 34).toFixed(1) + '" cy="' + (120 + Math.sin(a) * 34).toFixed(1) + '" r="13" fill="' + light + '"/>';
      }
      shape = '<path d="M100 120 L100 214" stroke="' + dark + '" stroke-width="4" stroke-linecap="round"/>' + petals +
        '<circle cx="100" cy="120" r="26" fill="' + hex + '"/><circle cx="92" cy="112" r="7" fill="#fff" opacity=".6"/>';
      if (view === 'detail') vb = '55 75 90 112';
    } else {
      shape = shadow + head +
        '<path d="M84 62q16-6 32 0l16 8q10 4 14 20l16 60q2 6-4 8l-8 2-12-42 8 120q-46 8-92 0l8-120-12 42-8-2q-6-2-4-8l16-60q4-16 14-20Z" fill="' + hex + '"/>' +
        (view === 'back' ? '<path d="M84 64q16 10 32 0" stroke="' + light + '" stroke-width="1.5" fill="none" opacity=".6"/>'
          : '<path d="M100 66v172" stroke="' + light + '" stroke-width="1.5" opacity=".6"/>') +
        (opts.trim ? '<path d="M62 118l-8 118M138 118l8 118M146 152l-8-34M54 152l8-34" stroke="#C9A46A" stroke-width="3" stroke-linecap="round" opacity=".9"/>' : '');
      if (view === 'detail') vb = '110 80 70 88';
    }
    var align = opts.align || (view === 'detail' ? 'xMidYMid slice' : 'xMidYMax meet');
    return '<svg viewBox="' + vb + '" preserveAspectRatio="' + align + '" aria-hidden="true" focusable="false">' + bg + shape + '</svg>';
  }

  $$('[data-art]').forEach(function (el) {
    var inTile = el.classList.contains('tile-art');
    el.innerHTML = art(el.dataset.art, el.dataset.kind, { transparent: inTile, align: inTile ? 'xMinYMax meet' : 'xMidYMax meet', trim: el.classList.contains('art-1') });
  });

  /* ===== الحالة المحفوظة ===== */
  var cart = load('ruaa-cart', []);
  var favs = load('ruaa-favs', []);

  /* ===== التنبيه ===== */
  var tEl = $('#toast'), tTimer;
  function toast(msg) { tEl.textContent = msg; tEl.classList.add('show'); clearTimeout(tTimer); tTimer = setTimeout(function () { tEl.classList.remove('show'); }, 2600); }

  /* ===== المفضلة ===== */
  function isFav(id) { return favs.indexOf(id) > -1; }
  function toggleFav(id) {
    var i = favs.indexOf(id);
    if (i > -1) favs.splice(i, 1); else favs.push(id);
    save('ruaa-favs', favs); updateBadges('wish');
    toast(i === -1 ? 'أُضيف إلى المفضلة' : 'أُزيل من المفضلة');
    return i === -1;
  }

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
      box.innerHTML = '<div class="cart-empty"><p>سلتكِ فارغة حالياً.</p><a class="btn btn-ghost" href="index.html#shop" data-close>تصفحي المتجر</a></div>';
    } else {
      box.innerHTML = cart.map(function (l) {
        var p = byId(l.id), c = colorOf(l.color);
        return '<div class="line"><a class="line-thumb" href="' + link(p, l.color) + '" tabindex="-1" aria-hidden="true">' + art(c.hex, p.cat, { trim: p.trim }) + '</a>' +
          '<div class="line-info"><a href="' + link(p, l.color) + '"><b>' + esc(p.name) + '</b></a><small>' + c.name + (l.size ? ' · مقاس ' + ar(l.size) : '') + '</small>' +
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
  function lineOf(k) { return cart.filter(function (l) { return l.key === k; })[0]; }
  function removeLine(k) { cart = cart.filter(function (l) { return l.key !== k; }); }

  $('#cartItems').addEventListener('click', function (e) {
    var t = e.target, k;
    if (t.closest('[data-close]')) { closeCart(true); return; }
    if ((k = t.dataset.inc)) { lineOf(k).qty++; }
    else if ((k = t.dataset.dec)) { var l = lineOf(k); l.qty--; if (l.qty < 1) removeLine(k); }
    else if ((k = t.dataset.rm)) { removeLine(k); toast('حُذف المنتج من السلة'); }
    else return;
    save('ruaa-cart', cart); renderCart(); updateBadges('cart');
    var again = $('[data-' + (t.dataset.inc ? 'inc' : 'dec') + '="' + k + '"]');
    if (again) again.focus(); else $('#closeCart').focus();
  });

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

  var drawer = $('#cart'), overlay = $('#overlay');
  var outside = $$('main, .site-header, .site-footer, .announce, .buybar');
  function openCart() {
    renderCart();
    drawer.hidden = false; overlay.hidden = false;
    outside.forEach(function (el) { el.inert = true; });
    $('#cartBtn').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    $('#closeCart').focus();
  }
  function closeCart(keepFocus) {
    drawer.hidden = true; overlay.hidden = true;
    outside.forEach(function (el) { el.inert = false; });
    $('#cartBtn').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (keepFocus !== true) $('#cartBtn').focus();
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  drawer.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('button, a[href], select, input', drawer).filter(function (x) { return !x.disabled && x.offsetParent && x.tabIndex !== -1; });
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

  /* ===== الهيدر والظهور عند التمرير ===== */
  var header = $('.site-header');
  addEventListener('scroll', function () { header.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  function observeReveal(root) {
    var els = $$('.reveal:not(.in)', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }
  observeReveal();

  var yr = $('#year'); if (yr) yr.textContent = ar(new Date().getFullYear());
  renderCart(); updateBadges();

  window.R = {
    COLORS: COLORS, CATS: CATS, SIZES: SIZES, PRODUCTS: PRODUCTS,
    $: $, $$: $$, byId: byId, colorOf: colorOf, ar: ar, esc: esc, load: load, save: save, link: link,
    priceHtml: priceHtml, suggest: suggest, toEn: toEn, art: art, toast: toast,
    favs: favs, isFav: isFav, toggleFav: toggleFav, addToCart: addToCart, openCart: openCart, observeReveal: observeReveal
  };
})();
