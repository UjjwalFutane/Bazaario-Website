(() => {
  'use strict';

  const CATEGORY_COLORS = {
    electronics: '#232C55',
    fashion: '#C4522F',
    home: '#1D9A85',
    grocery: '#C97D1B',
    beauty: '#9C4E82',
    sports: '#171D3D',
  };

  const state = {
    category: 'all',
    query: '',
    maxPrice: 20000,
    minRating: 0,
    sort: 'relevance',
  };

  const CART_KEY = 'bazaario_cart_v1';
  const WISHLIST_KEY = 'bazaario_wishlist_v1';

  const rupees = (n) => '₹' + n.toLocaleString('en-IN');

  function iconSvg(category, size) {
    const color = CATEGORY_COLORS[category] || '#232C55';
    const path = CATEGORY_ICONS[category] || '';
    return `<div style="width:100%;height:100%;background:${color};display:grid;place-items:center;border-radius:inherit;">
      <svg viewBox="0 0 24 24" width="${size}" height="${size}" style="color:#fff;">${path}</svg>
    </div>`;
  }

  function starString(rating) {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  // ---- Storage helpers ----
  function readStore(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch (e) { return {}; }
  }
  function writeStore(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

  function getCart() { return readStore(CART_KEY); }
  function setCart(cart) { writeStore(CART_KEY, cart); renderDrawer(); updateHeaderCounts(); }

  function getWishlist() { return readStore(WISHLIST_KEY); }
  function setWishlist(w) { writeStore(WISHLIST_KEY, w); updateHeaderCounts(); }

  // ---- Header counts ----
  function updateHeaderCounts() {
    const cart = getCart();
    const totalQty = Object.values(cart).reduce((s, item) => s + item.qty, 0);
    const totalPrice = Object.values(cart).reduce((s, item) => s + item.qty * item.price, 0);
    document.getElementById('cartCount').textContent = totalQty;
    document.getElementById('cartTotalLabel').textContent = rupees(totalPrice);

    const wishlist = getWishlist();
    document.getElementById('wishlistCount').textContent = Object.keys(wishlist).length;
  }

  // ---- Category rail + filters ----
  function renderCategoryUI() {
    const rail = document.getElementById('categoryRail');
    const filterList = document.getElementById('categoryFilters');
    rail.innerHTML = '';
    filterList.innerHTML = '';

    CATEGORIES.forEach((c) => {
      const pill = document.createElement('button');
      pill.className = 'category-pill' + (c.key === state.category ? ' is-active' : '');
      pill.textContent = c.label;
      pill.dataset.key = c.key;
      pill.addEventListener('click', () => {
        state.category = c.key;
        renderCategoryUI();
        renderGrid();
      });
      rail.appendChild(pill);

      if (c.key !== 'all') {
        const label = document.createElement('label');
        label.className = 'filter-check';
        label.innerHTML = `<input type="checkbox" data-cat="${c.key}" ${state.category === c.key ? 'checked' : ''}> ${c.label}`;
        label.querySelector('input').addEventListener('change', (e) => {
          state.category = e.target.checked ? c.key : 'all';
          renderCategoryUI();
          renderGrid();
        });
        filterList.appendChild(label);
      }
    });
  }

  // ---- Deals rail ----
  function renderDeals() {
    const rail = document.getElementById('dealsRail');
    const deals = PRODUCTS.filter((p) => p.tag === 'Deal');
    rail.innerHTML = deals.map((p) => `
      <div class="deal-card">
        <span class="deal-badge">${Math.round((1 - p.price / p.mrp) * 100)}% off</span>
        <div class="deal-icon">${iconSvg(p.category, 40)}</div>
        <p class="deal-name">${p.name}</p>
        <div class="deal-price-row">
          <span class="deal-price">${rupees(p.price)}</span>
          <span class="deal-mrp">${rupees(p.mrp)}</span>
        </div>
      </div>
    `).join('');
  }

  // ---- Product grid ----
  function getFilteredProducts() {
    let list = PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (p.price > state.maxPrice) return false;
      if (p.rating < state.minRating) return false;
      if (state.query && !p.name.toLowerCase().includes(state.query.toLowerCase())) return false;
      return true;
    });

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }

  function renderGrid() {
    const grid = document.getElementById('productGrid');
    const list = getFilteredProducts();
    document.getElementById('resultCount').textContent = `${list.length} result${list.length === 1 ? '' : 's'}`;

    if (list.length === 0) {
      grid.innerHTML = `<div class="no-results">No products match your filters. Try widening the search.</div>`;
      return;
    }

    const wishlist = getWishlist();

    grid.innerHTML = list.map((p) => {
      const discount = Math.round((1 - p.price / p.mrp) * 100);
      const isWished = !!wishlist[p.id];
      return `
      <article class="product-card">
        ${p.tag ? `<span class="product-tag ${p.tag === 'Deal' ? 'tag-deal' : 'tag-bestseller'}">${p.tag}</span>` : ''}
        <button class="wishlist-toggle ${isWished ? 'is-active' : ''}" data-wish="${p.id}" aria-label="Toggle wishlist">
          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 20s-7-4.35-9.5-8.5C.8 8 2.2 4.5 6 4.5c2 0 3.5 1.2 4 2.7.5-1.5 2-2.7 4-2.7 3.8 0 5.2 3.5 3.5 7C19 15.65 12 20 12 20z" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        </button>
        <div class="product-icon">${iconSvg(p.category, 46)}</div>
        <p class="product-name">${p.name}</p>
        <div class="product-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating} (${p.reviews.toLocaleString('en-IN')})</div>
        <div class="product-price-row">
          <span class="product-price">${rupees(p.price)}</span>
          <span class="product-mrp">${rupees(p.mrp)}</span>
        </div>
        <p class="product-discount">${discount}% off</p>
        <button class="add-to-cart" data-add="${p.id}">Add to cart</button>
      </article>
    `;
    }).join('');

    grid.querySelectorAll('[data-add]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.add));
    });
    grid.querySelectorAll('[data-wish]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(btn.dataset.wish));
    });
  }

  function toggleWishlist(id) {
    const wishlist = getWishlist();
    if (wishlist[id]) delete wishlist[id];
    else wishlist[id] = true;
    setWishlist(wishlist);
    renderGrid();
  }

  // ---- Cart logic ----
  function addToCart(id) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const cart = getCart();
    if (cart[id]) cart[id].qty += 1;
    else cart[id] = { id, name: product.name, category: product.category, price: product.price, qty: 1 };
    setCart(cart);
    showToast(`Added "${product.name}" to cart`);
  }

  function changeQty(id, delta) {
    const cart = getCart();
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
    setCart(cart);
  }

  function removeFromCart(id) {
    const cart = getCart();
    delete cart[id];
    setCart(cart);
  }

  function renderDrawer() {
    const cart = getCart();
    const items = Object.values(cart);
    const container = document.getElementById('drawerItems');

    if (items.length === 0) {
      container.innerHTML = `<div class="drawer-empty">Your cart is empty.</div>`;
    } else {
      container.innerHTML = items.map((item) => `
        <div class="drawer-item">
          <div class="drawer-item-icon">${iconSvg(item.category, 24)}</div>
          <div class="drawer-item-body">
            <p class="drawer-item-name">${item.name}</p>
            <div class="drawer-item-row">
              <div class="drawer-qty">
                <button data-qty-minus="${item.id}">−</button>
                <span>${item.qty}</span>
                <button data-qty-plus="${item.id}">+</button>
              </div>
              <span class="drawer-item-price">${rupees(item.price * item.qty)}</span>
            </div>
            <button class="drawer-remove" data-remove="${item.id}">Remove</button>
          </div>
        </div>
      `).join('');

      container.querySelectorAll('[data-qty-plus]').forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.qtyPlus, 1)));
      container.querySelectorAll('[data-qty-minus]').forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.qtyMinus, -1)));
      container.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => removeFromCart(b.dataset.remove)));
    }

    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('drawerSubtotal').textContent = rupees(subtotal);
  }

  // ---- Toast ----
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  // ---- Drawer open/close ----
  function openDrawer() {
    document.getElementById('cartDrawer').classList.add('is-open');
    document.getElementById('drawerOverlay').classList.add('is-visible');
  }
  function closeDrawer() {
    document.getElementById('cartDrawer').classList.remove('is-open');
    document.getElementById('drawerOverlay').classList.remove('is-visible');
  }

  document.getElementById('cartBtn').addEventListener('click', openDrawer);
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  document.getElementById('drawerOverlay').addEventListener('click', closeDrawer);
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    const cart = getCart();
    if (Object.keys(cart).length === 0) { showToast('Your cart is empty'); return; }
    setCart({});
    closeDrawer();
    showToast('Order placed — thank you!');
  });

  // ---- Search ----
  const searchInput = document.getElementById('searchInput');
  const searchScope = document.getElementById('searchScope');

  function runSearch() {
    state.query = searchInput.value.trim();
    state.category = searchScope.value;
    renderCategoryUI();
    renderGrid();
    document.getElementById('grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.getElementById('searchBtn').addEventListener('click', runSearch);
  searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });

  // ---- Price / rating filters ----
  const priceRange = document.getElementById('priceRange');
  priceRange.addEventListener('input', () => {
    state.maxPrice = Number(priceRange.value);
    document.getElementById('priceCap').textContent = rupees(state.maxPrice);
    renderGrid();
  });

  document.querySelectorAll('input[name="rating"]').forEach((el) => {
    el.addEventListener('change', () => {
      state.minRating = Number(el.value);
      renderGrid();
    });
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderGrid();
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    state.category = 'all';
    state.maxPrice = 20000;
    state.minRating = 0;
    state.query = '';
    searchInput.value = '';
    searchScope.value = 'all';
    priceRange.value = 20000;
    document.getElementById('priceCap').textContent = rupees(20000);
    document.querySelector('input[name="rating"][value="0"]').checked = true;
    renderCategoryUI();
    renderGrid();
  });

  // ---- Init ----
  renderCategoryUI();
  renderDeals();
  renderGrid();
  renderDrawer();
  updateHeaderCounts();
})();
