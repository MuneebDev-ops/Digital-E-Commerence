// ===== PRODUCT DATA =====
const products = [
  { id: 1,  name: "Wireless Headphones",   category: "electronics",  img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", price: 49.99,  original: 79.99,  rating: 4.8, reviews: 124, badge: "sale", desc: "Premium over-ear headphones with active noise cancellation, 30-hour battery life and deep bass sound. Foldable design for easy travel." },
  { id: 2,  name: "Smart Watch Pro",        category: "electronics",  img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", price: 129.99, original: null,    rating: 4.6, reviews: 89,  badge: "new",  desc: "Track your fitness, receive notifications and monitor your health 24/7. Water-resistant up to 50m with a stunning AMOLED display." },
  { id: 3,  name: "Running Sneakers",       category: "fashion",      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", price: 64.99,  original: 89.99,  rating: 4.7, reviews: 203, badge: "sale", desc: "Lightweight and breathable running shoes with responsive cushioning. Ideal for daily runs and gym workouts." },
  { id: 4,  name: "Leather Jacket",         category: "fashion",      img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80", price: 119.99, original: null,    rating: 4.5, reviews: 67,  badge: null,   desc: "Classic genuine leather jacket with a slim fit. Durable, stylish and perfect for any casual occasion." },
  { id: 5,  name: "Sunglasses UV400",       category: "accessories",  img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80", price: 29.99,  original: 44.99,  rating: 4.4, reviews: 315, badge: "sale", desc: "Polarized UV400 protection sunglasses. Lightweight frame, scratch-resistant lenses, fits all face shapes." },
  { id: 6,  name: "Backpack 30L",           category: "accessories",  img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", price: 54.99,  original: null,    rating: 4.9, reviews: 158, badge: "new",  desc: "Spacious 30L backpack with a padded laptop sleeve, multiple compartments and water-resistant material." },
  { id: 7,  name: "Desk Lamp LED",          category: "home",         img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80", price: 34.99,  original: 49.99,  rating: 4.6, reviews: 92,  badge: "sale", desc: "Adjustable LED desk lamp with 5 brightness levels and 3 colour modes. USB charging port built in." },
  { id: 8,  name: "Bluetooth Speaker",      category: "electronics",  img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", price: 39.99,  original: null,    rating: 4.7, reviews: 211, badge: "new",  desc: "360-degree surround sound portable speaker. 12-hour playtime, IPX5 water resistance and crisp, punchy audio." },
  { id: 9,  name: "Scented Candle Set",     category: "home",         img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80", price: 19.99,  original: null,    rating: 4.5, reviews: 76,  badge: null,   desc: "Set of 3 premium soy wax candles in calming lavender, vanilla and sandalwood scents. Long 40-hour burn time each." },
  { id: 10, name: "Cap — Classic Fit",      category: "fashion",      img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&q=80", price: 14.99,  original: 22.99,  rating: 4.3, reviews: 189, badge: "sale", desc: "Adjustable structured cap with embroidered logo. Breathable fabric, one size fits most." },
  { id: 11, name: "Mechanical Keyboard",    category: "electronics",  img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80", price: 89.99,  original: 119.99, rating: 4.8, reviews: 143, badge: "sale", desc: "TKL mechanical keyboard with tactile blue switches, RGB backlighting and a durable aluminium frame." },
  { id: 12, name: "Watch Leather Strap",    category: "accessories",  img: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400&q=80", price: 12.99,  original: null,    rating: 4.2, reviews: 54,  badge: null,   desc: "Genuine leather replacement watch strap. Compatible with standard 20mm and 22mm lug widths. Multiple colours available." },
];

// ===== CART (localStorage) =====
function getCart() {
  return JSON.parse(localStorage.getItem('sz_cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('sz_cart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = total);
}
function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, img: product.img, price: product.price, qty });
  }
  saveCart(cart);
  bumpCartCount();
  showToast(`🛒 "${product.name}" added to cart!`, 'success');
}
function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
}
function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    saveCart(cart.filter(i => i.id !== productId));
  } else {
    saveCart(cart);
  }
  renderCartPage();
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.className = 'toast'; }, 3000);
}

// ===== RENDER STARS =====
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ===== BUILD PRODUCT CARD =====
function buildProductCard(p) {
  const badgeHtml = p.badge ? `<span class="product-badge ${p.badge}">${p.badge.toUpperCase()}</span>` : '';
  const originalHtml = p.original ? `<span class="original">$${p.original.toFixed(2)}</span>` : '';
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-thumb">
        ${badgeHtml}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <div class="product-cat">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc.slice(0, 70)}…</div>
        <div class="product-rating">
          <span class="stars">${renderStars(p.rating)}</span>
          <span>${p.rating}</span>
          <span class="rating-count">(${p.reviews})</span>
        </div>
      </div>
      <div class="product-footer">
        <div class="product-price">$${p.price.toFixed(2)} ${originalHtml}</div>
        <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
      <a class="view-detail-btn" href="product-detail.html?id=${p.id}">View Details →</a>
    </div>`;
}

// ===== PRODUCTS PAGE =====
let activeCategory = 'all';
let activeSort = 'default';
let searchQuery = '';

function getFilteredProducts() {
  let list = [...products];
  if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
  if (searchQuery) list = list.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  if (activeSort === 'price-low') list.sort((a, b) => a.price - b.price);
  else if (activeSort === 'price-high') list.sort((a, b) => b.price - a.price);
  else if (activeSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const list = getFilteredProducts();
  if (list.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-dim);padding:40px 0;">No products found.</p>';
  } else {
    grid.innerHTML = list.map(buildProductCard).join('');
    staggerCards();
    initRipples();
  }
}

function initProductsPage() {
  if (!document.getElementById('productsGrid')) return;
  renderProducts();

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      renderProducts();
    });
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.addEventListener('change', () => { activeSort = sortSelect.value; renderProducts(); });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.addEventListener('input', () => { searchQuery = searchInput.value; renderProducts(); });
}

// ===== CART PAGE =====
function renderCartPage() {
  const layout = document.getElementById('cartLayout');
  if (!layout) return;
  const cart = getCart();

  if (cart.length === 0) {
    layout.innerHTML = `
      <div class="empty-cart" style="grid-column:1/-1;">
        <div class="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <a href="index.html" class="btn btn-primary">Start Shopping →</a>
      </div>`;
    return;
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  const itemsHtml = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" /></div>
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>$${item.price.toFixed(2)} each</p>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          <button class="btn btn-danger" onclick="removeFromCart(${item.id}); renderCartPage();">Remove</button>
        </div>
      </div>
      <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
    </div>`).join('');

  layout.innerHTML = `
    <div class="cart-items">${itemsHtml}</div>
    <div class="cart-summary">
      <h2>Order Summary</h2>
      <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:var(--green)">Free</span>' : '$' + shipping.toFixed(2)}</span></div>
      ${shipping > 0 ? `<div class="summary-row" style="font-size:0.78rem;color:var(--text-faint);"><span>Add $${(50 - subtotal).toFixed(2)} more for free shipping</span></div>` : ''}
      <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      <div class="promo-box">
        <input type="text" placeholder="Promo code" id="promoInput" />
        <button onclick="applyPromo()">Apply</button>
      </div>
      <button class="btn btn-primary checkout-btn" onclick="handleCheckout()">Checkout →</button>
    </div>`;
}

function applyPromo() {
  const code = (document.getElementById('promoInput')?.value || '').toUpperCase().trim();
  if (code === 'MUNEEB10') showToast('✅ Promo code applied! 10% off', 'success');
  else showToast('❌ Invalid promo code', 'error');
}

function handleCheckout() {
  showToast('✅ Order placed! Thank you for shopping.', 'success');
  localStorage.removeItem('sz_cart');
  setTimeout(() => { renderCartPage(); updateCartCount(); }, 1200);
}

// ===== PRODUCT DETAIL PAGE =====
function initDetailPage() {
  const page = document.getElementById('detailPage');
  if (!page) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = products.find(p => p.id === id);

  if (!product) {
    page.innerHTML = '<p style="padding:40px;color:var(--text-dim);">Product not found. <a href="index.html" style="color:var(--accent2);">Go back</a></p>';
    return;
  }

  document.title = `${product.name} — ShopZone`;
  const badgeHtml = product.badge ? `<span class="product-badge ${product.badge}" style="position:static;margin-bottom:12px;display:inline-block;">${product.badge.toUpperCase()}</span>` : '';
  const originalHtml = product.original ? `<div class="detail-original">Was $${product.original.toFixed(2)}</div>` : '';

  page.innerHTML = `
    <a href="index.html" class="back-link" style="display:inline-block;margin-bottom:28px;">← Back to Products</a>
    <div class="detail-grid">
      <div class="detail-visual"><img src="${product.img}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-lg);" /></div>
      <div class="detail-info">
        ${badgeHtml}
        <div class="detail-cat">${product.category}</div>
        <h1 class="detail-name">${product.name}</h1>
        <div class="detail-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span style="font-weight:700;">${product.rating}</span>
          <span style="color:var(--text-faint);">(${product.reviews} reviews)</span>
        </div>
        <div class="detail-price">$${product.price.toFixed(2)}</div>
        ${originalHtml}
        <p class="detail-desc">${product.desc}</p>
        <div class="detail-qty">
          <label>Qty:</label>
          <div class="qty-controls">
            <button class="qty-btn" id="qtyDec">−</button>
            <span class="qty-value" id="qtyVal">1</span>
            <button class="qty-btn" id="qtyInc">+</button>
          </div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary" id="detailAddBtn">Add to Cart 🛒</button>
          <a href="cart.html" class="btn btn-outline">View Cart</a>
        </div>
        <div class="detail-tags">
          <span class="tag-chip">${product.category}</span>
          <span class="tag-chip">Free Returns</span>
          <span class="tag-chip">In Stock</span>
        </div>
      </div>
    </div>`;

  let qty = 1;
  document.getElementById('qtyInc').addEventListener('click', () => { qty++; document.getElementById('qtyVal').textContent = qty; });
  document.getElementById('qtyDec').addEventListener('click', () => { if (qty > 1) { qty--; document.getElementById('qtyVal').textContent = qty; } });
  document.getElementById('detailAddBtn').addEventListener('click', () => addToCart(product.id, qty));

  // Related products
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) relatedGrid.innerHTML = related.map(buildProductCard).join('');
}

// ===== NEWSLETTER =====
function handleNewsletter(e) {
  e.preventDefault();
  showToast('✅ Subscribed! Welcome to ShopZone.', 'success');
  e.target.reset();
}

// ===== MOBILE BURGER =====
function initBurger() {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    burger.addEventListener('click', () => menu.classList.toggle('open'));
  }
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== RIPPLE ON BUTTONS =====
function addRipple(e) {
  const btn = e.currentTarget;
  const circle = document.createElement('span');
  circle.classList.add('ripple-circle');
  const rect = btn.getBoundingClientRect();
  circle.style.left = (e.clientX - rect.left) + 'px';
  circle.style.top  = (e.clientY - rect.top)  + 'px';
  btn.appendChild(circle);
  setTimeout(() => circle.remove(), 600);
}
function initRipples() {
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => btn.addEventListener('click', addRipple));
}

// ===== STAGGER PRODUCT CARDS =====
function staggerCards() {
  document.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 0.06}s`;
  });
}

// ===== CART COUNT BOUNCE =====
function bumpCartCount() {
  document.querySelectorAll('#cartCount').forEach(el => {
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initBurger();
  initProductsPage();
  renderCartPage();
  initDetailPage();
  initScrollReveal();
  setTimeout(() => { initRipples(); staggerCards(); }, 100);
});

// ── Page Loader ───────────────────────────────────────────────────────────
(function() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1600);
  });
  // Fallback: hide after 3s even if load event is slow
  setTimeout(() => loader && loader.classList.add('hidden'), 3000);
})();
