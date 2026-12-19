/* عبايات رؤى مترفة — المشترك بين الصفحات: البيانات، الرسومات المؤقتة، السلة، المفضلة، الوضع الداكن */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ===== إعدادات المتجر (مؤقت: تُعبّأ ببيانات المتجر الحقيقية) ===== */
  var STORE_WHATSAPP = ''; // مثال: '9665XXXXXXXX' بدون + أو أصفار بادئة

  var COLORS = [
    { id: 'black', name: 'أسود', hex: '#1F1B22' },
    { id: 'navy', name: 'كحلي', hex: '#2C3A55' },
    { id: 'plum', name: 'برقوقي غامق', hex: '#4A2A3A' },
    { id: 'wine', name: 'برقوقي نبيذي', hex: '#4A1220' },
    { id: 'mauve', name: 'موف فاتح', hex: '#B89BAA' },
    { id: 'rose', name: 'وردي ترابي', hex: '#C9A9A3' },
    { id: 'beige', name: 'بيج', hex: '#D8C3A5' },
    { id: 'olive', name: 'زيتي', hex: '#8E9C86' },
    { id: 'taupe', name: 'بني فاتح', hex: '#B49C84' },
    { id: 'slate', name: 'رمادي مزرق', hex: '#7E8FA0' },
    { id: 'blush', name: 'بيج وردي', hex: '#D9C3BA' },
    { id: 'sand', name: 'رملي بيج', hex: '#C9AE8E' },
    { id: 'ivory', name: 'عاجي فاتح', hex: '#E6DCCB' },
    { id: 'dune', name: 'رملي ذهبي غامق', hex: '#9A7552' },
    { id: 'gold', name: 'رملي ذهبي', hex: '#CDA070' },
    { id: 'clay', name: 'طيني فاتح', hex: '#C49A82' },
    { id: 'dustyrose', name: 'وردي مغبر', hex: '#CF9A96' },
    { id: 'sage', name: 'أخضر مريمي فاتح', hex: '#B7B697' },
    { id: 'emerald', name: 'أخضر زمردي غامق', hex: '#1F4A3B' },
    { id: 'maroon', name: 'عنابي', hex: '#5E1420' },
    { id: 'darkolive', name: 'زيتي غامق', hex: '#33321F' },
    { id: 'brown', name: 'بني', hex: '#5A3A2A' },
    { id: 'grey', name: 'رمادي', hex: '#7A7777' },
    { id: 'goldtone', name: 'ذهبي', hex: '#C9A85C' },
    { id: 'silver', name: 'فضي', hex: '#C3C6CA' }
  ];
  var CATS = { abaya: 'عبايات', tarha: 'طرح وشيلات', acc: 'إكسسوارات' };
  var SIZES = [50, 52, 54, 56, 58, 60, 62];

  // صور كل تصميم: الصور الأصلية للونه، وصور «محاكاة لون» (sim) لبقية ألوان صنفه
  function views(base) {
    return { front: 'assets/' + base + '-front.webp', back: 'assets/' + base + '-back.webp', side: 'assets/' + base + '-side.webp', detail: 'assets/' + base + '-detail.webp' };
  }
  // sims: الألوان التي نجحت محاكاتها فقط؛ بقية الألوان تُعرض بصور اللون الأصلي مع تنبيه
  function family(prefix, colors, sims) {
    var out = {};
    colors.forEach(function (c, i) {
      var v;
      if (i === 0) v = views(prefix);
      else if ((sims || []).indexOf(c) > -1) { v = views(prefix + '-in-' + c); v.sim = true; }
      else { v = views(prefix); v.orig = colors[0]; }
      out[c] = v;
    });
    return out;
  }
  // أسماء زوايا التصوير في معرض صفحة المنتج (الطرح والشيلات لها زوايا مختلفة عن العبايات)
  var VIEW_NAMES = { front: 'من الأمام', back: 'من الخلف', side: 'من الجانب', wrap: 'لفّة بتغطية الوجه', folded: 'مطويّة', detail: 'التفاصيل عن قرب' };
  function shots(base, keys) { var o = {}; keys.forEach(function (k) { o[k] = 'assets/' + base + '-' + k + '.webp'; }); return o; }
  // صور حقيقية لكل لون: prefix-<اللون>-<الزاوية>
  function own(prefix, colors, keys) { var out = {}; colors.forEach(function (c) { out[c] = shots(prefix + '-' + c, keys); }); return out; }
  // تصميم صُوِّر بلونه الأول فقط: بقية ألوان صنفه تُعرض بصورته الأصلية مع تنبيه
  function group(base, keys, colors) { var out = {}; colors.forEach(function (c, i) { var v = shots(base, keys); if (i) v.orig = colors[0]; out[c] = v; }); return out; }
  function design(o) { o.photos = family(o.prefix, o.colors, o.sims); delete o.prefix; delete o.sims; return o; }

  // منتجات تجريبية: الأسعار null حتى تُضاف الأسعار الحقيقية، والأوصاف والخامات مؤقتة
  var PRODUCTS = [
    // عبايات يومية عملية: كل تصميم بألوان الصنف الثلاثة (أسود، كحلي، بني فاتح)
    design({ id: 13, cat: 'abaya', name: 'عباءة الدوام', colors: ['black', 'navy', 'taupe'], prefix: 'daily-black', sims: ['navy'], price: null, tag: 'يومية',
      desc: 'عباءة عملية للدوام: كريب لا يتجعد، أزرار أمامية، كم عملي، وجيوب مخفية.', fabric: 'كريب لا يتجعد', fit: 'مستقيمة' }),
    design({ id: 14, cat: 'abaya', name: 'عباءة الجامعة', colors: ['navy', 'black', 'taupe'], prefix: 'daily-navy', sims: ['black'], price: null, tag: 'يومية',
      desc: 'كم بأستك خفيف لا يضايق، وجيب كبير يتسع للجوال، لساعات الجامعة الطويلة.', fabric: '‹نوع القماش›', fit: 'منسدلة' }),
    design({ id: 15, cat: 'abaya', name: 'عباءة المشاوير المفتوحة', colors: ['taupe', 'black', 'navy'], prefix: 'daily-taupe', sims: [], price: null, tag: 'يومية',
      desc: 'لفّة مفتوحة خفيفة تُلبس بسرعة، بطول عملي وقماش لا يحتاج كيّاً.', fabric: 'قماش لا يحتاج كيّاً', fit: 'مفتوحة' }),
    // مجموعة «ليل» الكلاسيكية: كلها أسود (لون واحد)
    { id: 1, cat: 'abaya', name: 'عباءة «ليل» حرير مطفي', colors: ['black'], price: null, tag: 'كلاسيكية', photos: views('layl-matte'),
      desc: 'حرير مطفي انسيابي بكم واسع، بلا أي نقشة: فخامة هادئة.', fabric: 'حرير مطفي', fit: 'انسيابية بكم واسع' },
    { id: 16, cat: 'abaya', name: 'عباءة «ليل» المطرزة', colors: ['black'], price: null, tag: 'كلاسيكية', photos: views('layl-embroidered'),
      desc: 'ياقة صغيرة وأزرار مخفية، وتطريز أسود على أسود رقيق على طرف الكم.', fabric: '‹نوع القماش›', fit: 'بياقة صغيرة وأزرار مخفية' },
    { id: 17, cat: 'abaya', name: 'عباءة «ليل» بالكاب', colors: ['black'], price: null, tag: 'كلاسيكية', photos: views('layl-cape'),
      desc: 'طبقة شيفون خفيفة على الكتفين تنسدل من الخلف مثل الكاب القصير.', fabric: 'شيفون للطبقة العلوية، والأساس ‹نوع القماش›', fit: 'بطبقة كاب قصيرة' },
    // «سَحَر» كريب مطرز: ثلاثة تطريزات، كل تطريز بألوان الصنف الثلاثة
    design({ id: 2, cat: 'abaya', name: 'عباءة «سَحَر» الهلال والنجوم', colors: ['slate', 'black', 'blush'], prefix: 'sahar-slate', sims: ['black', 'blush'], price: null, trim: true, tag: 'سَحَر',
      desc: 'كريب مطرز بهلال ونجوم صغيرة فضية على الكم والحافة.', fabric: 'كريب', fit: 'منسدلة' }),
    design({ id: 18, cat: 'abaya', name: 'عباءة «سَحَر» موج الفجر', colors: ['black', 'slate', 'blush'], prefix: 'sahar-black', sims: [], price: null, trim: true, tag: 'سَحَر',
      desc: 'كريب بخطوط موجية ذهبية ووردية على الصدر والكم، مثل أول نور الفجر.', fabric: 'كريب', fit: 'منسدلة' }),
    design({ id: 19, cat: 'abaya', name: 'عباءة «سَحَر» الورود', colors: ['blush', 'slate', 'black'], prefix: 'sahar-blush', sims: [], price: null, trim: true, tag: 'سَحَر',
      desc: 'كريب بورود صغيرة بيضاء وذهبية متباعدة على الأكمام فقط.', fabric: 'كريب', fit: 'منسدلة' }),
    // «برقوق» للمناسبات: ثلاثة تصاميم، كل تصميم بدرجات البرقوقي الثلاث
    design({ id: 3, cat: 'abaya', name: 'عباءة «برقوق» ساتان بأغصان ذهبية', colors: ['plum', 'wine', 'mauve'], prefix: 'barq-satin', sims: ['wine'], price: null, trim: true, tag: 'مناسبات',
      desc: 'ساتان مطفي بتطريز ذهبي لأغصان رقيقة على الحافة الأمامية وطرف الكم الواسع.', fabric: 'ساتان مطفي', fit: 'واسعة بكم واسع' }),
    design({ id: 20, cat: 'abaya', name: 'عباءة «برقوق» المخملية', colors: ['wine', 'plum', 'mauve'], prefix: 'barq-velvet', sims: ['plum'], price: null, trim: true, tag: 'مناسبات',
      desc: 'مخمل بشريط كريستال رفيع جاهز مخيط على الياقة وطرف الكم، بلا تطريز يدوي معقد.', fabric: 'مخمل', fit: 'واسعة' }),
    design({ id: 21, cat: 'abaya', name: 'عباءة «برقوق» شيفون باللؤلؤ', colors: ['mauve', 'plum', 'wine'], prefix: 'barq-chiffon', sims: [], price: null, trim: true, tag: 'مناسبات',
      desc: 'شيفون بطبقتين ونقاط لؤلؤ متباعدة على الكتفين والأكمام فقط.', fabric: 'شيفون بطبقتين', fit: 'واسعة' }),
    // «رمل» بأكمام واسعة: ثلاثة تصاميم، كل تصميم بألوان الصنف الثلاثة
    design({ id: 4, cat: 'abaya', name: 'عباءة «رمل» الكثبان', colors: ['sand', 'ivory', 'dune'], prefix: 'raml-sand', sims: ['dune', 'ivory'], price: null, trim: true, tag: 'رمل',
      desc: 'أكمام واسعة بخطوط متموجة بنية وذهبية مثل كثبان الرمل على طرف الكم.', fabric: '‹نوع القماش›', fit: 'واسعة بأكمام واسعة' }),
    design({ id: 22, cat: 'abaya', name: 'عباءة «رمل» المثلثات', colors: ['ivory', 'sand', 'dune'], prefix: 'raml-ivory', sims: ['sand', 'dune'], price: null, trim: true, tag: 'رمل',
      desc: 'أكمام واسعة بنقشة مثلثات صحراوية بسيطة على الكم والحافة السفلية.', fabric: '‹نوع القماش›', fit: 'واسعة بأكمام واسعة' }),
    design({ id: 23, cat: 'abaya', name: 'عباءة «رمل» حبات الرمل', colors: ['dune', 'sand', 'ivory'], prefix: 'raml-dune', sims: ['sand'], price: null, trim: true, tag: 'رمل',
      desc: 'كم شيفون واسع بغرز كريمية متباعدة مثل حبات الرمل.', fabric: 'شيفون للأكمام، والأساس ‹نوع القماش›', fit: 'واسعة بأكمام شيفون' }),
    { id: 5, cat: 'abaya', name: 'عباءة «زيتون» كتان خفيف', colors: ['olive', 'beige'], price: null,
      desc: 'كتان خفيف يسمح بمرور الهواء، بلون زيتي هادئ لإطلالة طبيعية مريحة.', fabric: 'كتان', fit: 'مستقيمة' },
    { id: 6, cat: 'abaya', name: 'عباءة «ورد» بقصة الفراشة', colors: ['rose', 'plum'], price: null, tag: 'جديد',
      desc: 'قصّة الفراشة بحركة ناعمة عند المشي، بلون وردي ترابي يناسب المناسبات النهارية.', fabric: 'شيفون مبطّن', fit: 'فراشة' },
    // ===== طرح وشيلات (صور مولّدة من ألواح المجموعة) =====
    { id: 24, cat: 'tarha', name: 'شيلة «سَحَر وبرقوق» المطرزة على الطرف', colors: ['slate', 'plum', 'blush', 'emerald', 'navy'], price: null, tag: 'مطرزة',
      photos: own('shila-sb', ['slate', 'plum', 'blush', 'emerald', 'navy'], ['front', 'detail']),
      desc: 'شيلة بتطريز أغصان وزهور على طرفها، بالتصميم نفسه في خمسة ألوان: تطريز فضي على الرمادي المزرق والكحلي، وذهبي على البرقوقي والأخضر الزمردي، ووردي ذهبي على البيج الوردي.', fabric: '‹نوع القماش›' },
    { id: 25, cat: 'tarha', name: 'شيلة كريب سادة طويلة ملفوفة', colors: ['black', 'navy', 'taupe', 'maroon', 'darkolive', 'brown', 'grey'], price: null, tag: 'يومية',
      photos: { black: shots('shila-crepe-black', ['front', 'wrap']), navy: shots('shila-crepe-navy', ['front', 'wrap']), taupe: shots('shila-crepe-taupe', ['front']),
        maroon: shots('shila-crepe-maroon', ['wrap']), darkolive: shots('shila-crepe-darkolive', ['wrap']), brown: shots('shila-crepe-brown', ['wrap']), grey: shots('shila-crepe-grey', ['wrap']) },
      desc: 'شيلة كريب خفيفة سادة وطويلة، تُلف بأكثر من طريقة، منها لفّة تغطي الوجه كما في الصور. بسبعة ألوان أساسية تناسب العبايات اليومية وعباءة «ليل» الكلاسيكية.', fabric: 'كريب خفيف' },
    { id: 26, cat: 'tarha', name: 'طرحة كريب سادة', colors: ['black', 'navy', 'taupe'], price: null, tag: 'يومية',
      photos: own('tarha-crepe', ['black', 'navy', 'taupe'], ['front', 'folded']),
      desc: 'طرحة كريب خفيفة سادة بلا لمعة: الأسود للعبايات اليومية وعباءة «ليل»، والكحلي للعبايات السوداء والملونة، والبني الفاتح للإطلالات النهارية.', fabric: 'كريب خفيف' },
    { id: 27, cat: 'tarha', name: 'شيلة «رمل» بالتطريز المتموج', colors: ['sand', 'ivory', 'gold', 'clay', 'dustyrose', 'sage'], price: null, tag: 'رمل',
      photos: own('shila-rw', ['sand', 'ivory', 'gold', 'clay', 'dustyrose', 'sage'], ['front']),
      desc: 'شيلة بتطريز متموج على الطرف يشبه خطوط الكثبان، بالتصميم نفسه في ستة ألوان هادئة.', fabric: '‹نوع القماش›' },
    { id: 28, cat: 'tarha', name: 'شيلة «رمل» الخطوط المتموجة', colors: ['sand', 'ivory', 'gold'], price: null, tag: 'رمل',
      photos: group('shila-raml-wave', ['front', 'detail'], ['sand', 'ivory', 'gold']),
      desc: 'شيلة رملية بيج بتطريز خطوط متموجة بنية وذهبية على الطرف، تنسّق مع عباءة «رمل» الكثبان.', fabric: '‹نوع القماش›' },
    { id: 29, cat: 'tarha', name: 'شيلة «رمل» المثلثات', colors: ['ivory', 'sand', 'gold'], price: null, tag: 'رمل',
      photos: group('shila-raml-tri', ['front', 'detail'], ['ivory', 'sand', 'gold']),
      desc: 'شيلة عاجية بنقشة مثلثات صحراوية بسيطة على الطرف، تنسّق مع عباءة «رمل» المثلثات.', fabric: '‹نوع القماش›' },
    { id: 30, cat: 'tarha', name: 'شيلة «رمل» الغرز المتباعدة', colors: ['gold', 'sand', 'ivory'], price: null, tag: 'رمل',
      photos: group('shila-raml-stitch', ['front', 'detail'], ['gold', 'sand', 'ivory']),
      desc: 'شيلة بلون رملي ذهبي بغرز كريمية متباعدة على الطرف، تنسّق مع عباءة «رمل» حبات الرمل.', fabric: '‹نوع القماش›' },
    { id: 31, cat: 'tarha', name: 'طرحة «رمل» الخطوط المتموجة', colors: ['sand', 'ivory', 'gold'], price: null, tag: 'رمل',
      photos: group('tarha-raml-wave', ['front', 'detail'], ['sand', 'ivory', 'gold']),
      desc: 'طرحة رملية بيج بتطريز خطوط متموجة بنية وذهبية على الطرف، تنسّق مع عبايات «رمل» بالأكمام الواسعة.', fabric: '‹نوع القماش›' },
    { id: 32, cat: 'tarha', name: 'طرحة «رمل» المثلثات', colors: ['ivory', 'sand', 'gold'], price: null, tag: 'رمل',
      photos: group('tarha-raml-tri', ['front', 'detail'], ['ivory', 'sand', 'gold']),
      desc: 'طرحة عاجية بنقشة مثلثات صحراوية بسيطة على الطرف، تنسّق مع عبايات «رمل» بالأكمام الواسعة.', fabric: '‹نوع القماش›' },
    { id: 33, cat: 'tarha', name: 'طرحة «رمل» الغرز المتباعدة', colors: ['gold', 'sand', 'ivory'], price: null, tag: 'رمل',
      photos: group('tarha-raml-stitch', ['front', 'detail'], ['gold', 'sand', 'ivory']),
      desc: 'طرحة بلون رملي ذهبي بغرز كريمية متباعدة على الطرف، تنسّق مع عبايات «رمل» بالأكمام الواسعة.', fabric: '‹نوع القماش›' },
    { id: 34, cat: 'tarha', name: 'طرحة «سَحَر» الهلال والنجوم', colors: ['slate', 'plum', 'blush'], price: null, tag: 'مناسبات',
      photos: group('tarha-occ-moon', ['front', 'detail'], ['slate', 'plum', 'blush']),
      desc: 'طرحة رمادية مزرقة بتطريز هلال ونجوم صغيرة فضية على الطرف، تنسّق مع عباءة «سَحَر» الهلال والنجوم.', fabric: 'شيفون' },
    { id: 35, cat: 'tarha', name: 'طرحة «برقوق» بالأغصان الذهبية', colors: ['plum', 'slate', 'blush'], price: null, tag: 'مناسبات',
      photos: group('tarha-occ-gold', ['front', 'detail'], ['plum', 'slate', 'blush']),
      desc: 'طرحة برقوقية غامقة بتطريز ذهبي رقيق على الطرف، تنسّق مع عبايات «برقوق» للمناسبات.', fabric: 'شيفون' },
    { id: 36, cat: 'tarha', name: 'طرحة الورود الناعمة', colors: ['blush', 'slate', 'plum'], price: null, tag: 'مناسبات',
      photos: group('tarha-occ-rose', ['front', 'detail'], ['blush', 'slate', 'plum']),
      desc: 'طرحة بيج وردية بتطريز ورود صغيرة، تناسب العبايات بالألوان الفاتحة والهادئة.', fabric: 'شيفون' },
    // ===== دبابيس الطرح: كل دبوس منتج مستقل (أُزيلت من الصور أسهم المقاسات ووُحّدت الخلفية) =====
    { id: 37, cat: 'acc', name: 'دبوس «سلسلة الحلقات»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a01', ['front']) },
      desc: 'حلقات صغيرة مرصّعة تتدلى على طول الدبوس الذهبي.', fabric: '‹الخامة›' },
    { id: 38, cat: 'acc', name: 'دبوس «الكريستال الناعم»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a02', ['front']) },
      desc: 'دبوس ذهبي مرصّع بصف ناعم من الكريستال على الطرفين.', fabric: '‹الخامة›' },
    { id: 39, cat: 'acc', name: 'دبوس «فيونكة الزركون»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a03', ['front']) },
      desc: 'دبوس ذهبي تزيّنه فيونكة صغيرة من حجر الزركون اللامع.', fabric: '‹الخامة›' },
    { id: 40, cat: 'acc', name: 'دبوس «الحلقة المرصّعة»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a04', ['front']) },
      desc: 'رأس دائري مرصّع بالكريستال على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 41, cat: 'acc', name: 'دبوس «التاج»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a05', ['front']) },
      desc: 'رأس على شكل تاج صغير مرصّع، بلمسة ملكية على الطرحة.', fabric: '‹الخامة›' },
    { id: 42, cat: 'acc', name: 'دبوس «الحلقات الأربع»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a06', ['front']) },
      desc: 'أربع حلقات مرصّعة تتدلى على جانب الدبوس الذهبي.', fabric: '‹الخامة›' },
    { id: 43, cat: 'acc', name: 'دبوس «المرصّع بالكامل»', colors: ['silver'], price: null, tag: 'دبابيس', photos: { silver: shots('pin-a07', ['front']) },
      desc: 'دبوس فضي مرصّع بالكريستال على كامل إطاره.', fabric: '‹الخامة›' },
    { id: 44, cat: 'acc', name: 'دبوس «المعيّن المزدوج»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a08', ['front']) },
      desc: 'معيّنان متداخلان مرصّعان على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 45, cat: 'acc', name: 'دبوس «الحلقات الفضية»', colors: ['silver'], price: null, tag: 'دبابيس', photos: { silver: shots('pin-a09', ['front']) },
      desc: 'دبوس فضي بسلسلة حلقات مرصّعة متتابعة.', fabric: '‹الخامة›' },
    { id: 46, cat: 'acc', name: 'دبوس «القلبين»', colors: ['silver'], price: null, tag: 'دبابيس', photos: { silver: shots('pin-a10', ['front']) },
      desc: 'قلبان متداخلان مرصّعان على جانب الدبوس الفضي.', fabric: '‹الخامة›' },
    { id: 47, cat: 'acc', name: 'دبوس «النجمة»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a11', ['front']) },
      desc: 'رأس على شكل نجمة مرصّعة على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 48, cat: 'acc', name: 'دبوس «المعيّن»', colors: ['silver'], price: null, tag: 'دبابيس', photos: { silver: shots('pin-a12', ['front']) },
      desc: 'رأس معيّن مرصّع بالكريستال على دبوس فضي.', fabric: '‹الخامة›' },
    { id: 49, cat: 'acc', name: 'دبوس «الخط الكريستالي»', colors: ['silver'], price: null, tag: 'دبابيس', photos: { silver: shots('pin-a13', ['front']) },
      desc: 'دبوس فضي بخط واحد من الكريستال على طرفه.', fabric: '‹الخامة›' },
    { id: 50, cat: 'acc', name: 'دبوس «القلب»', colors: ['silver'], price: null, tag: 'دبابيس', photos: { silver: shots('pin-a14', ['front']) },
      desc: 'رأس على شكل قلب مرصّع على دبوس فضي.', fabric: '‹الخامة›' },
    { id: 51, cat: 'acc', name: 'دبوس «الحلقتين المتشابكتين»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a15', ['front']) },
      desc: 'حلقتان مرصّعتان متشابكتان على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 52, cat: 'acc', name: 'دبوس «الفيونكة المرصّعة»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a16', ['front']) },
      desc: 'فيونكة مرصّعة بالكريستال في منتصف الدبوس الذهبي.', fabric: '‹الخامة›' },
    { id: 53, cat: 'acc', name: 'دبوس «الشيفرون المزدوج»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a17', ['front']) },
      desc: 'شكلان متعرجان مرصّعان على جانب الدبوس الذهبي.', fabric: '‹الخامة›' },
    { id: 54, cat: 'acc', name: 'دبوس «الباقة الفضية»', colors: ['silver'], price: null, tag: 'دبابيس', photos: { silver: shots('pin-a19', ['front']) },
      desc: 'رأس على شكل باقة زهور مرصّعة مع حلقات متدلية.', fabric: '‹الخامة›' },
    { id: 55, cat: 'acc', name: 'دبوس «الزركون المربع»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-a20', ['front']) },
      desc: 'حجرا زركون مربعان على دبوس ذهبي مرصّع.', fabric: '‹الخامة›' },
    { id: 56, cat: 'acc', name: 'دبوس «الشريطة اللؤلؤية»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b01', ['front']) },
      desc: 'شريطة مرصّعة باللؤلؤ والكريستال على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 57, cat: 'acc', name: 'دبوس «العقدة اللؤلؤية»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b02', ['front']) },
      desc: 'عقدة مرصّعة يتوسطها صف من اللؤلؤ.', fabric: '‹الخامة›' },
    { id: 58, cat: 'acc', name: 'دبوس «الفراشة»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b03', ['front']) },
      desc: 'فراشة مرصّعة باللؤلؤ الصغير على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 59, cat: 'acc', name: 'دبوس «الشهاب»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b04', ['front']) },
      desc: 'نجمة مرصّعة بذيل من خطوط تنتهي بقطرات لؤلؤ.', fabric: '‹الخامة›' },
    { id: 60, cat: 'acc', name: 'دبوس «نبض القلب»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b05', ['front']) },
      desc: 'خط متعرج مثل نبض القلب، مرصّع باللؤلؤ والكريستال.', fabric: '‹الخامة›' },
    { id: 61, cat: 'acc', name: 'دبوس «الكاميليا»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b06', ['front']) },
      desc: 'زهرة كاميليا مرصّعة يتبعها صف من الكريستال.', fabric: '‹الخامة›' },
    { id: 62, cat: 'acc', name: 'دبوس «الكريستالة الدائرية»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b07', ['front']) },
      desc: 'كريستالة كبيرة في إطار دائري مرصّع.', fabric: '‹الخامة›' },
    { id: 63, cat: 'acc', name: 'دبوس «الريشة»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b08', ['front']) },
      desc: 'ريشة مرصّعة بالكريستال على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 64, cat: 'acc', name: 'دبوس «عقد اللؤلؤ»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b09', ['front']) },
      desc: 'صف من اللؤلؤ المتدرج الحجم على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 65, cat: 'acc', name: 'دبوس «النجمتين»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b10', ['front']) },
      desc: 'نجمتان لامعتان بين حبات اللؤلؤ.', fabric: '‹الخامة›' },
    { id: 66, cat: 'acc', name: 'دبوس «اللؤلؤ والزهرتين»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b11', ['front']) },
      desc: 'حبات لؤلؤ تتوسطها زهرتان مرصّعتان.', fabric: '‹الخامة›' },
    { id: 67, cat: 'acc', name: 'دبوس «الذهبي المرصّع»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b12', ['front']) },
      desc: 'دبوس ذهبي بإطار عريض مرصّع بالكامل.', fabric: '‹الخامة›' },
    { id: 68, cat: 'acc', name: 'دبوس «الطاووس»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b13', ['front']) },
      desc: 'طاووس صغير بذيل من القلوب المفرّغة.', fabric: '‹الخامة›' },
    { id: 69, cat: 'acc', name: 'دبوس «القلب والزهرة»', colors: ['goldtone'], price: null, tag: 'دبابيس', photos: { goldtone: shots('pin-b14', ['front']) },
      desc: 'قلب وزهرة من الكريستال على دبوس ذهبي.', fabric: '‹الخامة›' },
    { id: 11, cat: 'acc', name: 'بروش عباءة مطلي', colors: ['navy', 'plum'], price: null,
      desc: 'بروش بتصميم زهري يُثبَّت على الكتف أو الصدر ليمنح العباءة لمسة مميزة.', fabric: 'معدن مطلي ومينا' },
    { id: 12, cat: 'acc', name: 'أساور أكمام مطرزة', colors: ['olive', 'black'], price: null,
      desc: 'أساور قماشية تُلبس على الأكمام لتضبط طولها وتضيف تفصيلاً مطرزاً ناعماً.', fabric: 'قطن مطرز' }
  ];

  // دول التوصيل (مستلهم من التوسع الخليجي). العملة للعرض فقط حتى تُضاف الأسعار وأسعار الصرف الفعلية.
  var COUNTRIES = [
    { id: 'SA', name: 'السعودية', cur: 'ر.س', curName: 'ريال سعودي' },
    { id: 'AE', name: 'الإمارات', cur: 'د.إ', curName: 'درهم إماراتي' },
    { id: 'KW', name: 'الكويت', cur: 'د.ك', curName: 'دينار كويتي' },
    { id: 'QA', name: 'قطر', cur: 'ر.ق', curName: 'ريال قطري' },
    { id: 'BH', name: 'البحرين', cur: 'د.ب', curName: 'دينار بحريني' },
    { id: 'OM', name: 'عُمان', cur: 'ر.ع', curName: 'ريال عُماني' }
  ];
  var countryId = (function () { try { return localStorage.getItem('ruaa-country') || 'SA'; } catch (e) { return 'SA'; } })();
  function country() { return COUNTRIES.filter(function (c) { return c.id === countryId; })[0] || COUNTRIES[0]; }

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
  function priceHtml(p) { return p.price == null ? '<span class="ph">‹السعر› ' + country().cur + '</span>' : ar(p.price) + ' ' + country().cur; }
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

  function on(sel, ev, fn) { var el = typeof sel === 'string' ? $(sel) : sel; if (el) el.addEventListener(ev, fn); }

  /* ===== الحالة المحفوظة ===== */
  // تجاهل ما حُفظ سابقاً لمنتجات لم تعد في المتجر
  var cart = load('ruaa-cart', []).filter(function (l) { return byId(l.id); });
  var favs = load('ruaa-favs', []).filter(function (id) { return byId(id); });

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
    if (!box) return;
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

  on('#cartItems', 'click', function (e) {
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
    if (!cb || !wb) return;
    cb.hidden = !c; cb.textContent = ar(c);
    var bnc = $('#bnCount'); if (bnc) { bnc.hidden = !c; bnc.textContent = ar(c); }
    wb.hidden = !favs.length; wb.textContent = ar(favs.length);
    $('#cartBtn').setAttribute('aria-label', 'السلة، ' + ar(c) + ' منتجات');
    $('#wishBtn').setAttribute('aria-label', 'المفضلة، ' + ar(favs.length) + ' منتجات');
    var b = which === 'cart' ? cb : which === 'wish' ? wb : null;
    if (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  }

  var drawer = $('#cart'), overlay = $('#overlay');
  var outside = $$('main, .site-header, .site-footer, .announce, .buybar');
  var cartOpener = null;
  function openCart() {
    cartOpener = document.activeElement && document.activeElement !== document.body ? document.activeElement : $('#cartBtn');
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
    if (keepFocus !== true) (cartOpener && cartOpener.isConnected ? cartOpener : $('#cartBtn')).focus();
  }
  on('#cartBtn', 'click', openCart);
  on('#closeCart', 'click', closeCart);
  on(overlay, 'click', function () { if (drawer && !drawer.hidden) closeCart(); });
  on(drawer, 'keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('button, a[href], select, input', drawer).filter(function (x) { return !x.disabled && x.offsetParent && x.tabIndex !== -1; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  on('#checkout', 'click', function () {
    if (!cart.length) { toast('السلة فارغة'); return; }
    location.href = 'checkout.html';
  });

  /* ===== الوضع الداكن ===== */
  on('#themeBtn', 'click', function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem('ruaa-theme', root.dataset.theme);
    toast(dark ? 'الوضع الفاتح' : 'الوضع الداكن');
  });

  /* ===== القائمة على الجوال ===== */
  var nav = $('#mainNav'), menuBtn = $('#menuBtn');
  function setMenu(open) { if (!nav) return; nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة'); }
  on(menuBtn, 'click', function () { setMenu(!nav.classList.contains('open')); });
  on(nav, 'click', function (e) { if (e.target.closest('a')) setMenu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (drawer && !drawer.hidden) closeCart();
    else if (nav && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });


  /* ===== نافذة منبثقة عامة (البحث، المكافآت) ===== */
  var openModal = null;
  function modal(el, opener, first) {
    el.hidden = false; if (overlay) overlay.hidden = false;
    outside.forEach(function (x) { x.inert = true; });
    document.body.style.overflow = 'hidden';
    openModal = { el: el, opener: opener };
    if (opener) opener.setAttribute('aria-expanded', 'true');
    (first || el.querySelector('button, input, a[href]')).focus();
  }
  function closeModal() {
    if (!openModal) return;
    var m = openModal; openModal = null;
    m.el.hidden = true; if (overlay) overlay.hidden = true;
    outside.forEach(function (x) { x.inert = false; });
    document.body.style.overflow = '';
    if (m.opener) { m.opener.setAttribute('aria-expanded', 'false'); m.opener.focus(); }
  }
  function trap(el) {
    el.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = $$('button, a[href], input, select', el).filter(function (x) { return !x.disabled && x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }
  if (overlay) overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openModal) closeModal(); });

  /* ===== شريط الإعلانات المتحرك ===== */
  var ticker = $('#ticker'), tickTimer;
  function renderTicker() {
    if (!ticker) return;
    var c = country();
    var msgs = [
      'التوصيل إلى ' + c.name + ' خلال <span class="ph">‹المدة›</span>',
      'شحن مجاني للطلبات فوق <span class="ph">‹المبلغ› ' + c.cur + '</span>',
      'اكسبي مكافآت مع كل طلب في <a href="#" data-rewards>برنامج المكافآت</a>',
      'تشكيلة رمضان والعيد ١٤٤٨ قريباً'
    ];
    ticker.innerHTML = msgs.map(function (m, i) { return '<p' + (i ? ' aria-hidden="true"' : ' class="is-on"') + '>' + m + '</p>'; }).join('');
    clearInterval(tickTimer);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var i = 0, paused = false;
    ticker.onmouseenter = ticker.onfocusin = function () { paused = true; };
    ticker.onmouseleave = ticker.onfocusout = function () { paused = false; };
    tickTimer = setInterval(function () {
      if (paused) return;
      var ps = $$('p', ticker); ps[i].classList.remove('is-on'); ps[i].setAttribute('aria-hidden', 'true');
      i = (i + 1) % ps.length; ps[i].classList.add('is-on'); ps[i].removeAttribute('aria-hidden');
    }, 4500);
  }

  /* ===== بلد التوصيل ===== */
  var cs = $('#countrySel');
  if (cs) {
    cs.innerHTML = COUNTRIES.map(function (c) { return '<option value="' + c.id + '"' + (c.id === countryId ? ' selected' : '') + '>' + c.name + ' · ' + c.cur + '</option>'; }).join('');
    cs.addEventListener('change', function () {
      countryId = cs.value; try { localStorage.setItem('ruaa-country', countryId); } catch (e) {}
      renderTicker(); renderCart();
      document.dispatchEvent(new CustomEvent('ruaa:country'));
      toast('التوصيل إلى ' + country().name + '، والأسعار بـ' + country().curName);
    });
  }
  renderTicker();

  /* ===== البحث السريع ===== */
  var SUGGEST = ['عباءة مطرزة', 'كحلي', 'طرحة شيفون', 'كتان', 'دبوس'];
  var search = document.createElement('div');
  search.className = 'search-dlg'; search.id = 'searchDlg'; search.hidden = true;
  search.setAttribute('role', 'dialog'); search.setAttribute('aria-modal', 'true'); search.setAttribute('aria-label', 'البحث في المتجر');
  search.innerHTML =
    '<div class="container search-inner">' +
      '<form class="search-form" role="search" id="searchForm">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>' +
        '<label class="sr-only" for="searchInput">ابحثي عن منتج</label>' +
        '<input id="searchInput" type="search" placeholder="ابحثي عن عباءة، لون، أو خامة…" autocomplete="off" aria-controls="searchResults">' +
        '<button type="button" class="icon-btn" id="searchClose" aria-label="إغلاق البحث"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '</form>' +
      '<div class="search-suggest" id="searchSuggest"><p class="muted small">اقتراحات للبحث</p><div class="chips">' +
        SUGGEST.map(function (t) { return '<button type="button" class="chip" data-q="' + t + '">' + t + '</button>'; }).join('') + '</div></div>' +
      '<p class="sr-only" aria-live="polite" id="searchLive"></p>' +
      '<ul class="search-results" id="searchResults"></ul>' +
    '</div>';
  document.body.appendChild(search); trap(search);

  function norm(t) { return String(t).replace(/[«»ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase(); }
  function runSearch(q) {
    var words = norm(q).split(/\s+/).filter(Boolean);
    var res = !words.length ? [] : PRODUCTS.filter(function (p) {
      var hay = norm([p.name, CATS[p.cat], p.fabric, p.fit || '', p.colors.map(function (c) { return colorOf(c).name; }).join(' ')].join(' '));
      return words.every(function (w) { return hay.indexOf(w) > -1 || (w.length > 3 && hay.indexOf(w.slice(0, -1)) > -1); });
    });
    $('#searchSuggest').hidden = !!words.length;
    $('#searchResults').innerHTML = !words.length ? '' : res.length ? res.map(function (p) {
      var col = p.colors.filter(function (c) { return words.some(function (w) { return norm(colorOf(c).name).indexOf(w) > -1; }); })[0] || p.colors[0];
      return '<li><a href="' + link(p, col) + '"><span class="sr-thumb">' + art(colorOf(col).hex, p.cat, { trim: p.trim }) + '</span>' +
        '<span class="sr-name"><b>' + esc(p.name) + '</b><small>' + CATS[p.cat] + ' · ' + p.colors.map(function (c) { return colorOf(c).name; }).join('، ') + '</small></span></a></li>';
    }).join('') : '<li class="sr-empty">لا نتائج لـ«' + esc(q) + '». جرّبي كلمة أخرى أو تصفحي <a href="index.html#shop">كل المنتجات</a>.</li>';
    $('#searchLive').textContent = words.length ? 'عدد النتائج: ' + ar(res.length) : '';
  }
  $('#searchInput').addEventListener('input', function () { runSearch(this.value); });
  $('#searchForm').addEventListener('submit', function (e) { e.preventDefault(); var a = $('#searchResults a'); if (a) location.href = a.href; });
  $('#searchSuggest').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (!b) return; $('#searchInput').value = b.dataset.q; runSearch(b.dataset.q); $('#searchInput').focus(); });
  $('#searchClose').addEventListener('click', closeModal);
  function openSearch(opener) { modal(search, opener, $('#searchInput')); }
  on('#searchBtn', 'click', function () { openSearch(this); });

  /* ===== برنامج المكافآت (مستلهم من برامج الولاء) ===== */
  var rewards = document.createElement('aside');
  rewards.className = 'drawer rewards'; rewards.id = 'rewards'; rewards.hidden = true;
  rewards.setAttribute('role', 'dialog'); rewards.setAttribute('aria-modal', 'true'); rewards.setAttribute('aria-labelledby', 'rwTitle');
  rewards.innerHTML =
    '<div class="drawer-head"><h2 id="rwTitle">مكافآت رؤى</h2>' +
      '<button class="icon-btn" id="rwClose" aria-label="إغلاق المكافآت"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="drawer-body rw-body">' +
      '<div class="rw-hero"><p class="eyebrow">شكراً لأنكِ معنا</p><p class="rw-lead">كل طلب يرجع لكِ رصيداً في محفظتكِ، تستخدمينه في طلبكِ القادم.</p>' +
        '<div class="rw-balance"><span>رصيد محفظتكِ</span><b><span class="ph">يظهر بعد تسجيل الدخول</span></b></div></div>' +
      '<h3 class="rw-h">ثلاث طرق لتكسبي</h3>' +
      '<ol class="rw-ways">' +
        '<li><span class="rw-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></span><div><b>تسوّقي</b><p>كاش باك <span class="ph">‹النسبة أو المبلغ›</span> يُضاف لمحفظتكِ بعد استلام الطلب.</p></div></li>' +
        '<li><span class="rw-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2.2 1-4 3.5-4S22 17.8 22 20"/></svg></span><div><b>شاركي كودكِ</b><p>صديقتكِ تحصل على <span class="ph">‹خصم›</span> في أول طلب، وأنتِ <span class="ph">‹مكافأة›</span> بعد استلامها.</p></div></li>' +
        '<li><span class="rw-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg></span><div><b>شاركي إطلالتكِ</b><p>صورة أو مقطع بعباءتكِ، بإذنكِ ننشره، ونهديكِ <span class="ph">‹مكافأة›</span>.</p></div></li>' +
      '</ol>' +
      '<div class="rw-code"><span>كود الإحالة</span><b dir="ltr">RUAA-<span class="ph">‹كودكِ›</span></b><button class="btn btn-ghost" type="button" id="rwCopy">نسخ</button></div>' +
      '<p class="tiny muted"><span class="ph">مؤقت</span> شروط البرنامج (الصلاحية، وعدم الجمع مع العروض) تُكتب في صفحة مستقلة قبل الإطلاق.</p>' +
    '</div>' +
    '<div class="drawer-foot"><button class="btn btn-primary btn-block" id="rwJoin">انضمي للبرنامج</button></div>';
  document.body.appendChild(rewards); trap(rewards);
  $('#rwClose').addEventListener('click', closeModal);
  $('#rwJoin').addEventListener('click', function () { toast('مؤقت: التسجيل يتفعّل عند ربط المتجر بمنصة البيع'); });
  $('#rwCopy').addEventListener('click', function () { toast('مؤقت: يظهر كودكِ الخاص بعد تسجيل الدخول'); });
  function openRewards(opener) { modal(rewards, opener); }
  document.addEventListener('click', function (e) { var r = e.target.closest('[data-rewards]'); if (r) { e.preventDefault(); openRewards(r); } });

  var isCheckout = document.body.classList.contains('co-page');
  if (!isCheckout) {
    var fab = document.createElement('button');
    fab.className = 'rw-fab'; fab.type = 'button'; fab.setAttribute('data-rewards', ''); fab.setAttribute('aria-haspopup', 'dialog');
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13"/><path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3.5-2-5 1"/></svg><span>المكافآت</span>';
    document.body.appendChild(fab);

    /* ===== شريط التنقل السفلي على الجوال ===== */
    var here = location.pathname.split('/').pop() || 'index.html';
    var bn = document.createElement('nav');
    bn.className = 'bottom-nav'; bn.setAttribute('aria-label', 'التنقل السريع');
    bn.innerHTML =
      '<a href="index.html"' + (here === 'index.html' ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg><span>الرئيسية</span></a>' +
      '<button type="button" data-bn="search" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><span>بحث</span></button>' +
      '<button type="button" data-rewards aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13"/></svg><span>المكافآت</span></button>' +
      '<button type="button" data-bn="wish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg><span>المفضلة</span></button>' +
      '<button type="button" data-bn="cart" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>السلة</span><i class="badge" id="bnCount" hidden></i></button>';
    document.body.appendChild(bn);
    bn.addEventListener('click', function (e) {
      var b = e.target.closest('[data-bn]'); if (!b) return;
      if (b.dataset.bn === 'search') openSearch(b);
      if (b.dataset.bn === 'wish') $('#wishBtn').click();
      if (b.dataset.bn === 'cart') openCart();
    });
    outside.push(bn, fab);
  }

  /* ===== الهيدر والظهور عند التمرير ===== */
  var header = $('.site-header');
  if (header) addEventListener('scroll', function () { header.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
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

  function media(p, color, opts) {
    opts = opts || {};
    var view = opts.view || 'front';
    var set = p.photos ? (p.photos[color] || (color === p.colors[0] && p.photos.front ? p.photos : null)) : null;
    var src = set ? (set[view] || (opts.strict ? null : set.front || set.wrap || set.folded || set.detail)) : (color === p.colors[0] && view === 'front' ? p.img : null);
    // نسختان من كل صورة: صغيرة (600px) للبطاقات، وكبيرة مكبّرة بالذكاء الاصطناعي للمعرض
    if (src) return '<img class="p-photo" src="' + src.replace('.webp', '-sm.webp') + '" srcset="' + src.replace('.webp', '-sm.webp') + ' 600w, ' + src + ' 1150w" sizes="' + (opts.sizes || '(max-width: 820px) 50vw, 25vw') + '" alt="" loading="lazy" decoding="async">' +
      (set && set.sim ? '<span class="ph sim-ph">محاكاة لون</span>' : set && set.orig ? '<span class="ph sim-ph">الصورة باللون الأصلي</span>' : '');
    return art(colorOf(color).hex, p.cat, { trim: p.trim, view: opts.view });
  }

  window.R = {
    COLORS: COLORS, CATS: CATS, VIEW_NAMES: VIEW_NAMES, SIZES: SIZES, PRODUCTS: PRODUCTS,
    $: $, $$: $$, byId: byId, colorOf: colorOf, ar: ar, esc: esc, load: load, save: save, link: link,
    priceHtml: priceHtml, suggest: suggest, toEn: toEn, art: art, media: media, toast: toast,
    STORE_WHATSAPP: STORE_WHATSAPP, COUNTRIES: COUNTRIES, country: country, openRewards: openRewards, cart: function () { return cart; }, clearCart: function () { cart = []; save('ruaa-cart', cart); updateBadges(); },
    favs: favs, isFav: isFav, toggleFav: toggleFav, addToCart: addToCart, openCart: openCart, observeReveal: observeReveal
  };
})();
