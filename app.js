/**
 * تطبيق إدارة قائمة الطعام وسلة الطلبات التفاعلية
 * متوافق مع كافة الأجهزة والمقاسات
 */

document.addEventListener('DOMContentLoaded', () => {
  // الحالة العامة للتطبيق (State)
  const state = {
    cart: JSON.parse(localStorage.getItem('restaurant_cart') || '[]'),
    activeCategory: 'main-dishes',
    searchQuery: '',
    notes: localStorage.getItem('restaurant_notes') || '',
    selectedItemForModal: null
  };

  // عناصر واجهة المستخدم
  const elements = {
    featuredGrid: document.getElementById('featured-grid'),
    menuContainer: document.getElementById('menu-container'),
    cartItemsList: document.getElementById('cart-items-list'),
    cartTotal: document.getElementById('cart-total'),
    cartNotes: document.getElementById('cart-notes'),
    whatsappCheckoutBtn: document.getElementById('whatsapp-checkout-btn'),
    cartCounterBadge: document.getElementById('cart-counter-badge'),
    floatingCartCount: document.getElementById('floating-cart-count'),
    searchInput: document.getElementById('search-input'),
    navTabs: document.querySelectorAll('.nav-tab-btn'),
    toast: document.getElementById('toast'),
    optionsModal: document.getElementById('options-modal'),
    modalTitle: document.getElementById('modal-dish-name'),
    modalOptionsList: document.getElementById('modal-options-list'),
    closeModalBtn: document.getElementById('close-modal-btn')
  };

  // تهيئة التطبيق
  init();

  function init() {
    renderFeatured();
    renderMenu();
    renderCart();
    setupEventListeners();
  }

  // ================= عرض الأطباق الأكثر طلباً =================
  function renderFeatured() {
    if (!elements.featuredGrid) return;
    elements.featuredGrid.innerHTML = MENU_DATA.featuredItems.map(item => `
      <div class="dish-card" data-id="${item.id}">
        <div class="dish-img-wrapper">
          <img src="${item.image}" alt="${item.name}" class="dish-img" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80';">
          <span class="dish-calories">
            🔥 ${item.calories} سعرة
          </span>
        </div>
        <div class="dish-body">
          <h3 class="dish-name">${item.name}</h3>
          <p class="dish-desc">${item.description}</p>
          <div class="dish-footer">
            <div class="dish-price-wrapper">
              <span class="dish-price">${item.price} ${MENU_DATA.restaurant.currency}</span>
              <span class="dish-portion">${item.portion || ''}</span>
            </div>
            <button class="add-btn" onclick="window.app.handleAddToCart('${item.id}', true)">
              <span>+ إضافة</span>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ================= عرض قائمة الطعام والأقسام =================
  function renderMenu() {
    if (!elements.menuContainer) return;

    const filteredCategories = MENU_DATA.categories.map(cat => {
      const filteredSubcategories = cat.subcategories.map(sub => {
        const filteredItems = sub.items.filter(item => {
          if (!state.searchQuery) return true;
          const query = state.searchQuery.toLowerCase().trim();
          return item.name.toLowerCase().includes(query) ||
                 (item.description && item.description.toLowerCase().includes(query));
        });
        return { ...sub, items: filteredItems };
      }).filter(sub => sub.items.length > 0);

      return { ...cat, subcategories: filteredSubcategories };
    }).filter(cat => cat.subcategories.length > 0);

    if (filteredCategories.length === 0) {
      elements.menuContainer.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">🔍</div>
          <h3>لا توجد نتائج تطابق بحثك</h3>
          <p>جرب البحث بكلمات أخرى مثل "دجاج", "لحم", "سلطة", "ملوخية"</p>
        </div>
      `;
      return;
    }

    elements.menuContainer.innerHTML = filteredCategories.map(cat => `
      <section id="${cat.id}" class="category-section">
        <div class="section-header">
          <span class="badge-tag">${cat.badge}</span>
          <h2 class="section-title">${cat.title}</h2>
          <p class="section-subtitle">${cat.subtitle}</p>
        </div>

        ${cat.subcategories.map(sub => `
          <div class="subcategory-wrapper">
            <div class="subcategory-header">
              <h3 class="subcategory-title">${sub.name}</h3>
            </div>
            <div class="dishes-grid">
              ${sub.items.map(item => `
                <div class="dish-card" data-id="${item.id}">
                  <div class="dish-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" class="dish-img" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80';">
                    <span class="dish-calories">
                      🔥 ${item.calories} سعرة
                    </span>
                  </div>
                  <div class="dish-body">
                    <h3 class="dish-name">${item.name}</h3>
                    <p class="dish-desc">${item.description}</p>
                    <div class="dish-footer">
                      <div class="dish-price-wrapper">
                        <span class="dish-price">${item.price} ${MENU_DATA.restaurant.currency}</span>
                        <span class="dish-portion">${item.portion || ''}</span>
                      </div>
                      <button class="add-btn" onclick="window.app.handleAddToCart('${item.id}')">
                        <span>+ إضافة</span>
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </section>
    `).join('');
  }

  // ================= البحث عن صنف بالمعرف =================
  function findItemById(id) {
    for (const feat of MENU_DATA.featuredItems) {
      if (feat.id === id) return feat;
    }
    for (const cat of MENU_DATA.categories) {
      for (const sub of cat.subcategories) {
        for (const item of sub.items) {
          if (item.id === id) return item;
        }
      }
    }
    return null;
  }

  // ================= إضافة صنف إلى السلة =================
  function handleAddToCart(id) {
    const item = findItemById(id);
    if (!item) return;

    // إذا كان للصنف خيارات (مثل نصف/حبة، نوع الرز)، نفتح نافذة الخيارات
    if (item.options && item.options.length > 0) {
      openOptionsModal(item);
      return;
    }

    addToCartDirectly(item, item.portion || '', item.price);
  }

  function addToCartDirectly(item, selectedOption, price) {
    const cartItemId = `${item.id}-${selectedOption}`;
    const existingIndex = state.cart.findIndex(i => i.cartItemId === cartItemId);

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += 1;
    } else {
      state.cart.push({
        cartItemId,
        id: item.id,
        name: item.name,
        option: selectedOption,
        price: price,
        quantity: 1
      });
    }

    saveCart();
    renderCart();
    showToast(`تمت إضافة "${item.name}" إلى السلة`);
  }

  // ================= نافذة الخيارات =================
  function openOptionsModal(item) {
    state.selectedItemForModal = item;
    elements.modalTitle.textContent = item.name;
    elements.modalOptionsList.innerHTML = item.options.map(opt => `
      <button class="option-btn" onclick="window.app.selectOptionAndAdd('${opt.name}', ${opt.price})">
        <span>${opt.name}</span>
        <span>${opt.price} ${MENU_DATA.restaurant.currency}</span>
      </button>
    `).join('');
    elements.optionsModal.classList.add('active');
  }

  function closeOptionsModal() {
    elements.optionsModal.classList.remove('active');
    state.selectedItemForModal = null;
  }

  function selectOptionAndAdd(optionName, price) {
    if (state.selectedItemForModal) {
      addToCartDirectly(state.selectedItemForModal, optionName, price);
      closeOptionsModal();
    }
  }

  // ================= إدارة وتحديث السلة =================
  function updateItemQty(cartItemId, delta) {
    const index = state.cart.findIndex(i => i.cartItemId === cartItemId);
    if (index === -1) return;

    state.cart[index].quantity += delta;
    if (state.cart[index].quantity <= 0) {
      state.cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  }

  function deleteItem(cartItemId) {
    state.cart = state.cart.filter(i => i.cartItemId !== cartItemId);
    saveCart();
    renderCart();
    showToast('تم حذف الصنف من السلة');
  }

  function saveCart() {
    localStorage.setItem('restaurant_cart', JSON.stringify(state.cart));
  }

  function calculateTotal() {
    return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  function getTotalItemsCount() {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  // ================= رسم واجهة السلة =================
  function renderCart() {
    const totalCount = getTotalItemsCount();
    const totalAmount = calculateTotal();

    // تحديث الشارات
    if (elements.cartCounterBadge) {
      elements.cartCounterBadge.textContent = totalCount;
    }
    if (elements.floatingCartCount) {
      elements.floatingCartCount.textContent = totalCount;
    }

    // عرض عناصر السلة
    if (!elements.cartItemsList) return;

    if (state.cart.length === 0) {
      elements.cartItemsList.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">🛒</div>
          <h4>السلة فارغة حالياً</h4>
          <p>اختر ما تشتهيه من قائمتنا الشهية وسيظهر طلبك هنا</p>
        </div>
      `;
      elements.cartTotal.textContent = `0 ${MENU_DATA.restaurant.currency}`;
      elements.whatsappCheckoutBtn.disabled = true;
      return;
    }

    elements.whatsappCheckoutBtn.disabled = false;
    elements.cartTotal.textContent = `${totalAmount} ${MENU_DATA.restaurant.currency}`;

    elements.cartItemsList.innerHTML = state.cart.map(item => `
      <div class="cart-item-row">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          ${item.option ? `<div class="cart-item-subtext">${item.option}</div>` : ''}
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="window.app.updateItemQty('${item.cartItemId}', -1)" title="نقص الكمية">-</button>
          <span class="qty-count">${item.quantity}</span>
          <button class="qty-btn" onclick="window.app.updateItemQty('${item.cartItemId}', 1)" title="زيادة الكمية">+</button>
        </div>
        <div class="cart-item-price">${item.price * item.quantity} ${MENU_DATA.restaurant.currency}</div>
        <button class="delete-item-btn" onclick="window.app.deleteItem('${item.cartItemId}')" title="حذف الصنف">🗑️</button>
      </div>
    `).join('');
  }

  // ================= تجهيز رسالة الواتساب وإرسال الطلب =================
  function sendOrderViaWhatsApp() {
    if (state.cart.length === 0) {
      showToast('السلة فارغة، الرجاء اختيار وجباتك أولاً');
      return;
    }

    const totalAmount = calculateTotal();
    const notes = elements.cartNotes ? elements.cartNotes.value.trim() : '';

    let message = `🍽️ *طلب جديد من الموقع الإلكتروني*\n`;
    message += `------------------------------------\n`;

    state.cart.forEach((item, index) => {
      const optionText = item.option ? ` (${item.option})` : '';
      message += `${index + 1}. *${item.name}*${optionText}\n`;
      message += `   - الكمية: ${item.quantity}\n`;
      message += `   - السعر: ${item.price * item.quantity} ${MENU_DATA.restaurant.currency}\n`;
    });

    message += `------------------------------------\n`;
    message += `💰 *الإجمالي النهائي:* ${totalAmount} ${MENU_DATA.restaurant.currency}\n`;

    if (notes) {
      message += `📝 *ملاحظات الطلب:* ${notes}\n`;
    }

    message += `------------------------------------\n`;
    message += `📍 موقع العميل / تفاصيل التوصيل: (يرجى إرسال الموقع)`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${MENU_DATA.restaurant.whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  }

  // ================= التنبيهات المنبثقة (Toast) =================
  let toastTimeout;
  function showToast(message) {
    if (!elements.toast) return;
    elements.toast.textContent = message;
    elements.toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      elements.toast.classList.remove('show');
    }, 2500);
  }

  // ================= مستمعات الأحداث (Event Listeners) =================
  function setupEventListeners() {
    // البحث الفوري
    if (elements.searchInput) {
      elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderMenu();
      });
    }

    // حفظ الملاحظات
    if (elements.cartNotes) {
      elements.cartNotes.value = state.notes;
      elements.cartNotes.addEventListener('input', (e) => {
        state.notes = e.target.value;
        localStorage.setItem('restaurant_notes', state.notes);
      });
    }

    // زر إرسال الطلب عبر الواتساب
    if (elements.whatsappCheckoutBtn) {
      elements.whatsappCheckoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        sendOrderViaWhatsApp();
      });
    }

    // إغلاق النافذة المنبثقة
    if (elements.closeModalBtn) {
      elements.closeModalBtn.addEventListener('click', closeOptionsModal);
    }
    if (elements.optionsModal) {
      elements.optionsModal.addEventListener('click', (e) => {
        if (e.target === elements.optionsModal) closeOptionsModal();
      });
    }

    // تحديث التبويب النشط عند التمرير
    window.addEventListener('scroll', () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.pageYOffset;

      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          elements.navTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('href') === `#${sectionId}`) {
              tab.classList.add('active');
            }
          });
        }
      });
    });
  }

  // تصدير الدوال للنافذة العامة لاستدعائها من HTML
  window.app = {
    handleAddToCart,
    updateItemQty,
    deleteItem,
    selectOptionAndAdd,
    sendOrderViaWhatsApp
  };
});
