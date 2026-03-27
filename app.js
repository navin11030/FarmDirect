// ══════════════════════════════════════════
// FARMDIRECT — app.js
// ══════════════════════════════════════════

// ══════════════════════════════════════════
// DATA
// ══════════════════════════════════════════
const PRODUCTS = [
  { id: 1,  name: 'Organic Tomatoes',   emoji: '🍅', cat: 'vegetables', price: 40,  unit: '/kg',     farm: "Ravi's Farm",       location: 'Nashik, MH',       stock: '500 kg',      organic: true,  desc: 'Sun-ripened, naturally grown tomatoes. Pesticide-free and freshly harvested every morning.' },
  { id: 2,  name: 'Fresh Spinach',      emoji: '🥬', cat: 'vegetables', price: 30,  unit: '/bunch',  farm: 'Green Valley Farm',  location: 'Pune, MH',         stock: '200 bunches', organic: true,  desc: 'Tender, nutrient-rich spinach leaves. Hand-picked and packed within hours of harvest.' },
  { id: 3,  name: 'Brinjal (Eggplant)', emoji: '🍆', cat: 'vegetables', price: 35,  unit: '/kg',     farm: 'Meena Agro',         location: 'Salem, TN',        stock: '300 kg',      organic: false, desc: 'Glossy purple brinjals, perfect for curries and grills.' },
  { id: 4,  name: 'Okra (Bhindi)',      emoji: '🌿', cat: 'vegetables', price: 55,  unit: '/kg',     farm: 'Suresh Farms',       location: 'Coimbatore, TN',   stock: '150 kg',      organic: true,  desc: 'Freshly harvested tender okra. Great for stir-fries.' },
  { id: 5,  name: 'Carrots',            emoji: '🥕', cat: 'vegetables', price: 45,  unit: '/kg',     farm: 'Ooty Organics',      location: 'Ooty, TN',         stock: '400 kg',      organic: true,  desc: 'Crunchy orange carrots grown in cool hill climate.' },
  { id: 6,  name: 'Cauliflower',        emoji: '🥦', cat: 'vegetables', price: 60,  unit: '/head',   farm: 'Kapoor Farms',       location: 'Amritsar, PB',     stock: '100 heads',   organic: false, desc: 'Tight, white heads. Freshly cut and directly shipped.' },
  { id: 7,  name: 'Alphonso Mangoes',   emoji: '🥭', cat: 'fruits',     price: 320, unit: '/dozen',  farm: 'Sundar Farm',        location: 'Ratnagiri, MH',    stock: '80 dozens',   organic: true,  desc: 'The king of mangoes — GI-tagged Alphonso from Ratnagiri. Naturally ripened.' },
  { id: 8,  name: 'Bananas',            emoji: '🍌', cat: 'fruits',     price: 50,  unit: '/dozen',  farm: 'Anand Plantations',  location: 'Jalgaon, MH',      stock: '500 dozens',  organic: false, desc: 'Fresh Robusta bananas. Rich in potassium and naturally sweet.' },
  { id: 9,  name: 'Pomegranates',       emoji: '🍎', cat: 'fruits',     price: 120, unit: '/kg',     farm: 'Bhima Orchards',     location: 'Solapur, MH',      stock: '200 kg',      organic: true,  desc: 'Deep red, juicy arils packed with antioxidants.' },
  { id: 10, name: 'Watermelon',         emoji: '🍉', cat: 'fruits',     price: 20,  unit: '/kg',     farm: 'Narmada Farms',      location: 'Indore, MP',       stock: '1000 kg',     organic: false, desc: 'Sweet, crisp watermelons. Perfect for summer.' },
  { id: 11, name: 'Papaya',             emoji: '🍈', cat: 'fruits',     price: 35,  unit: '/kg',     farm: 'Priya Orchards',     location: 'Coimbatore, TN',   stock: '300 kg',      organic: true,  desc: 'Sweet, ripe papayas. Great for digestion.' },
  { id: 12, name: 'Guava',              emoji: '🍏', cat: 'fruits',     price: 60,  unit: '/kg',     farm: 'Rajesh Farms',       location: 'Allahabad, UP',    stock: '250 kg',      organic: false, desc: 'Crispy Allahabad Safeda guavas. Vitamin C rich.' },
  { id: 13, name: 'Tulsi Plant',        emoji: '🌿', cat: 'plants',     price: 85,  unit: '/pot',    farm: 'GreenLeaf Nursery',  location: 'Bengaluru, KA',    stock: '200 pots',    organic: true,  desc: 'Sacred Holy Basil in a terracotta pot. Air purifier and medicinal herb.' },
  { id: 14, name: 'Aloe Vera',          emoji: '🪴', cat: 'plants',     price: 120, unit: '/pot',    farm: "Nature's Best",      location: 'Chennai, TN',      stock: '150 pots',    organic: true,  desc: 'Mature Aloe Vera plant. Great for skin care and indoor decoration.' },
  { id: 15, name: 'Money Plant',        emoji: '🌱', cat: 'plants',     price: 65,  unit: '/pot',    farm: 'Urban Greens',       location: 'Hyderabad, TS',    stock: '300 pots',    organic: true,  desc: 'Trailing money plant in a ceramic pot. Easy to grow indoors.' },
  { id: 16, name: 'Mint Plant',         emoji: '🌾', cat: 'plants',     price: 55,  unit: '/pot',    farm: 'Herb Garden Co.',    location: 'Mysuru, KA',       stock: '400 pots',    organic: true,  desc: 'Bushy mint plant ready for harvest. Perfect for chai and chutneys.' },
  { id: 17, name: 'Basmati Rice',       emoji: '🍚', cat: 'grains',     price: 90,  unit: '/kg',     farm: 'Punjab Gold Farms',  location: 'Amritsar, PB',     stock: '2000 kg',     organic: true,  desc: 'Long-grain, aromatic Basmati rice. Aged for 2 years for best flavour.' },
  { id: 18, name: 'Whole Wheat',        emoji: '🌾', cat: 'grains',     price: 35,  unit: '/kg',     farm: 'Sharma Farms',       location: 'Ludhiana, PB',     stock: '5000 kg',     organic: false, desc: 'Hard red wheat, freshly milled. Ideal for chapati flour.' },
  { id: 19, name: 'Coriander (Dhania)', emoji: '🌿', cat: 'herbs',      price: 20,  unit: '/bunch',  farm: 'Kaveri Herbs',       location: 'Madurai, TN',      stock: '500 bunches', organic: true,  desc: 'Freshly cut coriander. Pungent and flavourful for all cuisines.' },
  { id: 20, name: 'Curry Leaves',       emoji: '🍃', cat: 'herbs',      price: 15,  unit: '/bunch',  farm: 'South India Herbs',  location: 'Kochi, KL',        stock: '600 bunches', organic: true,  desc: 'Fresh curry leaves. A staple in South Indian cooking.' },
];

const FARMERS = [
  { id: 1, name: "Ravi Patil",     avatar: '👨‍🌾', location: 'Nashik, Maharashtra',   crops: ['Tomatoes','Onions','Grapes'],   listings: 12, rating: 4.9, sales: '2.4K', joined: '2022' },
  { id: 2, name: "Sundar Sawant",  avatar: '🧑‍🌾', location: 'Ratnagiri, Maharashtra', crops: ['Alphonso Mango','Cashew'],     listings: 5,  rating: 5.0, sales: '1.1K', joined: '2021' },
  { id: 3, name: "Meena Krishnan", avatar: '👩‍🌾', location: 'Salem, Tamil Nadu',      crops: ['Brinjal','Drumstick','Chili'], listings: 9,  rating: 4.7, sales: '890',  joined: '2023' },
  { id: 4, name: "Kapoor Singh",   avatar: '👨‍🌾', location: 'Amritsar, Punjab',       crops: ['Wheat','Mustard','Basmati'],   listings: 8,  rating: 4.8, sales: '3.2K', joined: '2021' },
  { id: 5, name: "Priya Nair",     avatar: '👩‍🌾', location: 'Kochi, Kerala',          crops: ['Coconut','Pepper','Tapioca'],  listings: 7,  rating: 4.6, sales: '670',  joined: '2023' },
  { id: 6, name: "Arjun Reddy",    avatar: '🧑‍🌾', location: 'Hyderabad, Telangana',   crops: ['Cotton','Sunflower','Maize'], listings: 11, rating: 4.8, sales: '1.8K', joined: '2022' },
];

const ORDERS_DATA = [
  { buyer: 'Amit Shah',   product: 'Organic Tomatoes', qty: '20 kg',  amount: '₹800',  status: 'delivered' },
  { buyer: 'Pooja Mehta', product: 'Alphonso Mangoes', qty: '4 dz',   amount: '₹1280', status: 'transit'   },
  { buyer: 'Rohan Joshi', product: 'Basmati Rice',     qty: '50 kg',  amount: '₹4500', status: 'pending'   },
  { buyer: 'Sunita Bose', product: 'Fresh Spinach',    qty: '10 bun', amount: '₹300',  status: 'delivered' },
  { buyer: 'Vijay Kumar', product: 'Aloe Vera',        qty: '5 pots', amount: '₹600',  status: 'delivered' },
];


// ══════════════════════════════════════════
// GLOBAL STATE
// ══════════════════════════════════════════
const State = {
  cart: JSON.parse(localStorage.getItem('fd_cart') || '[]'),
  role: 'buyer',
  homeCat: 'all',
  marketCat: 'all',
  myListings: PRODUCTS.filter(p => p.id <= 6),
  selectedPayment: 'gpay',

  saveCart() {
    localStorage.setItem('fd_cart', JSON.stringify(this.cart));
  },

  addToCart(id) {
    const p = PRODUCTS.find(x => x.id === id);
    const existing = this.cart.find(x => x.id === id);
    if (existing) {
      existing.qty++;
    } else {
      this.cart.push({ id: p.id, name: p.name, emoji: p.emoji, cat: p.cat, price: p.price, unit: p.unit, farm: p.farm, location: p.location, qty: 1 });
    }
    this.saveCart();
    updateCartBadge();
    showToast(`🛒 ${p.name} added to cart!`);
  },

  changeQty(id, delta) {
    const idx = this.cart.findIndex(x => x.id === id);
    if (idx === -1) return;
    this.cart[idx].qty += delta;
    if (this.cart[idx].qty <= 0) this.cart.splice(idx, 1);
    this.saveCart();
    updateCartBadge();
  },

  removeFromCart(id) {
    this.cart = this.cart.filter(x => x.id !== id);
    this.saveCart();
    updateCartBadge();
  },

  clearCart() {
    this.cart = [];
    this.saveCart();
    updateCartBadge();
  },

  getTotal() {
    return this.cart.reduce((s, i) => s + i.price * i.qty, 0);
  },

  getCount() {
    return this.cart.reduce((s, i) => s + i.qty, 0);
  }
};


// ══════════════════════════════════════════
// SPLASH
// ══════════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash-screen');
  const app = document.getElementById('main-app');

  setTimeout(() => {
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      app.classList.remove('hidden');
      renderHomeProducts();
      updateCartBadge();
      refreshFadeIns();
    }, 800);
  }, 3000);

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });

  document.getElementById('heroSearch').addEventListener('keydown', e => {
    if (e.key === 'Enter') searchFromHero();
  });
});


// ══════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════
const ALL_PAGES = ['home', 'marketplace', 'farmers', 'dashboard', 'cart', 'payment', 'success'];

function showPage(page) {
  ALL_PAGES.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.add('hidden');
    const nav = document.getElementById('nav-' + p);
    if (nav) nav.classList.remove('active');
  });
  document.getElementById('page-' + page).classList.remove('hidden');
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'marketplace') renderMarket();
  if (page === 'farmers')     renderFarmers();
  if (page === 'dashboard')   renderDashboard();
  if (page === 'cart')        renderCartPage();
  if (page === 'payment')     renderPaymentPage();

  setTimeout(refreshFadeIns, 100);
}

function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}

function scrollToAbout() {
  showPage('home');
  setTimeout(() => {
    const about = document.querySelector('.about-section');
    if (about) about.scrollIntoView({ behavior: 'smooth' });
  }, 150);
}


// ══════════════════════════════════════════
// ROLE
// ══════════════════════════════════════════
function setRole(role) {
  State.role = role;
  document.getElementById('btn-buyer').classList.toggle('active', role === 'buyer');
  document.getElementById('btn-farmer').classList.toggle('active', role === 'farmer');
  document.getElementById('dashRoleTag').textContent = role === 'farmer' ? 'Farmer Dashboard' : 'Buyer Dashboard';
  document.getElementById('dashName').textContent = role === 'farmer' ? 'Farmer' : 'Buyer';
  document.getElementById('dashMainAction').textContent = role === 'farmer' ? '+ List New Product' : 'Browse Market';
  document.getElementById('dashMainAction').onclick = role === 'farmer' ? openListModal : () => showPage('marketplace');
}


// ══════════════════════════════════════════
// PRODUCT CARD
// ══════════════════════════════════════════
function productCard(p) {
  const bgColors = {
    vegetables: 'linear-gradient(135deg,#d4edba,#a8d880)',
    fruits:     'linear-gradient(135deg,#fde8c0,#f5c070)',
    plants:     'linear-gradient(135deg,#c8f0c8,#90d890)',
    grains:     'linear-gradient(135deg,#f0e0c0,#d8b870)',
    herbs:      'linear-gradient(135deg,#d0f0d0,#a0d8a0)',
  };
  const bg = bgColors[p.cat] || bgColors.vegetables;
  return `
    <div class="prod-card" onclick="openProduct(${p.id})">
      <div class="prod-img" style="background:${bg}">
        ${p.organic ? '<div class="prod-organic">Organic</div>' : ''}
        ${p.emoji}
      </div>
      <div class="prod-body">
        <div class="prod-name">${p.name}</div>
        <div class="prod-farm">📍 ${p.farm} · ${p.location}</div>
        <div class="prod-footer">
          <div>
            <div class="prod-price">₹${p.price}<small>${p.unit}</small></div>
            <div class="prod-stock">Stock: ${p.stock}</div>
          </div>
          <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>`;
}


// ══════════════════════════════════════════
// HOME PRODUCTS
// ══════════════════════════════════════════
function setHomeCat(cat, btn) {
  State.homeCat = cat;
  document.querySelectorAll('#homeCatTabs .cat-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderHomeProducts();
}

function renderHomeProducts() {
  const grid = document.getElementById('homeProductGrid');
  if (!grid) return;
  const filtered = State.homeCat === 'all'
    ? PRODUCTS.slice(0, 8)
    : PRODUCTS.filter(p => p.cat === State.homeCat).slice(0, 8);
  grid.innerHTML = filtered.map(p => productCard(p)).join('');
}


// ══════════════════════════════════════════
// MARKETPLACE
// ══════════════════════════════════════════
function setMarketCat(cat, btn) {
  State.marketCat = cat;
  document.querySelectorAll('.fchip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMarket();
}

function renderMarket() {
  const search = (document.getElementById('marketSearch')?.value || '').toLowerCase();
  const sortEl = document.querySelector('.sort-select');
  const sortVal = sortEl ? sortEl.value : 'default';

  let list = PRODUCTS.filter(p => {
    const matchCat    = State.marketCat === 'all' || p.cat === State.marketCat;
    const matchSearch = p.name.toLowerCase().includes(search)
                     || p.farm.toLowerCase().includes(search)
                     || p.location.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  if (sortVal === 'price-asc')  list.sort((a, b) => a.price - b.price);
  else if (sortVal === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sortVal === 'fresh') list.sort((a, b) => b.id - a.id);

  document.getElementById('marketProductGrid').innerHTML = list.map(p => productCard(p)).join('');
}


// ══════════════════════════════════════════
// FARMERS
// ══════════════════════════════════════════
function renderFarmers() {
  document.getElementById('farmersGrid').innerHTML = FARMERS.map(f => `
    <div class="farmer-card">
      <div class="farmer-avatar">${f.avatar}</div>
      <div class="farmer-name">${f.name}</div>
      <div class="farmer-loc">📍 ${f.location}</div>
      <div class="farmer-tags">${f.crops.map(c => `<span class="farmer-tag">${c}</span>`).join('')}</div>
      <div class="farmer-stats">
        <div class="fstat"><span class="fstat-val">${f.listings}</span><span class="fstat-label">Listings</span></div>
        <div class="fstat"><span class="fstat-val">⭐ ${f.rating}</span><span class="fstat-label">Rating</span></div>
        <div class="fstat"><span class="fstat-val">${f.sales}</span><span class="fstat-label">Sales</span></div>
      </div>
      <div class="farmer-footer">
        <button class="btn-green" style="padding:10px 22px;font-size:.82rem" onclick="showPage('marketplace')">View Products</button>
      </div>
    </div>`).join('');
}


// ══════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════
function renderDashboard() {
  document.getElementById('dashListings').innerHTML = State.myListings.map(p => productCard(p)).join('');
  document.getElementById('ordersBody').innerHTML = ORDERS_DATA.map(o => `
    <tr>
      <td><strong>${o.buyer}</strong></td>
      <td>${o.product}</td>
      <td>${o.qty}</td>
      <td><strong>${o.amount}</strong></td>
      <td><span class="status-badge status-${o.status}">${o.status.charAt(0).toUpperCase() + o.status.slice(1)}</span></td>
    </tr>`).join('');
}


// ══════════════════════════════════════════
// CART PAGE
// ══════════════════════════════════════════
function renderCartPage() {
  const container = document.getElementById('cartPageItems');
  const count = State.getCount();
  document.getElementById('cart-item-count-label').textContent = count > 0 ? `${count} item${count > 1 ? 's' : ''}` : '';

  if (State.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <span class="empty-emoji">🛒</span>
        <p>Your cart is empty</p>
        <button class="btn-primary" onclick="showPage('marketplace')">Start Shopping →</button>
      </div>`;
    document.getElementById('cartSummaryRows').innerHTML = '';
    document.getElementById('cartSummaryTotal').textContent = '₹0';
    return;
  }

  container.innerHTML = State.cart.map(item => `
    <div class="cart-page-item">
      <div class="cpi-emoji">${item.emoji}</div>
      <div class="cpi-info">
        <div class="cpi-name">${item.name}</div>
        <div class="cpi-farm">📍 ${item.farm} · ${item.location}</div>
        <div class="cpi-unit">₹${item.price}${item.unit}</div>
      </div>
      <div class="cpi-qty">
        <button onclick="cartPageQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="cartPageQty(${item.id}, 1)">+</button>
      </div>
      <div class="cpi-price">₹${item.price * item.qty}</div>
      <button class="cpi-remove" onclick="cartPageRemove(${item.id})" title="Remove">✕</button>
    </div>`).join('');

  const rows = State.cart.map(item => `
    <div class="summary-row">
      <span>${item.name} × ${item.qty}</span>
      <span>₹${item.price * item.qty}</span>
    </div>`).join('');
  document.getElementById('cartSummaryRows').innerHTML = rows;
  document.getElementById('cartSummaryTotal').textContent = '₹' + State.getTotal();
}

function cartPageQty(id, delta) {
  State.changeQty(id, delta);
  renderCartPage();
}

function cartPageRemove(id) {
  State.removeFromCart(id);
  renderCartPage();
}

function proceedToPayment() {
  if (State.cart.length === 0) { showToast('Your cart is empty!'); return; }
  showPage('payment');
}


// ══════════════════════════════════════════
// PAYMENT PAGE
// ══════════════════════════════════════════
function renderPaymentPage() {
  const items = State.cart;
  const total = State.getTotal();

  document.getElementById('paymentOrderItems').innerHTML = items.map(i => `
    <div class="order-item-mini">
      <span>${i.emoji} ${i.name} × ${i.qty}</span>
      <span>₹${i.price * i.qty}</span>
    </div>`).join('');

  document.getElementById('pay-subtotal').textContent = '₹' + total;
  document.getElementById('pay-total').textContent    = '₹' + total;
  document.getElementById('gpay-amount').textContent  = total;
}

function selectPayment(method) {
  State.selectedPayment = method;
  document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected'));
  document.getElementById('opt-' + method).classList.add('selected');
  document.getElementById('gpay-section').classList.toggle('hidden', method !== 'gpay');
  document.getElementById('cod-section').classList.toggle('hidden', method !== 'cod');
  document.querySelectorAll('input[name="payment"]').forEach(r => r.checked = (r.value === method));
}

function confirmOrder() {
  if (State.cart.length === 0) { showToast('Your cart is empty!'); return; }
  const orderId = 'FD-' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('successOrderId').textContent = 'Order #' + orderId;
  State.clearCart();
  showPage('success');
}


// ══════════════════════════════════════════
// PRODUCT MODAL
// ══════════════════════════════════════════
function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const bgColors = {
    vegetables: '#d4edba',
    fruits:     '#fde8c0',
    plants:     '#c8f0c8',
    grains:     '#f0e0c0',
    herbs:      '#d0f0d0',
  };
  document.getElementById('productModalContent').innerHTML = `
    <div class="pm-header">
      <div class="pm-emoji" style="background:${bgColors[p.cat]}">${p.emoji}</div>
      <div class="pm-info">
        <div class="pm-name">${p.name}</div>
        <div class="pm-farm">👨‍🌾 ${p.farm} · 📍 ${p.location}</div>
        <div class="pm-price">₹${p.price}<span style="font-size:1rem;color:var(--text-muted);font-family:'Nunito',sans-serif">${p.unit}</span></div>
        <div class="pm-tags">
          <span class="pm-tag">📦 ${p.stock} available</span>
          ${p.organic ? '<span class="pm-tag">🌱 Organic</span>' : ''}
          <span class="pm-tag">${p.cat.charAt(0).toUpperCase() + p.cat.slice(1)}</span>
        </div>
      </div>
    </div>
    <p class="pm-desc">${p.desc}</p>
    <div class="pm-footer">
      <button class="btn-primary" onclick="addToCart(${p.id});closeModal('productModal')">Add to Cart</button>
      <button class="btn-green" onclick="showToast('Contacting ${p.farm}…');closeModal('productModal')">Contact Farmer</button>
    </div>`;
  document.getElementById('productModal').classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}


// ══════════════════════════════════════════
// LIST PRODUCT MODAL
// ══════════════════════════════════════════
function openListModal() {
  document.getElementById('listModal').classList.remove('hidden');
}

function submitListing() {
  const name  = document.getElementById('fp-name').value.trim();
  const cat   = document.getElementById('fp-cat').value;
  const price = parseInt(document.getElementById('fp-price').value);
  const unit  = document.getElementById('fp-unit').value;
  const stock = document.getElementById('fp-stock').value.trim();
  const loc   = document.getElementById('fp-loc').value.trim();
  const desc  = document.getElementById('fp-desc').value.trim();

  if (!name || !price || !loc) { showToast('Please fill all required fields'); return; }

  const catEmojis = { vegetables: '🥬', fruits: '🍊', plants: '🪴', grains: '🌾', herbs: '🌱' };
  const newProd = {
    id: PRODUCTS.length + 1,
    name, emoji: catEmojis[cat] || '📦', cat, price, unit,
    farm: 'My Farm', location: loc,
    stock: stock || 'TBD', organic: false,
    desc: desc || 'Freshly harvested.'
  };
  PRODUCTS.unshift(newProd);
  State.myListings.unshift(newProd);
  closeModal('listModal');
  renderDashboard();
  showToast(`✅ "${name}" listed successfully!`);
}


// ══════════════════════════════════════════
// CART ACTIONS
// ══════════════════════════════════════════
function addToCart(id) {
  State.addToCart(id);
}

function updateCartBadge() {
  document.getElementById('cartCount').textContent = State.getCount();
}


// ══════════════════════════════════════════
// SEARCH
// ══════════════════════════════════════════
function searchFromHero() {
  const val = document.getElementById('heroSearch').value;
  showPage('marketplace');
  setTimeout(() => {
    const el = document.getElementById('marketSearch');
    if (el) { el.value = val; renderMarket(); }
  }, 100);
}

function filterCategory(cat) {
  showPage('marketplace');
  setTimeout(() => {
    State.marketCat = cat;
    document.querySelectorAll('.fchip').forEach(b => {
      b.classList.toggle('active', b.textContent.toLowerCase().includes(cat));
    });
    renderMarket();
  }, 100);
}


// ══════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}


// ══════════════════════════════════════════
// SCROLL / INTERSECTION OBSERVER
// ══════════════════════════════════════════
function refreshFadeIns() {
  const els = document.querySelectorAll('.fade-in:not(.visible)');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
}

window.addEventListener('scroll', () => {
  const nb = document.getElementById('navbar');
  if (nb) nb.classList.toggle('scrolled', window.scrollY > 40);
});


// ══════════════════════════════════════════
// AI MARKET INTELLIGENCE MODULE
// ══════════════════════════════════════════

// ── Static market intelligence data ──
const FESTIVAL_DATA = [
  { name: 'Diwali',        date: 'Oct 20-24',  daysAway: 6,   emoji: '🪔', type: 'hot',  crops: ['Marigold','Dry Fruits','Sugar','Ghee'],   demandBoost: '+85%' },
  { name: 'Navratri',      date: 'Oct 3-12',   daysAway: 21,  emoji: '🎊', type: 'hot',  crops: ['Kuttu Flour','Sabudana','Peanuts','Fruits'], demandBoost: '+62%' },
  { name: 'Chhath Puja',   date: 'Nov 7-8',    daysAway: 24,  emoji: '🌅', type: 'mid',  crops: ['Sugarcane','Lotus','Bananas','Turmeric'],   demandBoost: '+45%' },
  { name: 'Wedding Season', date: 'Nov-Feb',   daysAway: 30,  emoji: '💍', type: 'hot',  crops: ['Marigold','Rose','Turmeric','Coconut'],      demandBoost: '+120%' },
  { name: 'Pongal',        date: 'Jan 14-17',  daysAway: 88,  emoji: '🌾', type: 'mid',  crops: ['Sugarcane','Rice','Turmeric','Bananas'],     demandBoost: '+55%' },
  { name: 'Makar Sankranti',date: 'Jan 14',    daysAway: 88,  emoji: '🪁', type: 'mid',  crops: ['Sesame','Jaggery','Groundnuts'],              demandBoost: '+40%' },
  { name: 'Republic Day',   date: 'Jan 26',    daysAway: 100, emoji: '🇮🇳', type: 'low', crops: ['Flowers','Vegetables','Fruits'],              demandBoost: '+20%' },
  { name: 'Holi',          date: 'Mar 14',     daysAway: 168, emoji: '🎨', type: 'hot',  crops: ['Gulal Flowers','Thandai Herbs','Milk'],       demandBoost: '+75%' },
];

const TICKER_DATA = [
  { emoji: '🌸', name: 'Marigold',    event: 'Diwali demand spike',     change: '+85%',   type: 'hot'  },
  { emoji: '🍬', name: 'Sugarcane',   event: 'Chhath Puja season',      change: '+45%',   type: 'mid'  },
  { emoji: '🥜', name: 'Peanuts',     event: 'Navratri fasting demand', change: '+62%',   type: 'hot'  },
  { emoji: '🍌', name: 'Banana',      event: 'Festival offering surge', change: '+38%',   type: 'mid'  },
  { emoji: '🌿', name: 'Turmeric',    event: 'Wedding season prep',     change: '+55%',   type: 'hot'  },
  { emoji: '🌹', name: 'Rose',        event: 'Wedding & Diwali gifts',  change: '+120%',  type: 'hot'  },
  { emoji: '🥥', name: 'Coconut',     event: 'Puja season high demand', change: '+30%',   type: 'mid'  },
  { emoji: '🍚', name: 'Basmati Rice', event: 'Festival cooking demand', change: '+22%',  type: 'mid'  },
  { emoji: '🧅', name: 'Onion',       event: 'Supply shortage alert',   change: '-15%',   type: 'hot'  },
  { emoji: '🍅', name: 'Tomatoes',    event: 'Monsoon season dip',      change: '-8%',    type: 'mid'  },
  { emoji: '🥭', name: 'Mango',       event: 'Post-season storage',     change: '+12%',   type: 'mid'  },
  { emoji: '🌾', name: 'Wheat',       event: 'Rabi harvest incoming',   change: '+5%',    type: 'low'  },
];

const TREND_BARS = [
  { emoji: '🌸', name: 'Marigold Flowers', demand: 92, price: '₹180/kg',  change: '+85%', hot: true  },
  { emoji: '🌹', name: 'Rose',             demand: 88, price: '₹220/dz',  change: '+120%', hot: true },
  { emoji: '🥜', name: 'Peanuts',          demand: 76, price: '₹95/kg',   change: '+62%', hot: false },
  { emoji: '🍌', name: 'Bananas',          demand: 70, price: '₹65/dz',   change: '+38%', hot: false },
  { emoji: '🌿', name: 'Turmeric',         demand: 65, price: '₹140/kg',  change: '+55%', hot: false },
  { emoji: '🥥', name: 'Coconut',          demand: 60, price: '₹35/pc',   change: '+30%', hot: false },
  { emoji: '🍚', name: 'Basmati Rice',     demand: 55, price: '₹95/kg',   change: '+22%', hot: false },
];

const RECOMMENDATIONS = [
  { icon: '🌸', title: 'Plant Marigold NOW', desc: 'Diwali is 6 days away. Marigold demand peaks at 85% above normal. Harvest window: Oct 18-22. Expected price: ₹160–200/kg.', badge: 'HIGH URGENCY', badgeClass: 'high' },
  { icon: '🌿', title: 'Increase Turmeric Stock', desc: 'Wedding season begins in 30 days. Buyers are pre-ordering now. Lock in supply agreements this week.', badge: 'ACT THIS WEEK', badgeClass: 'med' },
  { icon: '🥜', title: 'Harvest Groundnuts Early', desc: 'Navratri fasting demand causes 62% price surge. Early harvest advantage: +₹12/kg above normal.', badge: 'MEDIUM URGENCY', badgeClass: 'med' },
  { icon: '🍌', title: 'Hold Banana Stock', desc: 'Chhath Puja in 24 days — banana prices will climb another 15-20%. Consider delayed sale for better margins.', badge: 'HOLD STRATEGY', badgeClass: 'low' },
];

const REGIONAL_PRICES = [
  { crop: '🍅 Tomatoes', nashik: { p: '₹38', t: 'down' }, pune: { p: '₹42', t: 'up' }, delhi: { p: '₹55', t: 'up' }, chennai: { p: '₹48', t: 'neutral' } },
  { crop: '🧅 Onions',   nashik: { p: '₹28', t: 'up' },   pune: { p: '₹32', t: 'up' }, delhi: { p: '₹45', t: 'up' }, chennai: { p: '₹38', t: 'up' } },
  { crop: '🥭 Mangoes',  nashik: { p: '₹85', t: 'neutral'}, pune: { p: '₹90', t: 'up' }, delhi: { p: '₹120', t: 'up' }, chennai: { p: '₹95', t: 'neutral' } },
  { crop: '🌸 Marigold', nashik: { p: '₹140', t: 'up' },  pune: { p: '₹160', t: 'up' }, delhi: { p: '₹200', t: 'up' }, chennai: { p: '₹175', t: 'up' } },
  { crop: '🥔 Potato',   nashik: { p: '₹22', t: 'down' }, pune: { p: '₹25', t: 'neutral'}, delhi: { p: '₹30', t: 'down' }, chennai: { p: '₹28', t: 'neutral' } },
];

// Add 'ai-market' to pages list
ALL_PAGES.push('ai-market');

// ── Render AI Market Page ──
function renderAIMarket() {
  renderTicker();
  renderTrendBars();
  renderEventList();
  renderRecCards();
  renderRegionalPrices();
}

function renderTicker() {
  const doubled = [...TICKER_DATA, ...TICKER_DATA]; // duplicate for seamless loop
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  track.innerHTML = doubled.map(t => `
    <div class="ticker-item">
      <span class="ticker-item-emoji">${t.emoji}</span>
      <div class="ticker-item-info">
        <div class="ticker-item-name">${t.name}</div>
        <div class="ticker-item-event">${t.event}</div>
      </div>
      <span class="ticker-item-change change-${t.type}">${t.change}</span>
    </div>`).join('');
}

function renderTrendBars() {
  const container = document.getElementById('trendBarsContainer');
  if (!container) return;
  container.innerHTML = TREND_BARS.map(t => `
    <div class="trend-item">
      <div class="trend-meta">
        <div class="trend-name">${t.emoji} ${t.name}</div>
        <div class="trend-price">${t.price} <span style="font-size:.72rem;color:${t.hot ? '#e74c3c' : 'var(--green-mid)'};">${t.change}</span></div>
      </div>
      <div class="trend-bar-bg">
        <div class="trend-bar-fill ${t.hot ? 'hot' : ''}" style="width:${t.demand}%"></div>
      </div>
      <div class="trend-footer">
        <span>Low demand</span>
        <span>${t.demand}% demand index</span>
        <span>High demand</span>
      </div>
    </div>`).join('');
}

function renderEventList() {
  const container = document.getElementById('eventListContainer');
  if (!container) return;
  container.innerHTML = FESTIVAL_DATA.slice(0, 5).map(ev => `
    <div class="event-card ${ev.type}">
      <div class="event-emoji">${ev.emoji}</div>
      <div class="event-info">
        <div class="event-name">${ev.name}</div>
        <div class="event-date">📅 ${ev.date} · ${ev.daysAway <= 10 ? '<strong style="color:#e74c3c">In ' + ev.daysAway + ' days!</strong>' : 'In ' + ev.daysAway + ' days'}</div>
        <div class="event-crops">${ev.crops.slice(0,3).map(c => `<span class="event-crop-tag">${c}</span>`).join('')}</div>
      </div>
      <div class="event-demand" style="color:${ev.type === 'hot' ? '#e74c3c' : ev.type === 'mid' ? 'var(--gold)' : 'var(--green-mid)'}">${ev.demandBoost}</div>
    </div>`).join('');
}

function renderRecCards() {
  const container = document.getElementById('recCardsContainer');
  if (!container) return;
  container.innerHTML = RECOMMENDATIONS.map(r => `
    <div class="rec-card">
      <div class="rec-icon">${r.icon}</div>
      <div class="rec-body">
        <div class="rec-title">${r.title}</div>
        <div class="rec-desc">${r.desc}</div>
        <span class="rec-badge ${r.badgeClass}">${r.badge}</span>
      </div>
    </div>`).join('');
}

function renderRegionalPrices() {
  const tbody = document.getElementById('regionalPriceBody');
  if (!tbody) return;
  tbody.innerHTML = REGIONAL_PRICES.map(r => `
    <tr>
      <td><strong>${r.crop}</strong></td>
      <td class="price-${r.nashik.t}">${r.nashik.p} ${r.nashik.t === 'up' ? '▲' : r.nashik.t === 'down' ? '▼' : '—'}</td>
      <td class="price-${r.pune.t}">${r.pune.p} ${r.pune.t === 'up' ? '▲' : r.pune.t === 'down' ? '▼' : '—'}</td>
      <td class="price-${r.delhi.t}">${r.delhi.p} ${r.delhi.t === 'up' ? '▲' : r.delhi.t === 'down' ? '▼' : '—'}</td>
      <td class="price-${r.chennai.t}">${r.chennai.p} ${r.chennai.t === 'up' ? '▲' : r.chennai.t === 'down' ? '▼' : '—'}</td>
    </tr>`).join('');
}

// ── AI Chat via Claude API ──
const AI_CHAT_HISTORY = [];

const AI_SYSTEM_PROMPT = `You are FarmDirect's AI Market Advisor — an expert agricultural market intelligence assistant for Indian farmers. You have real-time knowledge of:

CURRENT FESTIVAL/EVENT CALENDAR (simulate today as mid-October 2024):
- Diwali: Oct 20-24 (6 days away) → Marigold +85%, Rose +120%, Sweets ingredients +60%
- Navratri: Oct 3-12 (just ended) → Fasting foods demand settling
- Chhath Puja: Nov 7-8 (24 days away) → Sugarcane +45%, Banana +38%
- Wedding Season: Nov–Feb → Marigold +120%, Turmeric +55%, Coconut +30%
- Pongal: Jan 14-17 → Sugarcane +55%, Rice +30%
- Holi: Mar 14 → Gulal flowers +75%

CURRENT MARKET CONDITIONS:
- Onion supply shortage (heavy rains in Nashik) — prices UP 25%
- Tomato oversupply post-monsoon — prices DOWN 12%
- Marigold demand surging pre-Diwali — best sell window: Oct 18-22
- Basmati rice stable at ₹90-95/kg
- Turmeric steady demand due to wedding pre-bookings

REGIONAL APMC PRICES (per kg unless noted):
- Tomatoes: Nashik ₹38 ↓, Pune ₹42 ↑, Delhi ₹55 ↑, Chennai ₹48
- Onions: Nashik ₹28 ↑, Delhi ₹45 ↑ (shortage)
- Marigold: ₹140-200/kg across markets, rising daily
- Mangoes: Off-season, cold storage stock ₹85-120/kg

Respond in a friendly, direct tone. Give specific actionable advice with numbers, dates, and profit implications. Use emojis naturally. Keep responses concise but information-dense. Always relate to upcoming festivals or seasonal events when relevant. Respond in simple English mixed with Hindi terms farmers will recognize (like "mandi", "bhaav", "kharif", "rabi").`;

async function sendAIMessage() {
  const input = document.getElementById('aiChatInput');
  const sendBtn = document.getElementById('aiSendBtn');
  const msg = input.value.trim();
  if (!msg) return;

  // Add user message to UI
  appendChatMessage('user', msg);
  input.value = '';
  sendBtn.disabled = true;

  // Add to history
  AI_CHAT_HISTORY.push({ role: 'user', content: msg });

  // Show typing indicator
  const typingId = showTypingIndicator();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: AI_SYSTEM_PROMPT,
        messages: AI_CHAT_HISTORY,
      })
    });

    const data = await response.json();
    removeTypingIndicator(typingId);

    const aiReply = data.content?.[0]?.text || 'Sorry, I could not get market data right now. Please try again.';
    AI_CHAT_HISTORY.push({ role: 'assistant', content: aiReply });
    appendChatMessage('ai', aiReply);

  } catch (err) {
    removeTypingIndicator(typingId);
    appendChatMessage('ai', '⚠️ Unable to connect to market data servers right now. Please check your connection and try again.');
  }

  sendBtn.disabled = false;
}

function sendQuickPrompt(chip) {
  const input = document.getElementById('aiChatInput');
  input.value = chip.textContent.replace(/^[^\s]+\s/, ''); // strip emoji prefix
  sendAIMessage();
}

function appendChatMessage(role, text) {
  const container = document.getElementById('aiChatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;

  // Simple markdown: bold **text**, newlines
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');

  div.innerHTML = `
    <div class="chat-avatar-sm">${role === 'ai' ? '🤖' : '👤'}</div>
    <div class="chat-bubble">${formatted}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showTypingIndicator() {
  const container = document.getElementById('aiChatMessages');
  const id = 'typing-' + Date.now();
  const div = document.createElement('div');
  div.className = 'chat-msg ai';
  div.id = id;
  div.innerHTML = `
    <div class="chat-avatar-sm">🤖</div>
    <div class="chat-bubble chat-typing">
      <span></span><span></span><span></span>
    </div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return id;
}

function removeTypingIndicator(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

// Hook AI market page into showPage
const _origShowPage = showPage;
showPage = function(page) {
  _origShowPage(page);
  if (page === 'ai-market') {
    renderAIMarket();
  }
};
