/* ============================================
   إشراقة — عيادة طب الأسنان
   JavaScript — All functionality
   ============================================ */

// ---- WHATSAPP NUMBER (replace with real number) ----
const WHATSAPP_NUMBER = "212600000000";

// ---- ADMINISTRATIVE FEE ----
const DELIVERY_FEE = 0;

// ---- SERVICE DATA ----
const products = [
  // العلاجات الأساسية
  {
    id: 1,
    name: "الاستشارة والتشخيص",
    category: "general",
    description: "فحص شامل، صورة إشعاعية للمراقبة وخطة علاج مخصصة",
    price: 150,
    image: "images/clinic/service-consultation.svg?v=4",
    extras: [
      { name: "صورة بانورامية", price: 200 },
      { name: "تصوير ثلاثي الأبعاد", price: 350 }
    ]
  },
  {
    id: 2,
    name: "إزالة الجير والتنظيف",
    category: "general",
    description: "إزالة الجير والبلاك، تلميع وإرشادات العناية بالفم",
    price: 250,
    image: "images/clinic/service-cleaning.svg?v=4",
    extras: [
      { name: "تلميع معمق", price: 100 },
      { name: "غسول فم", price: 50 }
    ]
  },
  {
    id: 3,
    name: "علاج التسوس",
    category: "general",
    description: "حشو تجميلي للسن المصاب تحت تخدير موضعي",
    price: 400,
    image: "images/clinic/service-consultation.svg?v=4",
    extras: [
      { name: "حشو تجميلي", price: 150 },
      { name: "تخدير معزز", price: 50 }
    ]
  },
  {
    id: 4,
    name: "علاج جذور الأسنان",
    category: "general",
    description: "سحب العصب وعلاج القنوات لإنقاذ السن",
    price: 900,
    image: "images/clinic/service-consultation.svg?v=4",
    extras: [
      { name: "صورة إشعاعية للمراقبة", price: 100 }
    ]
  },
  // تجميل الأسنان
  {
    id: 5,
    name: "تبييض الأسنان",
    category: "cosmetic",
    description: "تبييض احترافي في العيادة للحصول على ابتسامة مشرقة",
    price: 1200,
    image: "images/clinic/service-whitening.svg?v=4",
    extras: [
      { name: "جلسة متابعة", price: 400 },
      { name: "قوالب الحفاظ", price: 300 }
    ]
  },
  {
    id: 6,
    name: "عدسات الأسنان الخزفية",
    category: "cosmetic",
    description: "عدسات مصنوعة حسب المقاس لتصحيح شكل ولون الأسنان",
    price: 2500,
    image: "images/clinic/service-whitening.svg?v=4",
    extras: [
      { name: "تقييم جمالي", price: 150 }
    ]
  },
  // تقويم الأسنان
  {
    id: 7,
    name: "استشارة تقويم الأسنان",
    category: "ortho",
    description: "دراسة اصطفاف الأسنان وعرض سعر مخصص",
    price: 200,
    image: "images/clinic/service-braces.svg?v=4",
    extras: [
      { name: "بصمة رقمية", price: 150 }
    ]
  },
  {
    id: 8,
    name: "تقويم الأسنان",
    category: "ortho",
    description: "علاج تقويم كامل مع متابعة منتظمة",
    price: 3500,
    image: "images/clinic/service-braces.svg?v=4",
    extras: [
      { name: "متابعة شهرية", price: 250 },
      { name: "قوالب نهائية", price: 400 }
    ]
  },
  // الجراحة والزرع
  {
    id: 9,
    name: "زرع الأسنان",
    category: "surgery",
    description: "تعويض السن المفقود بزرعة من التيتانيوم",
    price: 4500,
    image: "images/clinic/service-implants.svg?v=4",
    extras: [
      { name: "ترقيع العظم", price: 800 },
      { name: "دعامة خزفية", price: 600 }
    ]
  },
  {
    id: 10,
    name: "خلع الأسنان",
    category: "surgery",
    description: "خلع بسيط أو جراحي تحت تخدير موضعي",
    price: 600,
    image: "images/clinic/service-implants.svg?v=4",
    extras: [
      { name: "صورة إشعاعية", price: 200 },
      { name: "علاج ما بعد الخلع", price: 150 }
    ]
  },
  // طب أسنان الأطفال
  {
    id: 11,
    name: "فحص أسنان الأطفال",
    category: "kids",
    description: "زيارة أولى مناسبة للأطفال والوقاية",
    price: 200,
    image: "images/clinic/service-consultation.svg?v=4",
    extras: [
      { name: "سد الشقوق", price: 150 },
      { name: "تطبيق الفلور", price: 100 }
    ]
  },
  // الحالات المستعجلة
  {
    id: 12,
    name: "طوارئ الأسنان",
    category: "emergency",
    description: "علاج سريع للألم والإصابات",
    price: 300,
    image: "images/clinic/service-emergency.svg?v=4",
    extras: [
      { name: "صورة إشعاعية عاجلة", price: 200 },
      { name: "علاج فوري", price: 400 }
    ]
  }
];

// ---- STATE ----
let cart = [];
let activeCategory = null;
let currentView = "home";
let searchQuery = "";
let modalProduct = null;
let modalQuantity = 1;
let modalExtras = [];

// ---- DOM HELPERS ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---- VIEWPORT HELPER ----
function isDesktop() {
  return window.innerWidth >= 960;
}

// ---- DOM ELEMENTS ----
const productsGrid = $("#productsGrid");
const productsEmpty = $("#productsEmpty");
const searchInput = $("#searchInput");
const searchClear = $("#searchClear");
const productsSearchInput = $("#productsSearchInput");
const productsSearchClear = $("#productsSearchClear");
const categoriesSidebar = $("#categoriesSidebar");
const cartToggle = $("#cartToggle");
const cartCount = $("#cartCount");
const header = $("#header");

// Desktop sidebar cart
const cartSidebar = $("#cartSidebar");
const cartSidebarEmpty = $("#cartSidebarEmpty");
const cartSidebarItems = $("#cartSidebarItems");
const cartSidebarFooter = $("#cartSidebarFooter");
const cartSidebarSubtotal = $("#cartSidebarSubtotal");
const cartSidebarDelivery = $("#cartSidebarDelivery");
const cartSidebarTotal = $("#cartSidebarTotal");
const sidebarCheckoutBtn = $("#sidebarCheckoutBtn");

// Mobile drawer cart
const cartOverlay = $("#cartOverlay");
const cartDrawer = $("#cartDrawer");
const cartClose = $("#cartClose");
const cartEmpty = $("#cartEmpty");
const cartItems = $("#cartItems");
const cartFooter = $("#cartFooter");
const cartSubtotal = $("#cartSubtotal");
const cartDelivery = $("#cartDelivery");
const cartTotal = $("#cartTotal");
const checkoutBtn = $("#checkoutBtn");

// FAB
const fabCart = $("#fabCart");
const fabCartCount = $("#fabCartCount");

// Checkout
const checkoutOverlay = $("#checkoutOverlay");
const checkoutBack = $("#checkoutBack");
const checkoutItems = $("#checkoutItems");
const checkoutSubtotal = $("#checkoutSubtotal");
const checkoutDelivery = $("#checkoutDelivery");
const checkoutTotal = $("#checkoutTotal");
const checkoutForm = $("#checkoutForm");

// Date picker
const apptDateInput = $("#apptDate");
const datepicker = $("#datepicker");
const datepickerToggle = $("#datepickerToggle");
const datepickerPanel = $("#datepickerPanel");
const dpPrev = $("#dpPrev");
const dpNext = $("#dpNext");
const dpMonth = $("#dpMonth");
const dpWeekdays = $("#dpWeekdays");
const dpDays = $("#dpDays");

// Modal
// Views
const homeView = $("#homeView");
const homeCategories = $("#homeCategories");
const categoryView = $("#categoryView");
const backToServices = $("#backToServices");

// Home desktop sidebar cart
const homeCartSidebar = $("#homeCartSidebar");
const homeCartSidebarEmpty = $("#homeCartSidebarEmpty");
const homeCartSidebarItems = $("#homeCartSidebarItems");
const homeCartSidebarFooter = $("#homeCartSidebarFooter");
const homeCartSidebarSubtotal = $("#homeCartSidebarSubtotal");
const homeCartSidebarDelivery = $("#homeCartSidebarDelivery");
const homeCartSidebarTotal = $("#homeCartSidebarTotal");
const homeCartCheckoutBtn = $("#homeCartCheckoutBtn");

// Product modal
const productModal = $("#productModal");
const modalClose = $("#modalClose");
const modalImage = $("#modalImage");
const modalCategory = $("#modalCategory");
const modalTitle = $("#modalTitle");
const modalDesc = $("#modalDesc");
const modalPrice = $("#modalPrice");
const modalExtrasWrap = $("#modalExtras");
const modalQtyValue = $("#modalQtyValue");
const modalQtyMinus = $("#modalQtyMinus");
const modalQtyPlus = $("#modalQtyPlus");
const modalAddToCart = $("#modalAddToCart");
const modalTotalPrice = $("#modalTotalPrice");

// Toast
const toast = $("#toast");
const toastText = $("#toastText");

// ---- CATEGORY LABELS ----
const categoryLabels = {
  general: "العلاجات الأساسية",
  cosmetic: "تجميل الأسنان",
  ortho: "تقويم الأسنان",
  surgery: "الجراحة والزرع",
  kids: "طب أسنان الأطفال",
  emergency: "الحالات المستعجلة"
};

// ---- CATEGORY LIST ----
const categoryList = [
  { id: "general", label: "العلاجات الأساسية" },
  { id: "cosmetic", label: "تجميل الأسنان" },
  { id: "ortho", label: "تقويم الأسنان" },
  { id: "surgery", label: "الجراحة والزرع" },
  { id: "kids", label: "طب أسنان الأطفال" },
  { id: "emergency", label: "الحالات المستعجلة" }
];

// ---- CATEGORY REPRESENTATIVE IMAGE ----
const categoryImageOverrides = {
  general: "images/clinic/m5.png?v=5",
  cosmetic: "images/clinic/m3.png?v=5",
  ortho: "images/clinic/m1.png?v=5",
  surgery: "images/clinic/m2.png?v=5",
  kids: "images/clinic/m4.png?v=5",
  emergency: "images/clinic/m6.png?v=5"
};
const categoryImages = {};
categoryList.forEach((c) => {
  if (categoryImageOverrides[c.id]) {
    categoryImages[c.id] = categoryImageOverrides[c.id];
  } else {
    const first = products.find((p) => p.category === c.id);
    categoryImages[c.id] = first ? first.image : "";
  }
});

// ---- CATEGORY EMOJI (decorative) ----
const categoryEmojis = {
  general: "🦷",
  cosmetic: "✨",
  ortho: "😁",
  surgery: "🔬",
  kids: "🧒",
  emergency: "🚨"
};

// ============================================
// INIT
// ============================================
function init() {
  loadCart();

  const footerYear = document.getElementById("footerYear");
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  // URL routing: ?category= opens that category, otherwise home
  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get("category");
  if (categoryParam && categoryLabels[categoryParam.toLowerCase()]) {
    showCategoryView(categoryParam.toLowerCase());
  } else {
    showHomeView();
  }

  updateCartUI();
  bindEvents();
  checkScrollFab();
}

// ============================================
// LOCALSTORAGE
// ============================================
function loadCart() {
  try {
    const saved = localStorage.getItem("eclat_selection");
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }
}

function saveCart() {
  localStorage.setItem("eclat_selection", JSON.stringify(cart));
}

// ============================================
// CATEGORY COUNT
// ============================================
function categoryCount(cat) {
  if (cat === "all") return products.length;
  return products.filter((p) => p.category === cat).length;
}

// ============================================
// RENDER CATEGORY SIDEBAR
// ============================================
function renderCategories() {
  categoriesSidebar.innerHTML = categoryList.map((c) => `
    <button class="categories-btn${activeCategory === c.id ? " active" : ""}" data-category="${c.id}">
      <span class="categories-btn__name">${c.label}</span>
      <span class="categories-btn__count">${categoryCount(c.id)}</span>
    </button>
  `).join("");
}

// ============================================
// RENDER HOME CATEGORY CARDS
// ============================================
function renderHomeCategories() {
  homeCategories.innerHTML = categoryList.map((c) => `
    <button class="home-cat-card" data-category="${c.id}">
      <span class="home-cat-card__name">${c.label}</span>
      <img class="home-cat-card__image" src="${categoryImages[c.id]}" alt="${c.label}" loading="lazy">
    </button>
  `).join("");
}

// ============================================
// VIEW SWITCHING (home <-> category)
// ============================================
function showHomeView() {
  currentView = "home";
  activeCategory = null;
  homeView.style.display = "";
  categoryView.style.display = "none";
  renderHomeCategories();
  // Keep URL clean on home (base URL)
  if (window.location.search) {
    history.replaceState(null, "", window.location.pathname);
  }
}

function showCategoryView(cat) {
  currentView = "category";
  activeCategory = cat || null;
  homeView.style.display = "none";
  categoryView.style.display = "";
  searchQuery = "";
  searchInput.value = "";
  searchClear.style.display = "none";
  productsSearchInput.value = "";
  productsSearchClear.style.display = "none";
  renderCategories();
  renderProducts();
  // Reflect category in URL
  if (activeCategory) {
    history.replaceState(null, "", `?category=${encodeURIComponent(activeCategory)}`);
  } else {
    history.replaceState(null, "", window.location.pathname);
  }
}
// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts() {
  renderCategories();

  const filtered = products.filter((p) => {
    const matchCategory = activeCategory === null || p.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    productsGrid.style.display = "none";
    productsEmpty.style.display = "block";
    return;
  }

  productsGrid.style.display = "";
  productsEmpty.style.display = "none";

  productsGrid.innerHTML = filtered.map((p) => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__image-wrap">
        <img class="product-card__image" src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${p.description}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${p.price} درهم</span>
          <button class="product-card__add" data-id="${p.id}" aria-label="أضف ${p.name} إلى اختياراتي">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

// ============================================
// BIND EVENTS
// ============================================
function bindEvents() {
  // Categories (sidebar)
  categoriesSidebar.addEventListener("click", (e) => {
    const btn = e.target.closest(".categories-btn");
    if (!btn) return;
    const cat = btn.dataset.category;
    if (activeCategory === cat) return;
    activeCategory = cat;
    renderCategories();
    renderProducts();
    if (activeCategory) {
      history.replaceState(null, "", `?category=${encodeURIComponent(activeCategory)}`);
    }
  });

  // Home category cards -> switch to category view
  homeCategories.addEventListener("click", (e) => {
    const card = e.target.closest(".home-cat-card");
    if (!card) return;
    showCategoryView(card.dataset.category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Back to home
  backToServices.addEventListener("click", () => {
    showHomeView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Search (header)
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    searchClear.style.display = searchQuery ? "flex" : "none";
    if (productsSearchInput) productsSearchInput.value = searchQuery;
    if (productsSearchClear) productsSearchClear.style.display = searchQuery ? "flex" : "none";
    // If searching from home, jump into the category view (all services)
    if (currentView === "home" && searchQuery) {
      showCategoryView(null);
    }
    renderProducts();
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    searchClear.style.display = "none";
    if (productsSearchInput) { productsSearchInput.value = ""; }
    if (productsSearchClear) { productsSearchClear.style.display = "none"; }
    // If no category was selected (search opened the view), return home
    if (activeCategory === null) { showHomeView(); }
    renderProducts();
    searchInput.focus();
  });

  // Search (products toolbar)
  productsSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    productsSearchClear.style.display = searchQuery ? "flex" : "none";
    searchInput.value = searchQuery;
    searchClear.style.display = searchQuery ? "flex" : "none";
    renderProducts();
  });

  productsSearchClear.addEventListener("click", () => {
    productsSearchInput.value = "";
    searchQuery = "";
    productsSearchClear.style.display = "none";
    searchInput.value = "";
    searchClear.style.display = "none";
    if (activeCategory === null) { showHomeView(); }
    renderProducts();
    productsSearchInput.focus();
  });

  // Product click — open modal or quick add
  productsGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".product-card__add");
    const card = e.target.closest(".product-card");

    if (addBtn) {
      e.stopPropagation();
      const id = parseInt(addBtn.dataset.id);
      quickAddToCart(id);
      addBtn.classList.add("bounce");
      setTimeout(() => addBtn.classList.remove("bounce"), 400);
      return;
    }

    if (card) {
      const id = parseInt(card.dataset.id);
      openProductModal(id);
    }
  });

  // Cart toggle (header)
  cartToggle.addEventListener("click", openCart);

  // FAB cart (mobile)
  fabCart.addEventListener("click", openCart);

  // Mobile drawer close
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // Checkout buttons (both sidebar and drawer)
  sidebarCheckoutBtn.addEventListener("click", openCheckout);
  checkoutBtn.addEventListener("click", openCheckout);
  homeCartCheckoutBtn.addEventListener("click", openCheckout);


  // Modal
  modalClose.addEventListener("click", closeProductModal);
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) closeProductModal();
  });

  modalQtyMinus.addEventListener("click", () => {
    if (modalQuantity > 1) {
      modalQuantity--;
      modalQtyValue.textContent = modalQuantity;
      updateModalTotal();
    }
  });

  modalQtyPlus.addEventListener("click", () => {
    if (modalQuantity < 20) {
      modalQuantity++;
      modalQtyValue.textContent = modalQuantity;
      updateModalTotal();
    }
  });

  modalAddToCart.addEventListener("click", addFromModal);

  // Checkout
  checkoutBack.addEventListener("click", closeCheckout);
  checkoutForm.addEventListener("submit", sendWhatsAppOrder);

  // Date picker
  datepickerToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (datepickerPanel.hidden) {
      openDatepicker();
    } else {
      closeDatepicker();
    }
  });
  apptDateInput.addEventListener("click", () => {
    if (datepickerPanel.hidden) openDatepicker();
  });
  dpPrev.addEventListener("click", () => {
    dpViewDate.setMonth(dpViewDate.getMonth() - 1);
    renderDatepicker();
  });
  dpNext.addEventListener("click", () => {
    dpViewDate.setMonth(dpViewDate.getMonth() + 1);
    renderDatepicker();
  });
  dpDays.addEventListener("click", (e) => {
    const btn = e.target.closest(".datepicker__day[data-date]");
    if (!btn || btn.disabled) return;
    apptDateInput.value = btn.dataset.date;
    apptDateInput.classList.remove("error");
    closeDatepicker();
  });
  document.addEventListener("click", (e) => {
    if (!datepicker.contains(e.target)) closeDatepicker();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDatepicker();
  });

  // Scroll effects
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
    checkScrollFab();
  });
}

// ============================================
// FAB VISIBILITY
// ============================================
function checkScrollFab() {
  if (isDesktop()) {
    fabCart.style.display = "none";
    return;
  }
  // Mobile: navbar is hidden, always show the floating cart button
  fabCart.style.display = "flex";
}

// ============================================
// QUICK ADD (from card + button)
// ============================================
function quickAddToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId && item.extras.length === 0);
  if (existing) {
    showToast(`${product.name} موجود مسبقاً في اختياراتي`);
    return;
  }

  cart.push({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    quantity: 1,
    extras: []
  });

  saveCart();
  updateCartUI();
  showToast(`${product.name} أُضيف إلى اختياراتي`);
}

// ============================================
// PRODUCT MODAL
// ============================================
function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  modalProduct = product;
  modalQuantity = 1;
  modalExtras = [];

  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalCategory.textContent = categoryLabels[product.category] || product.category;
  modalTitle.textContent = product.name;
  modalDesc.textContent = product.description;
  modalPrice.textContent = `${product.price} درهم`;
  modalQtyValue.textContent = "1";

  // Render extras
  if (product.extras && product.extras.length > 0) {
    modalExtrasWrap.innerHTML = `
      <h4 class="modal__extras-title">خيارات</h4>
      ${product.extras.map((ex, i) => `
        <label class="modal__extra" data-index="${i}">
          <span class="modal__extra-check"></span>
          <span class="modal__extra-label">${ex.name}</span>
          <span class="modal__extra-price">+${ex.price} درهم</span>
        </label>
      `).join("")}
    `;
    modalExtrasWrap.style.display = "";
  } else {
    modalExtrasWrap.innerHTML = "";
    modalExtrasWrap.style.display = "none";
  }

  // Bind extra toggles (simplified rebuild approach)
  modalExtrasWrap.querySelectorAll(".modal__extra").forEach((el) => {
    el.addEventListener("click", () => {
      el.classList.toggle("selected");
      modalExtras = [];
      modalExtrasWrap.querySelectorAll(".modal__extra.selected").forEach((sel) => {
        modalExtras.push(product.extras[parseInt(sel.dataset.index)]);
      });
      updateModalTotal();
    });
  });

  updateModalTotal();
  productModal.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  productModal.classList.remove("active");
  document.body.classList.remove("modal-open");
  modalProduct = null;
}

function updateModalTotal() {
  if (!modalProduct) return;
  let extrasTotal = modalExtras.reduce((sum, ex) => sum + ex.price, 0);
  let total = modalProduct.price + extrasTotal;
  modalTotalPrice.textContent = `${total} درهم`;
}

function addFromModal() {
  if (!modalProduct) return;

  const extrasKey = modalExtras.map((e) => e.name).sort().join("|");
  const exists = cart.find((i) => i.id === modalProduct.id && i.extras.map((e) => e.name).sort().join("|") === extrasKey);
  if (exists) {
    showToast("هذا العلاج موجود مسبقاً في اختياراتي");
    closeProductModal();
    return;
  }

  const item = {
    id: modalProduct.id,
    name: modalProduct.name,
    price: modalProduct.price,
    image: modalProduct.image,
    quantity: 1,
    extras: [...modalExtras]
  };

  cart.push(item);
  saveCart();
  updateCartUI();
  closeProductModal();
  showToast(`${item.name} أُضيف إلى اختياراتي`);
}

// ============================================
// CART RENDERING HELPER
// Renders cart content into a given container set
// ============================================
function renderCartTo(emptyEl, itemsEl, footerEl, subtotalEl, deliveryEl, totalEl) {
  if (cart.length === 0) {
    emptyEl.style.display = "flex";
    itemsEl.style.display = "none";
    footerEl.style.display = "none";
    return;
  }

  emptyEl.style.display = "none";
  itemsEl.style.display = "";
  footerEl.style.display = "";

  itemsEl.innerHTML = cart.map((item, idx) => {
    const extrasLabel = item.extras.length > 0
      ? item.extras.map((e) => e.name).join(", ")
      : "";
    const extrasTotal = item.extras.reduce((s, e) => s + e.price, 0);
    const lineTotal = (item.price + extrasTotal) * item.quantity;
    const originalPrice = item.price + extrasTotal;

    return `
      <div class="cart-item" data-index="${idx}">
        <img class="cart-item__image" src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="cart-item__info">
          <div class="cart-item__top">
            <span class="cart-item__name">${item.name}</span>
            <span class="cart-item__original">${originalPrice} درهم</span>
          </div>
          <div class="cart-item__details">
            <div class="cart-item__name-price">
              <span class="cart-item__name-price-name">${item.name}</span>
              <span class="cart-item__name-price-price">${originalPrice} درهم</span>
            </div>
            ${extrasLabel ? `<p class="cart-item__remark">+ ${extrasLabel}</p>` : ""}
            <p class="cart-item__unit">سعر الوحدة : ${originalPrice} درهم</p>
          </div>
          <div class="cart-item__bottom">
            <span class="cart-item__price">${lineTotal} درهم</span>
            <div class="cart-item__controls">
              <button class="cart-item__delete" data-index="${idx}" aria-label="حذف">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
              <button class="cart-item__qty-btn" data-action="minus" data-index="${idx}" aria-label="تقليل">&minus;</button>
              <span class="cart-item__qty-val">${item.quantity}</span>
              <button class="cart-item__qty-btn" data-action="plus" data-index="${idx}" aria-label="زيادة">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Bind quantity controls
  itemsEl.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.index);
      const action = btn.dataset.action;
      if (action === "plus") {
        cart[idx].quantity = Math.min(cart[idx].quantity + 1, 20);
      } else if (action === "minus") {
        if (cart[idx].quantity > 1) {
          cart[idx].quantity--;
        } else {
          cart.splice(idx, 1);
        }
      }
      saveCart();
      updateCartUI();
    });
  });

  // Bind delete buttons
  itemsEl.querySelectorAll(".cart-item__delete").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.index);
      cart.splice(idx, 1);
      saveCart();
      updateCartUI();
    });
  });

  // Calculate and update summary
  const subtotal = cart.reduce((sum, item) => {
    const extrasPrice = item.extras.reduce((s, e) => s + e.price, 0);
    return sum + (item.price + extrasPrice) * item.quantity;
  }, 0);

  subtotalEl.textContent = `${subtotal} درهم`;
  deliveryEl.textContent = "عند الزيارة";
  totalEl.textContent = `${subtotal} درهم`;
}

// ============================================
// UPDATE CART UI (renders to both containers)
// ============================================
function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Update counter badges
  cartCount.textContent = totalItems;
  cartCount.classList.toggle("visible", totalItems > 0);
  fabCartCount.textContent = totalItems;

  // FAB visibility
  checkScrollFab();

  // Render to desktop sidebar (category view)
  renderCartTo(
    cartSidebarEmpty, cartSidebarItems, cartSidebarFooter,
    cartSidebarSubtotal, cartSidebarDelivery, cartSidebarTotal
  );

  // Render to home desktop sidebar
  renderCartTo(
    homeCartSidebarEmpty, homeCartSidebarItems, homeCartSidebarFooter,
    homeCartSidebarSubtotal, homeCartSidebarDelivery, homeCartSidebarTotal
  );

  // Render to mobile drawer
  renderCartTo(
    cartEmpty, cartItems, cartFooter,
    cartSubtotal, cartDelivery, cartTotal
  );
}

// ============================================
// CART OPEN/CLOSE
// ============================================
function openCart() {
  if (isDesktop()) {
    // Scroll to the visible sticky sidebar cart
    const target = currentView === "home" ? homeCartSidebar : cartSidebar;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    // Mobile: reveal the hidden cart (toggle) and scroll to it
    const target = currentView === "home" ? homeCartSidebar : cartSidebar;
    const willShow = !target.classList.contains("show");
    target.classList.toggle("show", willShow);
    if (willShow) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function closeCart() {
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.classList.remove("cart-open");
}

// ============================================
// CHECKOUT
// ============================================
function openCheckout() {
  if (cart.length === 0) return;

  closeCart();

  const subtotal = cart.reduce((sum, item) => {
    const extrasPrice = item.extras.reduce((s, e) => s + e.price, 0);
    return sum + (item.price + extrasPrice) * item.quantity;
  }, 0);

  // Render checkout items
  checkoutItems.innerHTML = cart.map((item) => {
    const extrasLabel = item.extras.length > 0
      ? ` (${item.extras.map((e) => e.name).join(", ")})`
      : "";
    const lineTotal = (item.price + item.extras.reduce((s, e) => s + e.price, 0)) * item.quantity;
    return `
      <div class="checkout__summary-item">
        <div>
          <span class="checkout__summary-item-name">${item.name}${extrasLabel}</span>
          <span class="checkout__summary-item-qty"> × ${item.quantity}</span>
        </div>
        <span class="checkout__summary-item-price">${lineTotal} درهم</span>
      </div>
    `;
  }).join("");

  checkoutSubtotal.textContent = `${subtotal} درهم`;
  checkoutDelivery.textContent = "عند الزيارة";
  checkoutTotal.textContent = `${subtotal} درهم`;

  checkoutOverlay.classList.add("active");
  document.body.classList.add("modal-open");

  // Only allow future appointment dates
  const now = new Date();
  dpViewDate = new Date(now.getFullYear(), now.getMonth(), 1);
  apptDateInput.value = "";
  apptDateInput.classList.remove("error");
  renderDatepicker();
  closeDatepicker();
  $("#apptTime").value = "";

  // Pre-fill from saved info
  try {
    const info = JSON.parse(localStorage.getItem("eclat_patient"));
    if (info) {
      $("#custName").value = info.name || "";
      $("#custPhone").value = info.phone || "";
    }
  } catch (e) { /* ignore */ }
}

function closeCheckout() {
  checkoutOverlay.classList.remove("active");
  document.body.classList.remove("modal-open");
  closeDatepicker();
}

// ============================================
// CUSTOM DATE PICKER (works on mobile)
// ============================================
const DP_MONTHS = [
  "يناير", "فبراير", "مارس", "أبريل", "ماي", "يونيو",
  "يوليوز", "غشت", "شتنبر", "أكتوبر", "نونبر", "دجنبر"
];
const DP_WEEKDAYS = ["إث", "ثل", "أر", "خم", "جم", "سب", "أح"];
let dpViewDate = new Date();

function dpToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function dpISO(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function openDatepicker() {
  const val = apptDateInput.value;
  const base = val ? new Date(`${val}T00:00:00`) : new Date();
  dpViewDate = new Date(base.getFullYear(), base.getMonth(), 1);
  renderDatepicker();
  datepickerPanel.hidden = false;
  datepickerToggle.setAttribute("aria-expanded", "true");
}

function closeDatepicker() {
  if (!datepickerPanel) return;
  datepickerPanel.hidden = true;
  datepickerToggle.setAttribute("aria-expanded", "false");
}

function renderDatepicker() {
  const year = dpViewDate.getFullYear();
  const month = dpViewDate.getMonth();
  dpMonth.textContent = `${DP_MONTHS[month]} ${year}`;
  dpWeekdays.innerHTML = DP_WEEKDAYS.map((d) => `<span>${d}</span>`).join("");

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // week starts on Monday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const selected = apptDateInput.value;
  const today = dpToday();

  let html = "";
  for (let i = startOffset - 1; i >= 0; i--) {
    html += `<button type="button" class="datepicker__day is-muted" disabled>${daysInPrevMonth - i}</button>`;
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const iso = dpISO(date);
    const isPast = date < today;
    const isToday = date.getTime() === today.getTime();
    const isSelected = iso === selected;
    const cls = [
      "datepicker__day",
      isToday ? "is-today" : "",
      isSelected ? "is-selected" : ""
    ].filter(Boolean).join(" ");
    html += `<button type="button" class="${cls}" data-date="${iso}"${isPast ? " disabled" : ""}>${d}</button>`;
  }
  const trailing = (7 - ((startOffset + daysInMonth) % 7)) % 7;
  for (let d = 1; d <= trailing; d++) {
    html += `<button type="button" class="datepicker__day is-muted" disabled>${d}</button>`;
  }
  dpDays.innerHTML = html;
}

// ============================================
// SEND WHATSAPP APPOINTMENT REQUEST
// ============================================
function sendWhatsAppOrder(e) {
  e.preventDefault();

  const name = $("#custName").value.trim();
  const phone = $("#custPhone").value.trim();
  const apptDateEl = $("#apptDate");
  const apptTimeEl = $("#apptTime");
  const apptDate = apptDateEl.value;
  const apptTime = apptTimeEl.value;

  // Validate required fields
  let valid = true;
  const fields = [
    { el: $("#custName"), val: name },
    { el: $("#custPhone"), val: phone },
    { el: apptDateEl, val: apptDate },
    { el: apptTimeEl, val: apptTime }
  ];

  fields.forEach((f) => {
    f.el.classList.remove("error");
    if (!f.val) {
      f.el.classList.add("error");
      valid = false;
    }
  });

  if (!valid) {
    showToast("يرجى ملء جميع الحقول المطلوبة");
    return;
  }

  const selectedDate = new Date(`${apptDate}T00:00:00`);
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  if (selectedDate < startOfToday) {
    apptDateEl.classList.add("error");
    showToast("يرجى اختيار تاريخ قادم");
    return;
  }

  // Save patient info for next time
  localStorage.setItem("eclat_patient", JSON.stringify({ name, phone }));

  // Build WhatsApp message
  const subtotal = cart.reduce((sum, item) => {
    const extrasPrice = item.extras.reduce((s, e) => s + e.price, 0);
    return sum + (item.price + extrasPrice) * item.quantity;
  }, 0);
  const total = subtotal + DELIVERY_FEE;
  const formattedDate = selectedDate.toLocaleDateString("ar-MA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const lines = [];
  lines.push("مرحباً 👋");
  lines.push("");
  lines.push("أرغب في طلب موعد:");
  lines.push("");

  cart.forEach((item) => {
    const extrasPrice = item.extras.reduce((s, e) => s + e.price, 0);
    const lineTotal = (item.price + extrasPrice) * item.quantity;
    const extrasLabel = item.extras.length > 0 ? ` (+${item.extras.map((e) => e.name).join(", ")})` : "";
    const qtyLabel = item.quantity > 1 ? ` × ${item.quantity}` : "";
    lines.push(`• ${item.name}${extrasLabel}${qtyLabel} — ${lineTotal} درهم`);
  });

  lines.push("");
  lines.push(`مجموع العلاجات : ${subtotal} درهم`);
  lines.push("الدفع عند الزيارة");
  lines.push(`💰 المجموع التقديري : ${total} درهم`);
  lines.push("");
  lines.push(`📅 التاريخ المطلوب : ${formattedDate}`);
  lines.push(`🕒 الوقت المطلوب : ${apptTime}`);
  lines.push("");
  lines.push(`👤 الاسم : ${name}`);
  lines.push(`📞 الهاتف : ${phone}`);
  lines.push("");
  lines.push("شكراً!");

  const message = encodeURIComponent(lines.join("\n"));
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(url, "_blank");
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(text) {
  toastText.textContent = text;
  toast.classList.add("visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2200);
}

// ============================================
// INIT ON DOM READY
// ============================================
document.addEventListener("DOMContentLoaded", init);
