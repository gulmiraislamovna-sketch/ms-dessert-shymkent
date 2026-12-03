(function () {
  const WHATSAPP_PHONE = '77017772268';

  const PRODUCTS = [
    {
      id: 'bento-berry',
      name: 'Бенто «Ваниль & Клубника»',
      category: 'bento',
      meta: '450 г · 10 см',
      price: 4500,
      tag: 'Хит продаж',
      desc: 'Воздушный ванильный бисквит, сливочный крем-чиз и домашнее клубничное конфи.',
      bg: 'linear-gradient(135deg, #fff1eb 0%, #f9d9d5 100%)',
      cakeColor: '#fff5ee',
      emoji: '🍓'
    },
    {
      id: 'bento-choco',
      name: 'Бенто «Шоколадный трюфель»',
      category: 'bento',
      meta: '480 г · 10 см',
      price: 4900,
      tag: 'Бестселлер',
      desc: 'Шоколадный бисквит на бельгийском какао, солёная карамель и бархатный ганаш.',
      bg: 'linear-gradient(135deg, #efe2d8 0%, #dcc5b5 100%)',
      cakeColor: '#4e3026',
      emoji: '🍫'
    },
    {
      id: 'bento-pistachio',
      name: 'Бенто «Фисташка & Малина»',
      category: 'bento',
      meta: '470 г · 10 см',
      price: 5400,
      tag: 'Премиум',
      desc: 'Натуральная фисташковая паста, нежный крем и яркая малиновая начинка.',
      bg: 'linear-gradient(135deg, #eaf3e4 0%, #d4e4ca 100%)',
      cakeColor: '#cde0c2',
      emoji: '💚'
    },
    {
      id: 'bento-newyear',
      name: 'Бенто «Мандарин 2027»',
      category: 'newyear',
      meta: '480 г · Limited',
      price: 5500,
      tag: 'Новый год 2027',
      desc: 'Пряный цитрусовый бисквит с мандариновым курдом, бобами тонка и золотым декором.',
      bg: 'linear-gradient(135deg, #fff3df 0%, #f7d9aa 100%)',
      cakeColor: '#fff6ea',
      emoji: '🍊'
    },
    {
      id: 'set-ny-box',
      name: 'Новогодний бокс: Бенто + 2 капкейка',
      category: 'newyear',
      meta: '750 г · Подарочная лента',
      price: 7900,
      tag: 'Подарок',
      desc: 'Праздничный набор в коробке с открыткой: мини-торт и два нежных капкейка с шапочкой крем-чиз.',
      bg: 'linear-gradient(135deg, #f8e5e5 0%, #ebd0d0 100%)',
      cakeColor: '#f8d7dc',
      emoji: '🎁'
    },
    {
      id: 'set-cupcakes',
      name: 'Набор капкейков (6 шт.)',
      category: 'sets',
      meta: 'Ассорти вкусов',
      price: 6600,
      tag: 'Для компании',
      desc: 'Шоколад-карамель, красный бархат и ваниль-ягода в эстетичной подарочной коробке.',
      bg: 'linear-gradient(135deg, #f5eee6 0%, #e7d9ca 100%)',
      cakeColor: '#f6ebe0',
      emoji: '🧁'
    },
    {
      id: 'bento-redvelvet',
      name: 'Бенто «Красный бархат»',
      category: 'bento',
      meta: '460 г · 10 см',
      price: 4800,
      tag: 'Классика',
      desc: 'Влажные бархатные коржи с лёгкой шоколадной ноткой и классическим сырным кремом.',
      bg: 'linear-gradient(135deg, #fbe8ea 0%, #f2cfd5 100%)',
      cakeColor: '#b93848',
      emoji: '🍒'
    },
    {
      id: 'drink-raf',
      name: 'Пряный цитрусовый Раф',
      category: 'drinks',
      meta: '350 мл',
      price: 1650,
      tag: 'Кофейня',
      desc: 'Сливочный раф с цедрой шымкентского апельсина, ванилью и щепоткой корицы.',
      bg: 'linear-gradient(135deg, #f3e8dc 0%, #e5d0b8 100%)',
      cakeColor: '#d9b58f',
      emoji: '☕'
    },
    {
      id: 'drink-matcha',
      name: 'Матча Латте на миндальном',
      category: 'drinks',
      meta: '350 мл',
      price: 1850,
      tag: 'Кофейня',
      desc: 'Церемониальная японская матча с нежной взбитой миндальной пенкой.',
      bg: 'linear-gradient(135deg, #e7f0e2 0%, #cfe0c6 100%)',
      cakeColor: '#98bc88',
      emoji: '🍵'
    }
  ];

  // State
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('ms_dessert_cart') || '[]');
  } catch {
    cart = [];
  }

  let activeCategory = 'all';

  // Elements
  const catalogGrid = document.getElementById('catalog-grid');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const cartCountEl = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  const cartDrawer = document.getElementById('cart-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const orderSummaryBox = document.getElementById('order-summary-box');
  const toastEl = document.getElementById('toast');

  function formatPrice(num) {
    return `${num.toLocaleString('ru-RU')} ₸`;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  function saveCart() {
    try {
      localStorage.setItem('ms_dessert_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }

  function addToCart(item) {
    const existing = cart.find(
      (c) => c.id === item.id && (c.note || '') === (item.note || '')
    );
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(`Добавлено: ${item.name}`);
  }

  function updateQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    renderCart();
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = totalCount;
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(getCartTotal());

    if (!cartItemsEl) return;
    if (cart.length === 0) {
      cartItemsEl.innerHTML =
        '<div class="cart-empty">Корзина пока пуста.<br/>Выберите бенто-торт или создайте свою надпись!</div>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <small>${item.note ? `${item.note} · ` : ''}${formatPrice(item.price)}</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-idx="${idx}" data-delta="-1" aria-label="Уменьшить">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-idx="${idx}" data-delta="1" aria-label="Увеличить">+</button>
        </div>
      </div>
    `
      )
      .join('');

    cartItemsEl.querySelectorAll('.qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateQty(Number(btn.dataset.idx), Number(btn.dataset.delta));
      });
    });
  }

  function renderCatalog() {
    if (!catalogGrid) return;
    const filtered =
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    catalogGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card" data-tilt>
        <div class="product-art" style="background: ${p.bg}">
          <span class="product-tag">${p.tag}</span>
          <div class="mini-cake" style="background: ${p.cakeColor}">
            <span class="mini-cake-emoji">${p.emoji}</span>
          </div>
        </div>
        <div class="product-meta">${p.meta}</div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="btn btn-primary btn-sm add-product-btn" data-id="${p.id}">В корзину</button>
        </div>
      </article>
    `
      )
      .join('');

    // Add to cart listeners
    catalogGrid.querySelectorAll('.add-product-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
        if (product) addToCart(product);
      });
    });

    // Subtle 3D tilt on card hover
    catalogGrid.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Filter buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCatalog();
    });
  });

  // Preset buttons in 3D showcase
  document.querySelectorAll('.add-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
      if (product) addToCart(product);
    });
  });

  // Customizer logic
  const inscriptionInput = document.getElementById('inscription-input');
  const previewInscription = document.getElementById('preview-inscription');
  const previewCakeTop = document.getElementById('preview-cake-top');
  const previewRibbon = document.getElementById('preview-ribbon');
  const swatches = Array.from(document.querySelectorAll('.swatch'));
  let selectedSwatchTitle = 'Сливочный';

  if (inscriptionInput && previewInscription) {
    inscriptionInput.addEventListener('input', () => {
      previewInscription.textContent = inscriptionInput.value.trim() || 'Ваш текст';
    });
  }

  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('is-active'));
      sw.classList.add('is-active');
      if (previewCakeTop) previewCakeTop.style.background = sw.dataset.cream;
      if (previewInscription) previewInscription.style.color = sw.dataset.text;
      if (previewRibbon) previewRibbon.style.background = sw.dataset.ribbon;
      selectedSwatchTitle = sw.title || 'Сливочный';
    });
  });

  const addCustomBtn = document.getElementById('add-custom-bento');
  if (addCustomBtn) {
    addCustomBtn.addEventListener('click', () => {
      const text = (inscriptionInput?.value || 'Без надписи').trim();
      addToCart({
        id: 'bento-custom',
        name: 'Кастомный бенто-торт',
        price: 4800,
        note: `Надпись: «${text}» (${selectedSwatchTitle})`
      });
    });
  }

  // Drawer & Modal Controls
  function openCart() {
    cartDrawer?.classList.add('is-open');
    drawerBackdrop?.classList.add('is-open');
  }

  function closeCart() {
    cartDrawer?.classList.remove('is-open');
    drawerBackdrop?.classList.remove('is-open');
  }

  function openModal() {
    closeCart();
    if (orderSummaryBox) {
      if (cart.length === 0) {
        orderSummaryBox.innerHTML =
          'Корзина пуста — вы можете оформить быструю заявку на консультацию или добавить десерты из витрины.';
      } else {
        const lines = cart
          .map(
            (i) =>
              `• ${i.name}${i.note ? ` (${i.note})` : ''} × ${i.qty} — ${formatPrice(i.price * i.qty)}`
          )
          .join('<br/>');
        orderSummaryBox.innerHTML = `${lines}<br/><strong>Итого: ${formatPrice(getCartTotal())}</strong>`;
      }
    }
    modalBackdrop?.classList.add('is-open');
  }

  function closeModal() {
    modalBackdrop?.classList.remove('is-open');
  }

  document.getElementById('open-cart-btn')?.addEventListener('click', openCart);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCart);
  drawerBackdrop?.addEventListener('click', closeCart);

  document.getElementById('quick-order-btn')?.addEventListener('click', openModal);
  document.getElementById('footer-order-btn')?.addEventListener('click', openModal);
  document.getElementById('proceed-checkout-btn')?.addEventListener('click', openModal);
  document.getElementById('close-modal-btn')?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Order Form -> WhatsApp
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('customer-name').value.trim();
      const phone = document.getElementById('customer-phone').value.trim();
      const delivery = document.getElementById('delivery-type').value;
      const date = document.getElementById('delivery-date').value.trim() || 'Как можно скорее';
      const comment = document.getElementById('order-comment').value.trim();

      const itemsText =
        cart.length > 0
          ? cart
              .map(
                (i) =>
                  `- ${i.name}${i.note ? ` [${i.note}]` : ''} x${i.qty} = ${formatPrice(i.price * i.qty)}`
              )
              .join('\n')
          : '- Консультация по индивидуальному заказу';

      const message = [
        'Здравствуйте, MS Dessert! Заказ с сайта (Beta):',
        '',
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        `Получение: ${delivery}`,
        `Время: ${date}`,
        comment ? `Комментарий: ${comment}` : '',
        '',
        'Состав заказа:',
        itemsText,
        cart.length > 0 ? `Итого: ${formatPrice(getCartTotal())}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      closeModal();
      showToast('Открываем WhatsApp с вашим заказом!');
    });
  }

  // Gentle Snowfall Canvas
  const snowCanvas = document.getElementById('snow-canvas');
  const snowToggle = document.getElementById('snow-toggle');
  let snowEnabled = true;

  if (snowCanvas) {
    const ctx = snowCanvas.getContext('2d');
    let flakes = [];

    function initSnow() {
      snowCanvas.width = window.innerWidth;
      snowCanvas.height = window.innerHeight;
      const count = Math.min(55, Math.floor(window.innerWidth / 25));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        r: Math.random() * 2.4 + 1,
        vy: Math.random() * 0.65 + 0.3,
        vx: (Math.random() - 0.5) * 0.35
      }));
    }

    function drawSnow() {
      requestAnimationFrame(drawSnow);
      if (!snowEnabled) return;
      ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.beginPath();
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > snowCanvas.height) {
          f.y = -5;
          f.x = Math.random() * snowCanvas.width;
        }
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    initSnow();
    drawSnow();
    window.addEventListener('resize', initSnow);

    snowToggle?.addEventListener('click', () => {
      snowEnabled = !snowEnabled;
      snowCanvas.classList.toggle('is-hidden', !snowEnabled);
      showToast(snowEnabled ? 'Зимний снег включён ❄️' : 'Снег скрыт');
    });
  }

  // Initial render
  renderCatalog();
  renderCart();
})();
