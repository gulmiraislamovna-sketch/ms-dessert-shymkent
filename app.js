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
      cream: 'radial-gradient(circle at 35% 30%, #fff8f0, #ead8c7)',
      piping: '#f6d5dc',
      glaze: 'radial-gradient(circle at 35% 30%, #d43752, #8f1027)',
      berry: 'radial-gradient(circle at 30% 30%, #ff4f6a, #9e0b23)'
    },
    {
      id: 'bento-choco',
      name: 'Бенто «Шоколадный трюфель»',
      category: 'bento',
      meta: '480 г · 10 см',
      price: 4900,
      tag: 'Бестселлер',
      desc: 'Шоколадный бисквит на бельгийском какао, солёная карамель и бархатный ганаш.',
      cream: 'radial-gradient(circle at 35% 30%, #5c372b, #2b1610)',
      piping: '#b87b4b',
      glaze: 'radial-gradient(circle at 35% 30%, #3a1f16, #140906)',
      berry: 'radial-gradient(circle at 30% 30%, #4d2a1e, #1a0c08)'
    },
    {
      id: 'bento-pistachio',
      name: 'Бенто «Фисташка & Малина»',
      category: 'bento',
      meta: '470 г · 10 см',
      price: 5400,
      tag: 'Премиум',
      desc: 'Натуральная фисташковая паста, нежный крем и яркая малиновая начинка.',
      cream: 'radial-gradient(circle at 35% 30%, #dbead0, #9db98c)',
      piping: '#eff6eb',
      glaze: 'radial-gradient(circle at 35% 30%, #db3c6d, #8c173d)',
      berry: 'radial-gradient(circle at 30% 30%, #ff5286, #9b1542)'
    },
    {
      id: 'bento-newyear',
      name: 'Бенто «Мандарин & Золото»',
      category: 'newyear',
      meta: '480 г · Limited 2027',
      price: 5500,
      tag: 'Новый год 2027',
      desc: 'Пряный цитрусовый бисквит с мандариновым курдом, бобами тонка и сусальным золотом.',
      cream: 'radial-gradient(circle at 35% 30%, #fff7ec, #e8d5bf)',
      piping: '#f0be75',
      glaze: 'radial-gradient(circle at 35% 30%, #f09030, #b5540c)',
      berry: 'radial-gradient(circle at 30% 30%, #ffa84c, #b8530c)'
    },
    {
      id: 'set-ny-box',
      name: 'Новогодний бокс: Бенто + 2 капкейка',
      category: 'newyear',
      meta: '750 г · Подарочная лента',
      price: 7900,
      tag: 'Подарок',
      desc: 'Праздничный набор в коробке с открыткой: мини-торт и два нежных капкейка с шапочкой крем-чиз.',
      cream: 'radial-gradient(circle at 35% 30%, #fae4e8, #d9aeb6)',
      piping: '#fff2f4',
      glaze: 'radial-gradient(circle at 35% 30%, #c93b52, #7a1224)',
      berry: 'radial-gradient(circle at 30% 30%, #f75973, #8f142a)'
    },
    {
      id: 'set-cupcakes',
      name: 'Набор капкейков (6 шт.)',
      category: 'sets',
      meta: 'Ассорти вкусов',
      price: 6600,
      tag: 'Для компании',
      desc: 'Шоколад-карамель, красный бархат и ваниль-ягода в эстетичной подарочной коробке.',
      cream: 'radial-gradient(circle at 35% 30%, #f5eadf, #cfbda9)',
      piping: '#fff6ee',
      glaze: 'radial-gradient(circle at 35% 30%, #9b5b34, #522911)',
      berry: 'radial-gradient(circle at 30% 30%, #cf7a46, #5e2f14)'
    },
    {
      id: 'bento-redvelvet',
      name: 'Бенто «Красный бархат»',
      category: 'bento',
      meta: '460 г · 10 см',
      price: 4800,
      tag: 'Классика',
      desc: 'Влажные бархатные коржи с лёгкой шоколадной ноткой и классическим сырным кремом.',
      cream: 'radial-gradient(circle at 35% 30%, #cf4052, #7a1723)',
      piping: '#fff5f6',
      glaze: 'radial-gradient(circle at 35% 30%, #a81c2e, #590813)',
      berry: 'radial-gradient(circle at 30% 30%, #e0364c, #6e0c18)'
    },
    {
      id: 'drink-raf',
      name: 'Пряный цитрусовый Раф',
      category: 'drinks',
      meta: '350 мл',
      price: 1650,
      tag: 'Кофейня',
      desc: 'Сливочный раф с цедрой свежего апельсина, мадагаскарской ванилью и щепоткой корицы.',
      cream: 'radial-gradient(circle at 35% 30%, #e3c29c, #a6784e)',
      piping: '#f6e4cf',
      glaze: 'radial-gradient(circle at 35% 30%, #b57b4a, #693f1d)',
      berry: 'radial-gradient(circle at 30% 30%, #d99b62, #75461f)'
    },
    {
      id: 'drink-matcha',
      name: 'Матча Латте на миндальном',
      category: 'drinks',
      meta: '350 мл',
      price: 1850,
      tag: 'Кофейня',
      desc: 'Церемониальная японская матча с нежной взбитой миндальной пенкой.',
      cream: 'radial-gradient(circle at 35% 30%, #a8cc93, #60854c)',
      piping: '#edf5e8',
      glaze: 'radial-gradient(circle at 35% 30%, #7aa862, #3f612d)',
      berry: 'radial-gradient(circle at 30% 30%, #99c77f, #4c7337)'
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
        <div class="product-art">
          <span class="product-tag">${p.tag}</span>
          <div class="patisserie-cake" style="background: ${p.cream}; --piping-color: ${p.piping}">
            <div class="patisserie-glaze" style="background: ${p.glaze}"></div>
            <div class="patisserie-garnish">
              <span class="berry-dot" style="width:16px;height:16px;background:${p.berry};transform:translate(-5px,-4px)"></span>
              <span class="berry-dot" style="width:13px;height:13px;background:${p.berry};transform:translate(8px,-2px)"></span>
              <span class="berry-dot" style="width:14px;height:14px;background:${p.berry};transform:translate(-1px,8px)"></span>
              <span class="gold-flake" style="transform:translate(10px,9px) rotate(32deg)"></span>
            </div>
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

    catalogGrid.querySelectorAll('.add-product-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
        if (product) addToCart(product);
      });
    });

    if (window.matchMedia('(hover: hover)').matches) {
      catalogGrid.querySelectorAll('[data-tilt]').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(700px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }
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

  // Live 3D Customizer Logic
  const inscriptionInput = document.getElementById('inscription-input');
  const swatches = Array.from(document.querySelectorAll('.swatch'));
  let activeSwatch = {
    cream: '#f7efe6',
    piping: '#f3d5da',
    text: '#4b2e28',
    ribbon: '#c56a4e',
    title: 'Сливочный пломбир'
  };

  function sync3DCustomizer() {
    if (!window.MSCakeCustomizer) return;
    const text = (inscriptionInput?.value || 'С Новым 2027!').trim();
    window.MSCakeCustomizer.setCustomPalette(
      activeSwatch.cream,
      activeSwatch.piping,
      activeSwatch.ribbon
    );
    window.MSCakeCustomizer.setInscription(text, activeSwatch.cream, activeSwatch.text);
  }

  if (inscriptionInput) {
    inscriptionInput.addEventListener('input', sync3DCustomizer);
  }

  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('is-active'));
      sw.classList.add('is-active');
      activeSwatch = {
        cream: sw.dataset.cream,
        piping: sw.dataset.piping,
        text: sw.dataset.text,
        ribbon: sw.dataset.ribbon,
        title: sw.title || 'Сливочный'
      };
      sync3DCustomizer();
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
        note: `Надпись: «${text}» (${activeSwatch.title})`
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
        'Здравствуйте, MS Dessert! Заказ с сайта:',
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

  // Initial render
  renderCatalog();
  renderCart();
})();
