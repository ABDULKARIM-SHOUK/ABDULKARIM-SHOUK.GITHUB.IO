/* عبايات رؤى مترفة — صفحة إتمام الطلب (يعتمد على core.js) */
(function () {
  'use strict';
  var R = window.R, $ = R.$, $$ = R.$$, ar = R.ar, esc = R.esc;

  var CITIES = ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام', 'الخبر', 'الظهران', 'القطيف', 'الجبيل', 'الأحساء',
    'الطائف', 'تبوك', 'بريدة', 'عنيزة', 'حائل', 'أبها', 'خميس مشيط', 'جازان', 'نجران', 'الباحة', 'ينبع', 'سكاكا', 'عرعر', 'حفر الباطن'];
  var SHIP = { standard: 'توصيل عادي', express: 'توصيل سريع' };
  var PAY = { card: 'بطاقة مدى أو ائتمانية', applepay: 'Apple Pay', bnpl: 'تقسيط الدفعات', cod: 'الدفع عند الاستلام' };

  var cart = R.cart().slice();
  if (!cart.length) { $('#coEmpty').hidden = false; return; }
  $('#coGrid').hidden = false;

  /* ===== ملخص الطلب ===== */
  var count = cart.reduce(function (s, l) { return s + l.qty; }, 0);
  var unknown = cart.some(function (l) { return R.byId(l.id).price == null; });
  var sub = cart.reduce(function (s, l) { return s + (R.byId(l.id).price || 0) * l.qty; }, 0);
  var money = function (n) { return unknown ? '<span class="ph">‹يُحدَّد›</span>' : ar(n) + ' ر.س'; };

  $('#sumCount').textContent = '(' + ar(count) + ' قطع)';
  $('#sumItems').innerHTML = cart.map(function (l) {
    var p = R.byId(l.id), c = R.colorOf(l.color);
    return '<li><span class="sum-thumb">' + R.art(c.hex, p.cat, { trim: p.trim }) + '<i>' + ar(l.qty) + '</i></span>' +
      '<span class="sum-name"><b>' + esc(p.name) + '</b><small>' + c.name + (l.size ? ' · مقاس ' + ar(l.size) : '') + ' · الكمية ' + ar(l.qty) + '</small></span>' +
      '<span class="sum-price">' + R.priceHtml(p) + '</span></li>';
  }).join('');
  $('#sumSub').innerHTML = money(sub);
  function updateShip() {
    var v = $('input[name="ship"]:checked').value;
    $('#sumShip').innerHTML = SHIP[v] + ' · <span class="ph">‹السعر›</span>';
  }
  updateShip();
  $('#sumTotal').innerHTML = '<span class="ph">‹يُحدَّد›</span>';
  $('#sumTotalTop').innerHTML = '<span class="ph">‹الإجمالي›</span>';
  $$('input[name="ship"]').forEach(function (r) { r.addEventListener('change', updateShip); });

  // الملخص مفتوح دائماً على الشاشات الكبيرة، ومطوي على الجوال
  var wide = matchMedia('(min-width: 900px)'), det = $('#sumDetails');
  function syncSummary() { det.open = wide.matches; }
  syncSummary();
  if (wide.addEventListener) wide.addEventListener('change', syncSummary);
  det.addEventListener('toggle', function () { if (wide.matches && !det.open) det.open = true; });

  $('#couponForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#coupon').value.trim();
    $('#couponMsg').innerHTML = v ? '<span class="ph">مؤقت</span> أكواد الخصم تُفعَّل عند ربط المتجر بمنصة البيع.' : 'اكتبي كود الخصم أولاً.';
  });

  /* ===== المدن ===== */
  $('#fCity').innerHTML += CITIES.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '<option value="other">مدينة أخرى</option>';
  var other = document.createElement('div');
  other.className = 'field'; other.hidden = true;
  other.innerHTML = '<label for="fCityOther">اسم المدينة</label><input id="fCityOther" name="cityOther" aria-describedby="fCityOther-err"><p class="f-err" id="fCityOther-err"></p>';
  $('#fCity').closest('.field-row').after(other);
  $('#fCity').addEventListener('change', function () { other.hidden = this.value !== 'other'; if (!other.hidden) $('#fCityOther').focus(); });

  /* ===== الهدية ===== */
  $('#fGift').addEventListener('change', function () {
    $('#giftBox').hidden = !this.checked; this.setAttribute('aria-expanded', this.checked);
    if (this.checked) $('#fGiftMsg').focus();
  });
  $('#fGiftMsg').addEventListener('input', function () { $('#giftCount').textContent = ar(this.value.length) + ' / ' + ar(150); });

  /* ===== التحقق ===== */
  var form = $('#coForm'), tried = false;
  function digits(s) { return R.toEn(s).replace(/[\s-]/g, ''); }
  function normPhone(v) {
    var d = digits(v).replace(/^\+/, '');
    if (/^9665\d{8}$/.test(d)) return '0' + d.slice(3);
    if (/^5\d{8}$/.test(d)) return '0' + d;
    return d;
  }
  var RULES = [
    { id: 'fName', test: function (v) { return v.trim().length >= 3; }, msg: 'اكتبي اسمكِ الكامل.' },
    { id: 'fPhone', test: function (v) { return /^05\d{8}$/.test(normPhone(v)); }, msg: 'اكتبي رقم جوال سعودي صحيح يبدأ بـ 05 ومكوّن من ١٠ أرقام.' },
    { id: 'fEmail', test: function (v, el) { return !v || el.checkValidity(); }, msg: 'صيغة البريد غير صحيحة، أو اتركيه فارغاً.' },
    { id: 'fCity', test: function (v) { return !!v; }, msg: 'اختاري المدينة.' },
    { id: 'fCityOther', test: function (v) { return $('#fCity').value !== 'other' || v.trim().length >= 2; }, msg: 'اكتبي اسم المدينة.' },
    { id: 'fDistrict', test: function (v) { return v.trim().length >= 2; }, msg: 'اكتبي اسم الحي.' },
    { id: 'fStreet', test: function (v) { return v.trim().length >= 3; }, msg: 'اكتبي الشارع ورقم المبنى.' },
    { id: 'fShort', test: function (v) { return !v || /^[A-Za-z]{4}\d{4}$/.test(digits(v)); }, msg: 'العنوان المختصر ٤ حروف إنجليزية ثم ٤ أرقام، مثل ABCD1234.' },
    { id: 'fTerms', test: function (v, el) { return el.checked; }, msg: 'يلزم الموافقة على الشروط والأحكام لإتمام الطلب.' }
  ];
  function check(rule) {
    var el = $('#' + rule.id), ok = rule.test(el.value, el);
    var err = $('#' + rule.id + '-err');
    el.setAttribute('aria-invalid', !ok);
    (el.closest('.field') || el.closest('.check')).classList.toggle('invalid', !ok);
    err.textContent = ok ? '' : rule.msg;
    return ok;
  }
  // إظهار الخطأ يحرّك ما تحته؛ لو حصل أثناء نقرة لضاعت النقرة. لذلك نؤجّل الفحص حتى تنتهي النقرة.
  var pointerDown = false, pending = [];
  document.addEventListener('pointerdown', function () { pointerDown = true; }, true);
  document.addEventListener('pointerup', function () {
    pointerDown = false;
    setTimeout(function () { var q = pending; pending = []; q.forEach(function (fn) { fn(); }); }, 0);
  }, true);
  RULES.forEach(function (r) {
    var el = $('#' + r.id);
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur', function () {
      var run = function () { if (tried || el.value) check(r); if (tried) renderErrors(); };
      if (pointerDown) pending.push(run); else run();
    });
  });
  $('#fPhone').addEventListener('blur', function () { var n = normPhone(this.value); if (/^05\d{8}$/.test(n)) this.value = n; });
  $('#fShort').addEventListener('input', function () { this.value = this.value.toUpperCase(); });

  function renderErrors() {
    var bad = RULES.filter(function (r) { return $('#' + r.id).getAttribute('aria-invalid') === 'true'; });
    $('#errSummary').hidden = !bad.length;
    $('#errList').innerHTML = bad.map(function (r) { return '<li><a href="#' + r.id + '">' + r.msg + '</a></li>'; }).join('');
    return bad;
  }
  $('#errList').addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    var el = $(a.getAttribute('href')); el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true });
  });

  /* ===== تأكيد الطلب ===== */
  var order;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    tried = true;
    RULES.forEach(check);
    var bad = renderErrors();
    if (bad.length) { $('#errSummary').focus(); return; }

    var f = form.elements;
    var city = f.city.value === 'other' ? f.cityOther.value.trim() : f.city.value;
    order = {
      ref: 'RM-' + Date.now().toString(36).toUpperCase().slice(-6),
      name: f.name.value.trim(), phone: normPhone(f.phone.value), email: f.email.value.trim(),
      address: [city, 'حي ' + f.district.value.trim(), f.street.value.trim(), f.short.value.trim()].filter(Boolean).join('، '),
      notes: f.notes.value.trim(), ship: SHIP[f.ship.value], pay: PAY[f.pay.value],
      gift: f.gift.checked ? (f.giftMsg.value.trim() || 'بدون نص') + (f.hidePrice.checked ? ' (إخفاء الأسعار)' : '') : '',
      items: cart
    };
    showDone();
  });

  function showDone() {
    $('#coGrid').hidden = true;
    var done = $('#coDone'); done.hidden = false;
    $('#stepInfo').classList.replace('cur', 'done'); $('#stepInfo').removeAttribute('aria-current');
    $('#stepDone').classList.add('cur'); $('#stepDone').setAttribute('aria-current', 'step');
    $('#doneName').textContent = order.name.split(' ')[0];
    $('#doneRef').textContent = order.ref;
    var rows = [['الجوال', order.phone], ['العنوان', order.address], ['التوصيل', order.ship], ['الدفع', order.pay],
      ['القطع', ar(count) + ' قطع']];
    if (order.gift) rows.push(['بطاقة الإهداء', order.gift]);
    $('#doneGrid').innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    R.clearCart();
    scrollTo(0, 0);
    done.focus();
  }

  $('#sendWa').addEventListener('click', function () {
    var lines = ['طلب جديد ' + order.ref, '', 'القطع:'].concat(order.items.map(function (l) {
      var p = R.byId(l.id);
      return '• ' + p.name + ' — ' + R.colorOf(l.color).name + (l.size ? ' — مقاس ' + l.size : '') + ' × ' + l.qty;
    }), ['', 'الاسم: ' + order.name, 'الجوال: ' + order.phone, order.email ? 'البريد: ' + order.email : null,
      'العنوان: ' + order.address, order.notes ? 'ملاحظات: ' + order.notes : null,
      'التوصيل: ' + order.ship, 'الدفع: ' + order.pay, order.gift ? 'هدية — نص البطاقة: ' + order.gift : null]).filter(function (x) { return x !== null; });
    if (!R.STORE_WHATSAPP) { R.toast('مؤقت: رقم واتساب المتجر لم يُضف بعد'); return; }
    window.open('https://wa.me/' + R.STORE_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
