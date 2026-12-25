/* ==========================================================
   عاشور — ستور ستاتيك (من غير سيرفر)
   السلة بتتحفظ في المتصفح، والطلب بيتبعت رسالة واتساب جاهزة.
   لتغيير رقم الواتساب: غيّر WA_NUMBER تحت (كود الدولة + الرقم، من غير +).
   ========================================================== */
(function () {
  'use strict';

  var WA_NUMBER = '201012521282';
  var CART_KEY = 'ashour_store_cart_v1';

  var PRODUCTS = [
    {
      id: 'tee-oversize', name: 'تيشيرت قطن أوفرسايز', cat: 'تيشيرتات', price: 349,
      imgs: ['images/tee-oversize-0.svg', 'images/tee-oversize-1.svg', 'images/tee-oversize-2.svg'], badge: 'الأكثر مبيعًا',
      desc: 'قطن ١٠٠٪ وزن ٢٤٠ جرام، قصّة واسعة ومريحة. بيتغسل في الغسالة وبيفضل على مقاسه.',
      colors: [{ n: 'أسود', h: '#1e1c1b' }, { n: 'أوف وايت', h: '#efe9e1' }, { n: 'بيج', h: '#cbbda6' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'tee-graphic', name: 'تيشيرت بجرافيك مطبوع', cat: 'تيشيرتات', price: 399,
      imgs: ['images/tee-graphic-0.svg', 'images/tee-graphic-1.svg', 'images/tee-graphic-2.svg'],
      desc: 'قطن ناعم بطبعة أمامية صغيرة. مناسب للّبس اليومي مع بنطلون أو شورت.',
      colors: [{ n: 'أوف وايت', h: '#efe9e1' }, { n: 'أسود', h: '#1e1c1b' }, { n: 'رمادي', h: '#8f8b86' }],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 'hoodie-black', name: 'هودي مبطن', cat: 'هوديز', price: 749,
      imgs: ['images/hoodie-black-0.svg', 'images/hoodie-black-1.svg', 'images/hoodie-black-2.svg'], badge: 'جديد',
      desc: 'قطن مبطن من الداخل، جيب أمامي ورباط. دافي من غير ما يبقى تقيل.',
      colors: [{ n: 'أسود', h: '#242526' }, { n: 'كحلي', h: '#26313f' }, { n: 'بيج', h: '#cbbda6' }],
      sizes: ['M', 'L', 'XL', 'XXL']
    },
    {
      id: 'hoodie-olive', name: 'هودي زيتي', cat: 'هوديز', price: 799,
      imgs: ['images/hoodie-olive-0.svg', 'images/hoodie-olive-1.svg'],
      desc: 'لون زيتي هادي وقصّة أوفرسايز خفيفة. بيتلبس لوحده أو تحت جاكيت.',
      colors: [{ n: 'زيتي', h: '#4a5340' }, { n: 'أسود', h: '#242526' }],
      sizes: ['M', 'L', 'XL']
    },
    {
      id: 'shirt-linen', name: 'قميص كتان', cat: 'قمصان', price: 599,
      imgs: ['images/shirt-linen-0.svg', 'images/shirt-linen-1.svg', 'images/shirt-linen-2.svg'],
      desc: 'كتان مخلوط بيتنفّس في الحر، أزرار كاملة وكولّي كلاسيك. مناسب للشغل والخروج.',
      colors: [{ n: 'بيج', h: '#cbbda6' }, { n: 'أبيض', h: '#f2ece5' }, { n: 'أزرق', h: '#7d93a6' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'pants-cargo', name: 'بنطلون كارجو', cat: 'بناطيل', price: 699,
      imgs: ['images/pants-cargo-0.svg', 'images/pants-cargo-1.svg', 'images/pants-cargo-2.svg'],
      desc: 'قماش متين، جيوب على الجنب، ومقاسات مريحة من الوسط. بيجي بطول عادي.',
      colors: [{ n: 'جراي', h: '#4b4a45' }, { n: 'بيج', h: '#cbbda6' }, { n: 'أسود', h: '#1e1c1b' }],
      sizes: ['30', '32', '34', '36', '38']
    },
    {
      id: 'shorts-cotton', name: 'شورت قطن', cat: 'بناطيل', price: 299,
      imgs: ['images/shorts-cotton-0.svg', 'images/shorts-cotton-1.svg', 'images/shorts-cotton-2.svg'],
      desc: 'شورت قصير من قطن سميك، برباط من الوسط. أساسي في الصيف.',
      colors: [{ n: 'بني', h: '#8a6a4f' }, { n: 'أسود', h: '#1e1c1b' }, { n: 'بيج', h: '#cbbda6' }],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 'jacket-tan', name: 'جاكيت خفيف', cat: 'جواكيت', price: 1099,
      imgs: ['images/jacket-tan-0.svg', 'images/jacket-tan-1.svg'],
      desc: 'جاكيت بسحاب، قماش خفيف ينفع للصبح والليل. جيوب على الجنب.',
      colors: [{ n: 'جملي', h: '#8a6642' }, { n: 'أسود', h: '#242526' }],
      sizes: ['M', 'L', 'XL', 'XXL']
    },
    {
      id: 'dress-terra', name: 'فستان صيفي', cat: 'فساتين', price: 899,
      imgs: ['images/dress-terra-0.svg', 'images/dress-terra-1.svg', 'images/dress-terra-2.svg'], badge: 'مميز',
      desc: 'فستان واسع من تحت، خفيف ومريح، بيتلبس بسنيكرز أو صندل.',
      colors: [{ n: 'طوبي', h: '#c4715c' }, { n: 'بيج', h: '#cbbda6' }, { n: 'أسود', h: '#1e1c1b' }],
      sizes: ['S', 'M', 'L']
    },
    {
      id: 'cap-orange', name: 'كاب قطن', cat: 'إكسسوارات', price: 199,
      imgs: ['images/cap-orange-0.svg', 'images/cap-orange-1.svg', 'images/cap-orange-2.svg'],
      desc: 'كاب بستة قطع ومقاس قابل للتظبيط من ورا.',
      colors: [{ n: 'برتقالي', h: '#d9481c' }, { n: 'أسود', h: '#1e1c1b' }, { n: 'بيج', h: '#cbbda6' }],
      sizes: ['مقاس واحد']
    }
  ];

  var CATS = ['الكل', 'تيشيرتات', 'هوديز', 'قمصان', 'بناطيل', 'جواكيت', 'فساتين', 'إكسسوارات'];

  var state = {
    cat: 'الكل',
    cart: [],
    step: 'list',
    current: null,
    size: null,
    color: null,
    qty: 1
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function money(n) { return Number(n).toLocaleString('en-US') + ' جنيه'; }
  function qtyWord(n) {
    if (n === 1) return 'قطعة واحدة';
    if (n === 2) return 'قطعتين';
    if (n <= 10) return n + ' قطع';
    return n + ' قطعة';
  }
  function imgFor(p, colorName) {
    var i = 0;
    for (var k = 0; k < p.colors.length; k++) { if (p.colors[k].n === colorName) i = k; }
    return p.imgs[i] || p.imgs[0];
  }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) return PRODUCTS[i]; } return null; }

  /* ---------- storage ---------- */
  function loadCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (it) {
        return it && byId(it.id) && typeof it.qty === 'number' && it.qty > 0;
      }).map(function (it) {
        return { id: it.id, size: String(it.size || ''), color: String(it.color || ''), qty: Math.min(99, Math.max(1, it.qty | 0)) };
      });
    } catch (e) { return []; }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch (e) {}
  }

  /* ---------- grid ---------- */
  function renderCats() {
    var box = $('#cats');
    box.innerHTML = CATS.map(function (c) {
      return '<button class="chip" data-act="cat" data-cat="' + c + '" aria-pressed="' + (state.cat === c) + '">' + c + '</button>';
    }).join('');
  }

  function renderGrid() {
    var list = PRODUCTS.filter(function (p) { return state.cat === 'الكل' || p.cat === state.cat; });
    var grid = $('#grid');
    grid.innerHTML = list.map(function (p) {
      var dots = p.colors.map(function (c) {
        return '<span class="dot" style="background:' + c.h + '" title="' + c.n + '"></span>';
      }).join('');
      return '' +
        '<button class="card" data-act="open-product" data-id="' + p.id + '" aria-label="' + p.name + ' — ' + money(p.price) + '">' +
          '<span class="card-media">' +
            '<img src="' + p.imgs[0] + '" alt="' + p.name + '" loading="lazy" width="400" height="500">' +
            (p.badge ? '<span class="badge">' + p.badge + '</span>' : '') +
          '</span>' +
          '<span class="card-body">' +
            '<span class="card-name">' + p.name + '</span>' +
            '<span class="card-foot"><span class="price">' + money(p.price) + '</span><span class="dots">' + dots + '</span></span>' +
          '</span>' +
        '</button>';
    }).join('');
    $('#gridEmpty').hidden = list.length > 0;
  }

  /* ---------- product sheet ---------- */
  function openProduct(id) {
    var p = byId(id);
    if (!p) return;
    state.current = p;
    state.size = p.sizes[0];
    state.color = p.colors[0].n;
    state.qty = 1;
    renderSheet();
    $('#productBackdrop').hidden = false;
    lockBody();
    var sheet = $('#productSheet');
    if (sheet) { sheet.setAttribute('tabindex', '-1'); sheet.focus({ preventScroll: true }); }
  }

  function renderSheet() {
    var p = state.current;
    if (!p) return;
    var colors = p.colors.map(function (c) {
      return '<button class="swatch" data-act="color" data-color="' + c.n + '" style="background:' + c.h + '" ' +
        'title="' + c.n + '" aria-label="' + c.n + '" aria-pressed="' + (state.color === c.n) + '"></button>';
    }).join('');
    var sizes = p.sizes.map(function (s) {
      return '<button class="size" data-act="size" data-size="' + s + '" aria-pressed="' + (state.size === s) + '">' + s + '</button>';
    }).join('');
    var colorName = state.color;
    var multiSize = p.sizes.length > 1;

    $('#productSheet').innerHTML = '' +
      '<div class="sheet-media">' +
        '<img src="' + imgFor(p, state.color) + '" alt="' + p.name + '" width="400" height="500">' +
        '<button class="sheet-close" data-act="close-sheet" aria-label="اقفل">' +
          '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="sheet-body">' +
        '<div class="sheet-head"><h2 id="pName">' + p.name + '</h2><span class="sheet-price">' + money(p.price) + '</span></div>' +
        '<p class="sheet-desc">' + p.desc + '</p>' +
        '<div class="opt">' +
          '<div class="opt-head"><span>اللون</span><em>' + colorName + '</em></div>' +
          '<div class="swatches">' + colors + '</div>' +
        '</div>' +
        '<div class="opt">' +
          '<div class="opt-head"><span>المقاس</span><em>' + (multiSize ? 'اختار مقاسك' : 'مقاس واحد') + '</em></div>' +
          '<div class="sizes">' + sizes + '</div>' +
        '</div>' +
        '<div class="opt">' +
          '<div class="opt-head"><span>الكمية</span></div>' +
          '<div class="qty">' +
            '<button data-act="qty-dec" aria-label="قلّل الكمية"' + (state.qty <= 1 ? ' disabled' : '') + '>−</button>' +
            '<span>' + state.qty + '</span>' +
            '<button data-act="qty-inc" aria-label="زوّد الكمية"' + (state.qty >= 20 ? ' disabled' : '') + '>+</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sheet-actions">' +
        '<button class="btn btn-primary" data-act="add">أضف للسلة · ' + money(p.price * state.qty) + '</button>' +
        '<p class="hint">الدفع عند الاستلام. الشحن بيتحدد على واتساب حسب المحافظة.</p>' +
      '</div>';
  }

  function updateSheetUI() {
    var p = state.current;
    if (!p) return;
    $$('#productSheet .size').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-size') === state.size));
    });
    $$('#productSheet .swatch').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-color') === state.color));
    });
    var em = $$('#productSheet .opt-head em')[0];
    if (em) em.textContent = state.color;
    var qs = $('#productSheet .qty span');
    if (qs) qs.textContent = state.qty;
    var dec = $('#productSheet [data-act="qty-dec"]');
    if (dec) dec.disabled = state.qty <= 1;
    var inc = $('#productSheet [data-act="qty-inc"]');
    if (inc) inc.disabled = state.qty >= 20;
    var add = $('#productSheet [data-act="add"]');
    if (add) add.textContent = 'أضف للسلة · ' + money(p.price * state.qty);
    var im = $('#productSheet .sheet-media img');
    if (im) im.src = imgFor(p, state.color);
  }

  function closeSheet() {
    $('#productBackdrop').hidden = true;
    state.current = null;
    unlockBody();
  }

  /* ---------- cart ---------- */
  function keyOf(it) { return it.id + '|' + it.size + '|' + it.color; }

  function addToCart() {
    var p = state.current;
    if (!p) return;
    var key = keyOf({ id: p.id, size: state.size, color: state.color });
    var found = null;
    for (var i = 0; i < state.cart.length; i++) { if (keyOf(state.cart[i]) === key) found = state.cart[i]; }
    if (found) { found.qty = Math.min(99, found.qty + state.qty); }
    else { state.cart.push({ id: p.id, size: state.size, color: state.color, qty: state.qty }); }
    saveCart();
    closeSheet();
    renderCart();
    updateBadge();
    toast('تمت الإضافة للسلة');
  }

  function totals() {
    var count = 0, sum = 0;
    state.cart.forEach(function (it) {
      var p = byId(it.id); if (!p) return;
      count += it.qty; sum += p.price * it.qty;
    });
    return { count: count, sum: sum };
  }

  function updateBadge() {
    var t = totals();
    var b = $('#cartCount');
    b.textContent = t.count;
    b.hidden = t.count === 0;
  }

  function openCart() {
    state.step = 'list';
    $('#cartTitle').textContent = 'السلة';
    renderCart();
    $('#cartBackdrop').hidden = false;
    lockBody();
    var d = $('#cartDrawer');
    if (d) { d.setAttribute('tabindex', '-1'); d.focus({ preventScroll: true }); }
  }
  function closeCart() {
    $('#cartBackdrop').hidden = true;
    state.step = 'list';
    unlockBody();
  }

  function renderCart() {
    var body = $('#cartBody');
    var foot = $('#cartFoot');
    var t = totals();

    if (!state.cart.length) {
      body.innerHTML = '<div class="empty">' +
        '<span class="empty-ico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1.5 13.5H4.5L6 7Z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg></span>' +
        '<p>السلة فاضية لسه.<br>اختار حاجة تعجبك وابدأ طلبك.</p>' +
        '<button class="btn btn-line" style="height:46px;padding:0 22px" data-act="close-cart">اتفرج على المنتجات</button>' +
      '</div>';
      foot.innerHTML = '';
      return;
    }

    if (state.step === 'form') { renderCheckout(body, foot, t); return; }

    body.innerHTML = state.cart.map(function (it) {
      var p = byId(it.id); if (!p) return '';
      var k = keyOf(it);
      return '<div class="cart-item">' +
        '<img class="ci-img" src="' + imgFor(p, it.color) + '" alt="' + p.name + '">' +
        '<div class="ci-main">' +
          '<div class="ci-top">' +
            '<span class="ci-name">' + p.name + '</span>' +
            '<button class="ci-remove" data-act="cart-remove" data-key="' + k + '" aria-label="شيل ' + p.name + ' من السلة">' +
              '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="ci-meta"><span class="ci-chip">مقاس ' + it.size + '</span><span class="ci-chip">' + it.color + '</span></div>' +
          '<div class="ci-bottom">' +
            '<div class="qty-sm">' +
              '<button data-act="cart-dec" data-key="' + k + '" aria-label="قلّل">−</button>' +
              '<span>' + it.qty + '</span>' +
              '<button data-act="cart-inc" data-key="' + k + '" aria-label="زوّد">+</button>' +
            '</div>' +
            '<span class="ci-price">' + money(p.price * it.qty) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    foot.innerHTML = '' +
      '<div class="sum-row"><span>الإجمالي (' + qtyWord(t.count) + ')</span><b>' + money(t.sum) + '</b></div>' +
      '<p class="sum-note">الشحن بيتحدد معاك على واتساب حسب المحافظة.</p>' +
      '<button class="btn btn-primary" data-act="to-checkout">إتمام الطلب</button>';
  }

  function renderCheckout(body, foot, t) {
    var saved = readForm();
    if (!saved.name && !saved.phone && !saved.address && !saved.notes) saved = loadDraft();
    var mini = state.cart.map(function (it) {
      var p = byId(it.id); if (!p) return '';
      return '<div class="mini-row"><span>' + p.name + ' · ' + it.size + ' · ' + it.color + ' × ' + it.qty + '</span><span>' + money(p.price * it.qty) + '</span></div>';
    }).join('');

    body.innerHTML = '' +
      '<button class="step-back" data-act="back-to-cart">' +
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>' +
        'رجوع للسلة</button>' +
      '<div class="mini-list">' + mini + '</div>' +
      '<div class="form-sep"></div>' +
      '<form class="form" id="orderForm" novalidate>' +
        '<div class="field" data-f="name"><label for="fName">الاسم</label>' +
          '<input id="fName" name="name" type="text" autocomplete="name" placeholder="اسمك بالكامل" value="' + esc(saved.name) + '">' +
          '<span class="err">اكتب اسمك.</span></div>' +
        '<div class="field" data-f="phone"><label for="fPhone">رقم الموبايل (واتساب)</label>' +
          '<input id="fPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" value="' + esc(saved.phone) + '">' +
          '<span class="err">اكتب رقم موبايل مصري صحيح (١١ رقم).</span></div>' +
        '<div class="field" data-f="address"><label for="fAddress">العنوان</label>' +
          '<textarea id="fAddress" name="address" placeholder="المحافظة، المدينة، الشارع، رقم العمارة، علامة مميزة">' + esc(saved.address) + '</textarea>' +
          '<span class="err">اكتب العنوان بالتفصيل.</span></div>' +
        '<div class="field" data-f="notes"><label for="fNotes">ملاحظات (اختياري)</label>' +
          '<textarea id="fNotes" name="notes" placeholder="أي حاجة تحب تقولها عن الطلب">' + esc(saved.notes) + '</textarea></div>' +
      '</form>';

    foot.innerHTML = '' +
      '<div class="sum-row"><span>الإجمالي (' + qtyWord(t.count) + ')</span><b>' + money(t.sum) + '</b></div>' +
      '<a class="btn btn-wa" id="sendWa" href="' + orderUrl() + '" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.1 14.9l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4Zm-3.3 4.2c-.2 0-.5 0-.7.2-.3.2-.9.9-.9 2s.8 2.3 1 2.5c.2.2 1.7 2.7 4.2 3.7 2 .8 2.5.7 2.9.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3l-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1-.6-.6-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3.2-.5 0-.1 0-.3-.1-.4l-.6-1.4c-.2-.4-.3-.4-.5-.4h-.4Z"/></svg>' +
        'إرسال الطلب على واتساب</a>' +
      '<p class="hint">هيفتح واتساب برسالة فيها طلبك كامل — ابعت الرسالة وهنأكدلك الطلب.</p>';

    $$('#orderForm input, #orderForm textarea').forEach(function (el) {
      el.addEventListener('input', function () {
        clearFieldError(el);
        saveFormDraft();
        var a = $('#sendWa'); if (a) a.setAttribute('href', orderUrl());
      });
    });
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------- form ---------- */
  var DRAFT_KEY = 'ashour_store_draft_v1';
  function readForm() {
    var f = { name: '', phone: '', address: '', notes: '' };
    var form = $('#orderForm');
    if (form) {
      var els = form.elements;
      f.name = (els['name'] && els['name'].value || '').trim();
      f.phone = (els['phone'] && els['phone'].value || '').trim();
      f.address = (els['address'] && els['address'].value || '').trim();
      f.notes = (els['notes'] && els['notes'].value || '').trim();
    }
    return f;
  }
  function saveFormDraft() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(readForm())); } catch (e) {}
  }
  function loadDraft() {
    try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}') || {}; } catch (e) { return {}; }
  }

  function clearFieldError(el) {
    var field = el.closest('.field');
    if (field) field.classList.remove('invalid');
  }

  function validPhone(v) {
    var digits = String(v).replace(/[^0-9]/g, '');
    if (digits.indexOf('0020') === 0) digits = '0' + digits.slice(4);
    if (digits.indexOf('20') === 0 && digits.length === 12) digits = '0' + digits.slice(2);
    return /^01[0-9]{9}$/.test(digits);
  }

  function validate() {
    var f = readForm();
    var ok = true;
    function mark(name, good) {
      var field = document.querySelector('.field[data-f="' + name + '"]');
      if (!field) return;
      field.classList.toggle('invalid', !good);
      if (!good) ok = false;
    }
    mark('name', f.name.length >= 2);
    mark('phone', validPhone(f.phone));
    mark('address', f.address.length >= 6);
    return ok ? f : null;
  }

  /* ---------- order message ---------- */
  function buildMessage(c) {
    var lines = [];
    var t = totals();
    lines.push('طلب جديد من عاشور');
    lines.push('');
    state.cart.forEach(function (it, i) {
      var p = byId(it.id); if (!p) return;
      lines.push((i + 1) + ') ' + p.name);
      lines.push('المقاس: ' + it.size);
      lines.push('اللون: ' + it.color);
      lines.push('الكمية: ' + it.qty + ' × ' + money(p.price) + ' = ' + money(p.price * it.qty));
      lines.push('');
    });
    lines.push('الإجمالي: ' + money(t.sum) + ' (' + qtyWord(t.count) + ')');
    lines.push('الشحن: بيتحدد حسب المحافظة');
    lines.push('');
    lines.push('الاسم: ' + (c && c.name ? c.name : '—'));
    lines.push('الموبايل: ' + (c && c.phone ? c.phone : '—'));
    lines.push('العنوان: ' + (c && c.address ? c.address : '—'));
    if (c && c.notes) lines.push('ملاحظات: ' + c.notes);
    return lines.join('\n');
  }

  function orderUrl() {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage(readForm()));
  }

  function sendOrder(e) {
    var f = validate();
    if (!f) {
      e.preventDefault();
      var bad = document.querySelector('.field.invalid input, .field.invalid textarea');
      if (bad) bad.focus();
      toast('كمّل بياناتك الأول');
      return;
    }
    var a = $('#sendWa');
    if (a) a.setAttribute('href', orderUrl());
    toast('بنجهّز رسالة الواتساب…');
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- body lock ---------- */
  function lockBody() { document.body.classList.add('locked'); }
  function unlockBody() {
    if ($('#productBackdrop').hidden && $('#cartBackdrop').hidden) document.body.classList.remove('locked');
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');

    if (act === 'cat') { state.cat = el.getAttribute('data-cat'); renderCats(); renderGrid(); return; }
    if (act === 'open-product') { openProduct(el.getAttribute('data-id')); return; }
    if (act === 'close-sheet') { closeSheet(); return; }
    if (act === 'size') { state.size = el.getAttribute('data-size'); updateSheetUI(); return; }
    if (act === 'color') { state.color = el.getAttribute('data-color'); updateSheetUI(); return; }
    if (act === 'qty-inc') { state.qty = Math.min(20, state.qty + 1); updateSheetUI(); return; }
    if (act === 'qty-dec') { state.qty = Math.max(1, state.qty - 1); updateSheetUI(); return; }
    if (act === 'add') { addToCart(); return; }

    if (act === 'open-cart') { openCart(); return; }
    if (act === 'close-cart') { closeCart(); return; }
    if (act === 'to-checkout') { state.step = 'form'; $('#cartTitle').textContent = 'إتمام الطلب'; renderCart(); var n = $('#fName'); if (n) n.focus(); return; }
    if (act === 'back-to-cart') { state.step = 'list'; $('#cartTitle').textContent = 'السلة'; renderCart(); return; }

    if (act === 'cart-inc' || act === 'cart-dec') {
      var k = el.getAttribute('data-key');
      state.cart.forEach(function (it) {
        if (keyOf(it) === k) it.qty = Math.max(1, Math.min(99, it.qty + (act === 'cart-inc' ? 1 : -1)));
      });
      saveCart(); renderCart(); updateBadge(); return;
    }
    if (act === 'cart-remove') {
      var kk = el.getAttribute('data-key');
      state.cart = state.cart.filter(function (it) { return keyOf(it) !== kk; });
      saveCart(); renderCart(); updateBadge(); return;
    }
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('#sendWa');
    if (a) sendOrder(e);
  });

  document.addEventListener('click', function (e) {
    if (e.target.id === 'productBackdrop') closeSheet();
    if (e.target.id === 'cartBackdrop') closeCart();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#productBackdrop').hidden) closeSheet();
    else if (!$('#cartBackdrop').hidden) closeCart();
  });

  /* ---------- boot ---------- */
  state.cart = loadCart();
  renderCats();
  renderGrid();
  renderCart();
  updateBadge();
})();
