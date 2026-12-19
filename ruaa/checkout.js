/* عبايات مطرف — صفحة إتمام الطلب (يعتمد على core.js) */
(function () {
  'use strict';
  var R = window.R, $ = R.$, $$ = R.$$, ar = R.ar, esc = R.esc;

  var CITIES = ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام', 'الخبر', 'الظهران', 'القطيف', 'الجبيل', 'الأحساء',
    'الطائف', 'تبوك', 'بريدة', 'عنيزة', 'حائل', 'أبها', 'خميس مشيط', 'جازان', 'نجران', 'الباحة', 'ينبع', 'سكاكا', 'عرعر', 'حفر الباطن'];
  var PHONES = {
    SA: { code: '966', len: 9, start: /^5/, ex: '05XXXXXXXX' }, AE: { code: '971', len: 9, start: /^5/, ex: '05XXXXXXXX' },
    KW: { code: '965', len: 8, start: /^[569]/, ex: '5XXXXXXX' }, QA: { code: '974', len: 8, start: /^[3567]/, ex: '3XXXXXXX' },
    BH: { code: '973', len: 8, start: /^[36]/, ex: '3XXXXXXX' }, OM: { code: '968', len: 8, start: /^[79]/, ex: '9XXXXXXX' }
  };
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
      '<span class="sum-name"><b>' + esc(p.name) + '</b><small>' + c.name + (l.size ? ' · مقاس ' + ar(l.size) : '') + R.logoText(l) + ' · الكمية ' + ar(l.qty) + '</small></span>' +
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

  /* ===== الدولة ===== */
  var cSel = $('#fCountry');
  cSel.innerHTML = R.COUNTRIES.map(function (c) { return '<option value="' + c.id + '"' + (c.id === R.country().id ? ' selected' : '') + '>' + c.name + '</option>'; }).join('');
  function isSA() { return cSel.value === 'SA'; }

  /* ===== المدن ===== */
  $('#fCity').innerHTML += CITIES.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '<option value="other">مدينة أخرى</option>';
  var other = document.createElement('div');
  other.className = 'field'; other.hidden = true;
  other.innerHTML = '<label for="fCityOther">المدينة</label><input id="fCityOther" name="cityOther" aria-describedby="fCityOther-err"><p class="f-err" id="fCityOther-err"></p>';
  $('#fCity').closest('.field-row').after(other);
  $('#fCity').addEventListener('change', function () { other.hidden = this.value !== 'other'; if (!other.hidden) $('#fCityOther').focus(); });
  function syncCountry() {
    var sa = isSA(), ph = PHONES[cSel.value];
    $('#fCity').closest('.field').hidden = !sa;
    $('#shortField').hidden = !sa;
    other.hidden = sa && $('#fCity').value !== 'other';
    $('#fPhone').placeholder = ph.ex;
    $('#fPhone-hint').textContent = (sa ? '' : 'رقم جوال في ' + R.COUNTRIES.filter(function (c) { return c.id === cSel.value; })[0].name + '، بمفتاح +' + ph.code + ' أو بدونه. ') + 'نتواصل معكِ عليه لتأكيد الطلب والتوصيل.';
    ['fCity', 'fCityOther', 'fShort', 'fPhone'].forEach(function (id) {
      var el = $('#' + id); el.removeAttribute('aria-invalid');
      (el.closest('.field')).classList.remove('invalid'); $('#' + id + '-err').textContent = '';
    });
    if (tried) { RULES.forEach(check); renderErrors(); }
  }
  cSel.addEventListener('change', syncCountry);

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
    var ph = PHONES[cSel.value], d = digits(v).replace(/^\+/, '').replace(/^00/, '');
    if (d.indexOf(ph.code) === 0 && d.length === ph.code.length + ph.len) d = d.slice(ph.code.length);
    if (d.length === ph.len + 1 && d[0] === '0') d = d.slice(1);
    if (d.length !== ph.len || !ph.start.test(d)) return null;
    return cSel.value === 'SA' ? '0' + d : '+' + ph.code + ' ' + d;
  }
  var RULES = [
    { id: 'fName', test: function (v) { return v.trim().length >= 3; }, msg: 'اكتبي اسمكِ الكامل.' },
    { id: 'fPhone', test: function (v) { return !!normPhone(v); }, get msg() { return isSA() ? 'اكتبي رقم جوال سعودي صحيح يبدأ بـ 05 ومكوّن من ١٠ أرقام.' : 'اكتبي رقم جوال صحيح للدولة المختارة، مثل ' + PHONES[cSel.value].ex + '.'; } },
    { id: 'fEmail', test: function (v, el) { return !v || el.checkValidity(); }, msg: 'صيغة البريد غير صحيحة، أو اتركيه فارغاً.' },
    { id: 'fCity', test: function (v) { return !isSA() || !!v; }, msg: 'اختاري المدينة.' },
    { id: 'fCityOther', test: function (v) { return (isSA() && $('#fCity').value !== 'other') || v.trim().length >= 2; }, msg: 'اكتبي اسم المدينة.' },
    { id: 'fDistrict', test: function (v) { return v.trim().length >= 2; }, msg: 'اكتبي اسم الحي.' },
    { id: 'fStreet', test: function (v) { return v.trim().length >= 3; }, msg: 'اكتبي الشارع ورقم المبنى.' },
    { id: 'fShort', test: function (v) { return !isSA() || !v || /^[A-Za-z]{4}\d{4}$/.test(digits(v)); }, msg: 'العنوان المختصر ٤ حروف إنجليزية ثم ٤ أرقام، مثل ABCD1234.' },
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
  $('#fPhone').addEventListener('blur', function () { var n = normPhone(this.value); if (n) this.value = n; });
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

  syncCountry();

  /* ===== تأكيد الطلب ===== */
  var order;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    tried = true;
    RULES.forEach(check);
    var bad = renderErrors();
    if (bad.length) { $('#errSummary').focus(); return; }

    var f = form.elements;
    var city = isSA() && f.city.value !== 'other' ? f.city.value : f.cityOther.value.trim();
    var cName = R.COUNTRIES.filter(function (c) { return c.id === cSel.value; })[0].name;
    order = {
      ref: 'RM-' + Date.now().toString(36).toUpperCase().slice(-6),
      name: f.name.value.trim(), phone: normPhone(f.phone.value), email: f.email.value.trim(),
      address: [cName, city, 'حي ' + f.district.value.trim(), f.street.value.trim(), isSA() ? f.short.value.trim() : ''].filter(Boolean).join('، '),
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
      return '• ' + p.name + ' — ' + R.colorOf(l.color).name + (l.size ? ' — مقاس ' + l.size : '') + R.logoText(l).replace(' · ', ' — ') + ' × ' + l.qty;
    }), ['', 'الاسم: ' + order.name, 'الجوال: ' + order.phone, order.email ? 'البريد: ' + order.email : null,
      'العنوان: ' + order.address, order.notes ? 'ملاحظات: ' + order.notes : null,
      'التوصيل: ' + order.ship, 'الدفع: ' + order.pay, order.gift ? 'هدية — نص البطاقة: ' + order.gift : null]).filter(function (x) { return x !== null; });
    if (!R.STORE_WHATSAPP) { R.toast('مؤقت: رقم واتساب المتجر لم يُضف بعد'); return; }
    window.open('https://wa.me/' + R.STORE_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
