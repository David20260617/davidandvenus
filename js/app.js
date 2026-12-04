(function () {
  'use strict';

  let lang = localStorage.getItem('siteLang') || 'en';
  let currentFilter = 'all';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function applyI18n() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t[key];
        else el.textContent = t[key];
      }
    });
    $('#langBtn').textContent = lang === 'en' ? '中文' : 'English';
    $('#brandName').textContent = lang === 'en' ? SITE.artistNameEn : SITE.artistNameZh;
    $('#footerName').textContent = lang === 'en' ? SITE.artistNameEn : SITE.artistNameZh;
    $('#footerArtist').textContent = lang === 'en' ? SITE.artistNameEn : SITE.artistNameZh;
    $('#bioText').textContent = lang === 'en' ? SITE.bioEn : SITE.bioZh;
    $('#locationText').textContent = lang === 'en' ? SITE.locationEn : SITE.locationZh;
    $('#shippingText').textContent = lang === 'en' ? SITE.shippingEn : SITE.shippingZh;
    $('#emailLink').textContent = SITE.email;
    $('#emailLink').href = 'mailto:' + SITE.email;
    renderGallery();
    renderSocial();
  }

  function priceLabel(a) {
    if (!a.price) return I18N[lang].priced;
    return (lang === 'en' ? '$' : 'US$') + a.price;
  }

  function renderGallery() {
    const grid = $('#gallery');
    grid.innerHTML = '';
    ARTWORKS.forEach((a, idx) => {
      if (currentFilter !== 'all' && a.category !== currentFilter) return;
      const card = document.createElement('article');
      card.className = 'card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', (lang === 'en' ? a.titleEn : a.titleZh));
      card.innerHTML =
        '<div class="card-img"><img src="' + a.image + '" alt="' + (lang === 'en' ? a.titleEn : a.titleZh) + '" loading="lazy"></div>' +
        '<div class="card-info"><span class="card-title">' + (lang === 'en' ? a.titleEn : a.titleZh) + '</span>' +
        '<span class="card-price">' + priceLabel(a) + '</span></div>' +
        '<div class="card-meta">' + a.year + ' · ' + (lang === 'en' ? a.sizeIn : a.sizeCm) + '</div>';
      card.addEventListener('click', () => openModal(idx));
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(idx); } });
      grid.appendChild(card);
    });
  }

  function renderSocial() {
    const block = $('#socialBlock');
    const items = [];
    if (SITE.instagram) items.push('<a href="' + SITE.instagram + '" target="_blank" rel="noopener">Instagram</a>');
    if (SITE.whatsapp) items.push('<a href="' + SITE.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>');
    block.innerHTML = items.length
      ? '<span class="meta-label">Social</span>' + items.join('')
      : '';
    if (items.length) block.style.display = 'flex'; else block.style.display = 'none';

    const pp = $('#paypalBlock');
    if (SITE.paypalMe && SITE.paypalMe !== '#') { $('#paypalLink').href = SITE.paypalMe; pp.style.display = 'flex'; }
    else pp.style.display = 'none';
  }

  // 当前弹窗的多图列表与激活序号（切换语言/关闭时重置）
  let modalImages = [];
  let modalActive = 0;

  function renderStage() {
    const stage = $('#modalStage');
    if (!stage || !modalImages.length) return;
    const img = stage.querySelector('img');
    img.src = modalImages[modalActive];
    const counter = stage.querySelector('.stage-count');
    if (counter) counter.textContent = (modalActive + 1) + ' / ' + modalImages.length;
    $$('#modalThumbs .thumb').forEach((b, i) => {
      b.classList.toggle('active', i === modalActive);
      b.setAttribute('aria-pressed', i === modalActive ? 'true' : 'false');
    });
  }

  function openModal(idx) {
    const a = ARTWORKS[idx];
    const t = I18N[lang];
    const body = $('#modalBody');
    const title = lang === 'en' ? a.titleEn : a.titleZh;
    const subject = encodeURIComponent('Enquiry: ' + a.titleEn + ' (' + a.sizeIn + ')');
    const mailBody = encodeURIComponent('Hello,\n\nI am interested in "' + a.titleEn + '" (' + a.sizeIn + ', ' + a.year + ').\n\nPlease let me know the price and shipping cost to my country.\n\nThank you.');
    const mailto = 'mailto:' + SITE.email + '?subject=' + subject + '&body=' + mailBody;

    // 多图：取 images（最多 9 张），没有则回退到单张 image
    modalImages = (Array.isArray(a.images) && a.images.length)
      ? a.images.slice(0, 9)
      : [a.image];
    modalActive = 0;

    // 缩略图栏（仅多图时显示）
    const thumbsHtml = modalImages.length > 1
      ? '<div class="modal-thumbs" id="modalThumbs" role="tablist" aria-label="' + (lang === 'en' ? 'More views' : '更多视角') + '">' +
          modalImages.map((src, i) =>
            '<button class="thumb' + (i === 0 ? ' active' : '') + '" type="button" role="tab" ' +
            'aria-pressed="' + (i === 0 ? 'true' : 'false') + '" data-i="' + i + '">' +
            '<img src="' + src + '" alt="' + title + ' ' + (i + 1) + '" loading="lazy"></button>'
          ).join('') +
        '</div>'
      : '';

    const counterHtml = modalImages.length > 1
      ? '<span class="stage-count">1 / ' + modalImages.length + '</span>'
      : '';

    body.innerHTML =
      '<div class="modal-media">' +
        '<div class="modal-stage" id="modalStage">' +
          '<img src="' + modalImages[0] + '" alt="' + title + '">' + counterHtml +
        '</div>' +
        thumbsHtml +
      '</div>' +
      '<div class="modal-detail">' +
        '<h3>' + title + '</h3>' +
        '<div class="modal-year">' + a.year + '</div>' +
        '<p class="modal-desc">' + (lang === 'en' ? a.descEn : a.descZh) + '</p>' +
        '<div class="spec-row"><span>' + t.size + '</span><span>' + (lang === 'en' ? a.sizeIn : a.sizeCm) + '</span></div>' +
        '<div class="spec-row"><span>' + t.medium + '</span><span>' + a.medium + '</span></div>' +
        '<div class="spec-row"><span>' + t.year + '</span><span>' + a.year + '</span></div>' +
        '<div class="modal-price">' + priceLabel(a) + '</div>' +
        '<a class="btn btn-primary" href="' + mailto + '">' + t.inquire + '</a>' +
      '</div>';

    // 点击缩略图切换大图（事件委托，避免重复绑定）
    $$('#modalThumbs .thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalActive = parseInt(btn.getAttribute('data-i'), 10);
        renderStage();
      });
    });

    $('#modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    $('#modal').hidden = true;
    document.body.style.overflow = '';
  }

  $$('#filters .filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#filters .filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderGallery();
    });
  });

  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'en' ? 'zh' : 'en';
    localStorage.setItem('siteLang', lang);
    applyI18n();
  });

  $('#menuBtn').addEventListener('click', () => $('#mainNav').classList.toggle('open'));
  $$('#mainNav a').forEach((a) => a.addEventListener('click', () => $('#mainNav').classList.remove('open')));

  $$('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Umami 转化事件：安全包装，统计脚本未加载时静默失败
  function track(event, data) {
    if (typeof window.umami !== 'undefined' && typeof window.umami.track === 'function') {
      window.umami.track(event, data || {});
    }
  }

  $('#contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = $('#fName').value.trim();
    const email = $('#fEmail').value.trim();
    const message = $('#fMessage').value.trim();
    const status = $('#formStatus');
    const btn = $('#submitBtn');
    const t = I18N[lang];

    const fallbackToMail = () => {
      const subject = encodeURIComponent('Art enquiry from ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
      window.location.href = 'mailto:' + SITE.email + '?subject=' + subject + '&body=' + body;
    };

    // 未配置 Web3Forms key：退回 mailto（保证网站始终可用）
    if (!SITE.web3formsKey) { track('inquiry_submit', { method: 'mailto' }); fallbackToMail(); return; }

    // 蜜罐：机器人填了隐藏字段就静默丢弃
    if (form.querySelector('[name="_gotcha"]').value) return;

    btn.disabled = true;
    status.textContent = t.formSending;
    status.className = 'form-status sending';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          name: name, email: email, message: message,
          subject: 'New art enquiry from ' + name + ' — David and Venus'
        })
      });
      const result = await res.json();
      if (res.ok && result.success) {
        status.textContent = t.formSuccess;
        status.className = 'form-status success';
        form.reset();
        track('inquiry_submit', { method: 'web3forms' });
      } else {
        throw new Error('submit failed');
      }
    } catch (err) {
      status.textContent = t.formError;
      status.className = 'form-status error';
      track('inquiry_error');
    } finally {
      btn.disabled = false;
    }
  });

  // 其它转化事件：语言切换、筛选、作品查看、邮箱/PayPal 点击
  $('#langBtn').addEventListener('click', () => track('lang_switch', { lang: lang }));
  $('#filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (btn) track('filter_use', { filter: btn.dataset.filter });
  });
  $('#gallery').addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card) track('artwork_view', { index: Array.from($('#gallery').children).indexOf(card) });
  });
  $('#emailLink').addEventListener('click', () => track('email_click'));
  $('#paypalLink').addEventListener('click', () => track('paypal_click'));

  window.addEventListener('scroll', () => {
    $('#top').classList.toggle('scrolled', window.scrollY > 60);
  });

  $('#year').textContent = new Date().getFullYear();
  $('#formAccessKey').value = SITE.web3formsKey || '';
  applyI18n();
})();
