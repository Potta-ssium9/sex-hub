const CART_KEY = "sexhub_cart_v1";
const AGE_KEY = "sexhub_age_18_v1";
const IOS_BANNER_KEY = "sexhub_ios_install_v1";

let cart = loadCart();
let activeCategory = "All";
let searchQuery = "";
let bannerIndex = 0;
let bannerTimer = null;

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateFloatingCart();
}

function formatMoney(amount) {
  return `${STORE_CONFIG.currency} ${Number(amount).toFixed(2)}`;
}

function initStorefront() {
  document.title = STORE_CONFIG.safeTitle || STORE_CONFIG.storeName;
  const brandTitle = document.getElementById("brandTitle");
  const brandTagline = document.getElementById("brandTagline");
  const discreetText = document.getElementById("discreetText");
  const logoEl = document.getElementById("brandLogo");
  const favEl = document.getElementById("faviconLink");
  const quickExitImg = document.getElementById("quickExitImg");
  const adminIconImg = document.getElementById("adminIconImg");

  if (brandTitle) brandTitle.textContent = STORE_CONFIG.storeName;
  if (brandTagline) brandTagline.textContent = STORE_CONFIG.tagline;
  if (discreetText) discreetText.textContent = STORE_CONFIG.discreetNote;
  if (logoEl && STORE_CONFIG.logoImage) logoEl.src = STORE_CONFIG.logoImage;
  if (favEl && STORE_CONFIG.faviconImage) favEl.href = STORE_CONFIG.faviconImage;
  if (quickExitImg && STORE_CONFIG.quickExitIcon) quickExitImg.src = STORE_CONFIG.quickExitIcon;
  if (adminIconImg && STORE_CONFIG.adminIcon) adminIconImg.src = STORE_CONFIG.adminIcon;

  renderBanners();
  startBannerRotation();
  renderCategoryTabs();
  renderPopularItems();
  renderProducts();
  populateLocations();
  updateFloatingCart();
  checkAgeGate();
  checkIosInstallPopup();
}

function renderBanners() {
  const track = document.getElementById("bannerTrack");
  const dots = document.getElementById("bannerDots");
  if (!track || !dots) return;

  track.innerHTML = STORE_CONFIG.banners.map((b) => `
    <div class="banner-slide ${b.theme || "banner-plum"}" style="background-image: url('${b.image || ""}')">
      <div class="banner-content">
        <span class="banner-badge">${b.badge}</span>
        <h2 class="banner-title">${b.title}</h2>
        <p class="banner-subtitle">${b.subtitle}</p>
      </div>
    </div>
  `).join("");

  dots.innerHTML = STORE_CONFIG.banners.map((_, idx) => `
    <button class="banner-dot ${idx === 0 ? "active" : ""}" onclick="goToBanner(${idx})" aria-label="Banner ${idx + 1}"></button>
  `).join("");
}

function goToBanner(index) {
  const total = STORE_CONFIG.banners.length;
  bannerIndex = ((index % total) + total) % total;
  const track = document.getElementById("bannerTrack");
  if (track) track.style.transform = `translateX(-${bannerIndex * 100}%)`;

  const dotEls = document.querySelectorAll(".banner-dot");
  dotEls.forEach((dot, idx) => dot.classList.toggle("active", idx === bannerIndex));
}

function startBannerRotation() {
  if (bannerTimer) clearInterval(bannerTimer);
  bannerTimer = setInterval(() => {
    goToBanner(bannerIndex + 1);
  }, 4200);
}

function renderCategoryTabs() {
  const tabsWrap = document.getElementById("categoryTabs");
  if (!tabsWrap) return;
  const cats = ["All", ...new Set(MENU_ITEMS.map((item) => item.category))];
  tabsWrap.innerHTML = cats.map((cat) => `
    <button class="cat-btn ${cat === activeCategory ? "active" : ""}" onclick="selectCategory('${cat.replace(/'/g, "\\'")}')">${cat}</button>
  `).join("");
}

function selectCategory(cat) {
  activeCategory = cat;
  renderCategoryTabs();
  renderProducts();
}

function renderPopularItems() {
  const row = document.getElementById("popularRow");
  if (!row) return;
  const pop = MENU_ITEMS.filter((i) => i.popular);
  row.innerHTML = pop.map(productCardHtml).join("");
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const q = searchQuery.trim().toLowerCase();
  const list = MENU_ITEMS.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchQ = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  grid.innerHTML = list.length ? list.map(productCardHtml).join("") : "<p>No products found.</p>";
}

function productCardHtml(item) {
  return `
    <div class="product-card">
      <div>
        <div class="product-img-wrap">
          <img class="product-img" src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'">
        </div>
        <div class="product-cat">${item.category}</div>
        <div class="product-name">${item.name}</div>
        <div class="product-desc">${item.description}</div>
      </div>
      <div class="product-bottom">
        <span class="product-price">${formatMoney(item.price)}</span>
        ${item.inStock
          ? `<button class="add-btn" onclick="addToCart('${item.id}')">+ Add</button>`
          : `<span class="out-badge">Out of stock</span>`}
      </div>
    </div>
  `;
}

function addToCart(id) {
  const prod = MENU_ITEMS.find((m) => m.id === id);
  if (!prod || !prod.inStock) return;
  const found = cart.find((c) => c.id === id);
  if (found) found.qty += 1;
  else cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
  saveCart();
}

function changeQty(id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCartModal();
}

function updateFloatingCart() {
  const bar = document.getElementById("floatingCartBar");
  const countEl = document.getElementById("cartCountText");
  const totalEl = document.getElementById("cartTotalText");
  if (!bar || !countEl || !totalEl) return;
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const sub = cart.reduce((s, i) => s + i.qty * i.price, 0);
  if (totalQty === 0) {
    bar.classList.add("hidden");
  } else {
    bar.classList.remove("hidden");
    countEl.textContent = `${totalQty} item${totalQty > 1 ? "s" : ""}`;
    totalEl.textContent = formatMoney(sub + STORE_CONFIG.deliveryFee);
  }
}

function populateLocations() {
  const sel = document.getElementById("locationSelect");
  if (!sel) return;
  sel.innerHTML = LOCATIONS.map((loc) => `<option value="${loc}">${loc}</option>`).join("");
}

function openCheckoutModal() {
  renderCartModal();
  document.getElementById("checkoutModal").classList.add("open");
}

function closeCheckoutModal() {
  document.getElementById("checkoutModal").classList.remove("open");
}

function renderCartModal() {
  const box = document.getElementById("cartItemsList");
  const summary = document.getElementById("cartSummaryBox");
  if (!box || !summary) return;
  if (!cart.length) {
    box.innerHTML = "<p>Your cart is empty.</p>";
    summary.innerHTML = "";
    return;
  }
  box.innerHTML = cart.map((item) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #eee;">
      <div>
        <strong>${item.name}</strong><br>
        <small>${formatMoney(item.price)} each</small>
      </div>
      <div>
        <button class="add-btn" onclick="changeQty('${item.id}', -1)">-</button>
        <span style="margin:0 8px;font-weight:700;">${item.qty}</span>
        <button class="add-btn" onclick="changeQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join("");
  const sub = cart.reduce((s, i) => s + i.qty * i.price, 0);
  const grand = sub + STORE_CONFIG.deliveryFee;
  summary.innerHTML = `
    <p>Subtotal: <strong>${formatMoney(sub)}</strong></p>
    <p>Delivery (UCC): <strong>${formatMoney(STORE_CONFIG.deliveryFee)}</strong></p>
    <p>Total: <strong>${formatMoney(grand)}</strong></p>
    <p style="font-size:0.78rem;margin-top:6px;"><strong>${STORE_CONFIG.paymentPolicy}:</strong> ${STORE_CONFIG.paymentDetails}</p>
  `;
}

function sendWhatsAppOrder(e) {
  e.preventDefault();
  if (!cart.length) return;
  const alias = document.getElementById("customerAlias").value.trim() || "Discreet Student";
  const phone = document.getElementById("customerPhone").value.trim();
  const loc = document.getElementById("locationSelect").value;
  const customLoc = document.getElementById("customLocation").value.trim();
  const note = document.getElementById("dropoffNote").value.trim();
  const place = customLoc ? `${loc} (${customLoc})` : loc;
  const lines = cart.map((i) => `• ${i.name} x${i.qty} = ${formatMoney(i.price * i.qty)}`);
  const sub = cart.reduce((s, i) => s + i.qty * i.price, 0);
  const total = sub + STORE_CONFIG.deliveryFee;
  const msg = [
    `*${STORE_CONFIG.storeName} — NEW DISCREET ORDER*`,
    `Name/Alias: ${alias}`,
    `Phone: ${phone}`,
    `Area: ${place}`,
    note ? `Drop-off Note: ${note}` : "",
    ``,
    `*Items:*`,
    ...lines,
    `Subtotal: ${formatMoney(sub)}`,
    `Delivery Fee: ${formatMoney(STORE_CONFIG.deliveryFee)}`,
    `*Total: ${formatMoney(total)}*`,
    `Policy: ${STORE_CONFIG.paymentPolicy}`
  ].filter(Boolean).join("\n");
  const url = `${STORE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener");
}

function checkAgeGate() {
  if (!localStorage.getItem(AGE_KEY)) {
    document.getElementById("cookieAgePopup").classList.add("show");
  }
}

function confirmAge18() {
  localStorage.setItem(AGE_KEY, "yes");
  document.getElementById("cookieAgePopup").classList.remove("show");
}

function quickExitStore() {
  window.location.replace("https://www.google.com");
}

function checkIosInstallPopup() {
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  if (isIos && !isStandalone && !localStorage.getItem(IOS_BANNER_KEY)) {
    document.getElementById("iosInstallBanner").classList.add("show");
  }
}

function dismissIosBanner() {
  localStorage.setItem(IOS_BANNER_KEY, "dismissed");
  document.getElementById("iosInstallBanner").classList.remove("show");
}

document.addEventListener("DOMContentLoaded", () => {
  const searchEl = document.getElementById("searchInput");
  if (searchEl) {
    searchEl.addEventListener("input", (ev) => {
      searchQuery = ev.target.value;
      renderProducts();
    });
  }
  initStorefront();
});
