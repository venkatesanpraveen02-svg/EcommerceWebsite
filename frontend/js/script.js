// FashionHub - Main JavaScript File (Full Stack API Integrated)

// Utility helper to get REST headers with JWT token
function getHeaders() {
  const token = localStorage.getItem('jwtToken');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
}

// Custom fetch wrapper to handle authorization headers and stale session redirection automatically
async function apiFetch(url, options = {}) {
  const headers = getHeaders();
  const mergedOptions = {
    ...options,
    headers: {
      ...headers,
      ...(options.headers || {})
    }
  };

  try {
    const response = await fetch(url, mergedOptions);
    if (response.status === 401) {
      // Stale or invalid token - log out user automatically
      Auth.logout();
      showNotification('Session expired. Please log in again.', 'warning');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);
      throw new Error('Unauthorized');
    }
    return response;
  } catch (error) {
    console.error(`API fetch error for ${url}:`, error);
    throw error;
  }
}

// Global products catalog alias (dynamically populated from MySQL API on DOM load)
if (typeof products === 'undefined') {
  var products = [];
}

// ========================================
// API STORAGE MANAGER
// ========================================
const StorageManager = {
  // Clear old static localstorage residues
  init() {
    localStorage.removeItem('cart');
    localStorage.removeItem('wishlist');
    localStorage.removeItem('orders');
    localStorage.removeItem('users');
  },

  // Cart Management API Integration
  async getCart() {
    if (!Auth.isLoggedIn()) return [];
    try {
      const response = await apiFetch('/api/cart');
      const data = await response.json();
      return data.success ? data.cart : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async addToCart(product, quantity = 1, selectedSize = null) {
    if (!Auth.isLoggedIn()) {
      localStorage.setItem('redirectAfterLogin', window.location.href);
      window.location.href = 'login.html';
      return;
    }
    try {
      await apiFetch('/api/cart', {
        method: 'POST',
        body: JSON.stringify({ productId: product.id, quantity, selectedSize })
      });
    } catch (e) {
      console.error(e);
    }
  },

  async removeFromCart(productId, selectedSize = null) {
    if (!Auth.isLoggedIn()) return;
    try {
      let url = `/api/cart/${productId}`;
      if (selectedSize) {
        url += `?selectedSize=${encodeURIComponent(selectedSize)}`;
      }
      await apiFetch(url, {
        method: 'DELETE'
      });
    } catch (e) {
      console.error(e);
    }
  },

  async updateCartQuantity(productId, quantity, selectedSize = null) {
    if (!Auth.isLoggedIn()) return;
    try {
      await apiFetch('/api/cart', {
        method: 'PUT',
        body: JSON.stringify({ productId, quantity, selectedSize })
      });
    } catch (e) {
      console.error(e);
    }
  },

  async clearCart() {
    if (!Auth.isLoggedIn()) return;
    try {
      await apiFetch('/api/cart', {
        method: 'DELETE'
      });
    } catch (e) {
      console.error(e);
    }
  },

  async getCartTotal() {
    const cart = await this.getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  // Wishlist Management API Integration
  async getWishlist() {
    if (!Auth.isLoggedIn()) return [];
    try {
      const response = await apiFetch('/api/wishlist');
      const data = await response.json();
      return data.success ? data.wishlist : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async addToWishlist(product) {
    if (!Auth.isLoggedIn()) {
      localStorage.setItem('redirectAfterLogin', window.location.href);
      window.location.href = 'login.html';
      return false;
    }
    try {
      const response = await apiFetch('/api/wishlist', {
        method: 'POST',
        body: JSON.stringify({ productId: product.id })
      });
      const data = await response.json();
      return data.success;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  async removeFromWishlist(productId) {
    if (!Auth.isLoggedIn()) return;
    try {
      await apiFetch(`/api/wishlist/${productId}`, {
        method: 'DELETE'
      });
    } catch (e) {
      console.error(e);
    }
  },

  async isInWishlist(productId) {
    const wishlist = await this.getWishlist();
    return wishlist.some(item => item.id === productId);
  },

  // Orders Management API Integration
  async getOrders() {
    if (!Auth.isLoggedIn()) return [];
    try {
      const response = await apiFetch('/api/orders');
      const data = await response.json();
      return data.success ? data.orders : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  }
};

// ========================================
// API AUTHENTICATION
// ========================================
const Auth = {
  // Login user
  async login(email, password) {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('jwtToken', data.token);
        localStorage.setItem('loggedInUser', JSON.stringify(data.user));
        return { success: true, user: data.user };
      }
      return { success: false, message: data.message || 'Login failed' };
    } catch (error) {
      console.error(error);
      return { success: false, message: 'Server connection error' };
    }
  },

  // Register new user
  async register(name, email, password, confirmPassword) {
    if (!name || !email || !password) {
      return { success: false, message: 'All fields are required' };
    }
    if (password !== confirmPassword) {
      return { success: false, message: 'Passwords do not match' };
    }
    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' };
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (data.success) {
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Registration failed' };
    } catch (error) {
      console.error(error);
      return { success: false, message: 'Server connection error' };
    }
  },

  // Logout
  logout() {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('loggedInUser');
  },

  // Check if user is logged in
  isLoggedIn() {
    return localStorage.getItem('jwtToken') !== null;
  },

  // Get current user
  getCurrentUser() {
    try {
      const user = localStorage.getItem('loggedInUser');
      if (!user || user === 'undefined') return null;
      return JSON.parse(user);
    } catch (e) {
      console.error('Error parsing loggedInUser from localStorage:', e);
      return null;
    }
  }
};

// Casing compatibility helper
window.auth = Auth;

// ========================================
// CART FUNCTIONS
// ========================================
async function addToCart(productId, quantity = 1, selectedSize = null) {
  const product = getProductById(productId);
  if (product) {
    const stock = parseInt(product.stock || 0, 10);
    if (stock === 0) {
      showNotification('Out Of Stock', 'error');
      return false;
    }
    
    // Check if adding this quantity exceeds available stock
    const cart = await StorageManager.getCart();
    const existing = cart.find(item => item.id === productId && item.selectedSize === selectedSize);
    const existingQty = existing ? existing.quantity : 0;
    if (existingQty + quantity > stock) {
      showNotification(`Only ${stock} items left`, 'warning');
      return false;
    }

    await StorageManager.addToCart(product, quantity, selectedSize);
    showNotification('Added To Cart', 'success');
    await updateCartCount();
    return true;
  }
  return false;
}

async function handleAddToCart() {
  const productId = getProductIdFromURL();
  const quantity = parseInt(document.getElementById('quantity')?.value || 1);
  
  // Check if product has sizes and size is not selected
  const product = getProductById(productId);
  if (product && product.sizes && product.sizes.length > 0 && !window.selectedSize) {
    showNotification('Please select a size', 'warning');
    return;
  }
  
  await addToCart(productId, quantity, window.selectedSize);
}

async function proceedToCheckout() {
  if (!Auth.isLoggedIn()) {
    localStorage.setItem('redirectAfterLogin', 'checkout.html');
    window.location.href = 'login.html';
    return;
  }

  const cart = await StorageManager.getCart();
  if (cart.length === 0) {
    showNotification("Your cart is empty. Please add at least one product.", "warning");
    return;
  }

  window.location.href = 'checkout.html';
}

async function moveToCart(productId) {
  const product = getProductById(productId);
  if (product) {
    const size = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;
    const success = await addToCart(productId, 1, size);
    if (success) {
      await removeFromWishlist(productId);
    }
  }
}

async function removeFromCart(productId, selectedSize = null) {
  await StorageManager.removeFromCart(productId, selectedSize);
  await updateCartCount();
  await renderCart();
  showNotification('Product removed from cart', 'success');
}

async function updateCartQuantity(productId, quantity, selectedSize = null) {
  const product = getProductById(productId);
  if (product) {
    const stock = parseInt(product.stock || 0, 10);
    if (quantity > stock) {
      showNotification(`Only ${stock} units available`, 'warning');
      return;
    }
    if (quantity > 0) {
      await StorageManager.updateCartQuantity(productId, quantity, selectedSize);
      await updateCartCount();
      await renderCart();
    }
  }
}

async function updateCounters() {
  const [cart, wishlist, orders] = await Promise.all([
    StorageManager.getCart(),
    StorageManager.getWishlist(),
    StorageManager.getOrders()
  ]);

  const totalCartItems = cart.reduce((sum, item) => sum + parseInt(item.quantity || 1, 10), 0);
  const totalWishlistItems = wishlist.length;
  const totalOrders = orders.length;

  // Update Header Badges
  const cartBadge = document.getElementById('cartBadge');
  if (cartBadge) {
    cartBadge.textContent = totalCartItems;
    cartBadge.style.display = totalCartItems > 0 ? 'flex' : 'none';
  }
  const wishlistBadge = document.getElementById('wishlistBadge');
  if (wishlistBadge) {
    wishlistBadge.textContent = totalWishlistItems;
    wishlistBadge.style.display = totalWishlistItems > 0 ? 'flex' : 'none';
  }

  // Update Dropdown stats (if dropdown is rendered/active)
  const dpCart = document.getElementById('dropdownCartCount');
  if (dpCart) dpCart.textContent = totalCartItems;
  const dpWishlist = document.getElementById('dropdownWishlistCount');
  if (dpWishlist) dpWishlist.textContent = totalWishlistItems;
  const dpOrder = document.getElementById('dropdownOrderCount');
  if (dpOrder) dpOrder.textContent = totalOrders;

  // Update Profile page counters if present
  const profileCart = document.getElementById('cartCount');
  if (profileCart) profileCart.textContent = cart.length;
  const profileWishlist = document.getElementById('wishlistCount');
  if (profileWishlist) profileWishlist.textContent = totalWishlistItems;
  const profileOrder = document.getElementById('orderCount');
  if (profileOrder) profileOrder.textContent = totalOrders;

  // Update wishlist UI hearts
  const wishlistButtons = document.querySelectorAll('.wishlist-btn');
  wishlistButtons.forEach(btn => {
    const productId = parseInt(btn.dataset.productId, 10);
    const inWishlist = wishlist.some(item => item.id === productId);
    if (inWishlist) {
      btn.classList.add('active');
      btn.textContent = '❤️';
    } else {
      btn.classList.remove('active');
      btn.textContent = '🤍';
    }
  });
}

// Counter and Wishlist UI aliases
async function updateCartCount() { return updateCounters(); }
async function updateWishlistCount() { return updateCounters(); }
async function updateWishlistUI() { return updateCounters(); }

// ========================================
// WISHLIST FUNCTIONS
// ========================================
async function addToWishlist(productId) {
  const product = getProductById(productId);
  if (product) {
    if (await StorageManager.addToWishlist(product)) {
      showNotification('Added to wishlist', 'success');
      await updateCounters();
    }
  }
}

async function removeFromWishlist(productId) {
  await StorageManager.removeFromWishlist(productId);
  showNotification('Removed from wishlist', 'success');
  await updateCounters();
  if (document.getElementById('wishlistItems')) {
    await renderWishlist();
  }
}

async function toggleWishlist(productId) {
  if (await StorageManager.isInWishlist(productId)) {
    await removeFromWishlist(productId);
  } else {
    await addToWishlist(productId);
  }
}

const fallbackImage = "images/no-image.jpg";

function getImageUrl(entity) {
  return entity && entity.image ? entity.image : fallbackImage;
}

function updateMainImage(src, thumb) {
  const mainImage = document.getElementById('mainImage');
  if (!mainImage) return;

  const container = mainImage.parentElement;
  if (container) {
    container.classList.remove('loaded');
    container.classList.add('loading');
  }

  mainImage.onload = () => {
    if (container) {
      container.classList.remove('loading');
      container.classList.add('loaded');
    }
  };

  mainImage.onerror = () => {
    mainImage.onerror = null;
    mainImage.src = fallbackImage;
    if (container) {
      container.classList.remove('loading');
      container.classList.add('loaded');
    }
  };

  mainImage.src = src || fallbackImage;

  document.querySelectorAll('.thumbnail').forEach(el => el.classList.remove('active'));
  if (thumb) {
    thumb.classList.add('active');
  } else {
    document.querySelectorAll('.thumbnail img').forEach(img => {
      if (img.getAttribute('src') === src) {
        img.parentElement.classList.add('active');
      }
    });
  }
}

// Unified component generation for product cards
function createProductCardHTML(product, badgeText = 'Sale') {
  const stock = parseInt(product.stock || 0, 10);
  let stockClass = 'stock-in';
  let stockText = 'In Stock';
  if (stock === 0) {
    stockClass = 'stock-out';
    stockText = 'Out of Stock';
  } else if (stock <= 20) {
    stockClass = 'stock-low';
    stockText = `Low Stock (${stock} left)`;
  }

  const isOutOfStock = stock === 0;
  const actionBtn = isOutOfStock
    ? `<button class="btn btn-small" style="background-color: #BDC3C7; color: #7F8C8D; cursor: not-allowed; flex: 1;" disabled>Out Of Stock</button>`
    : `<button class="btn btn-primary btn-small" data-action="add-to-cart" data-product-id="${product.id}">Add to Cart</button>`;

  return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image-container">
        <img src="${product.image || fallbackImage}" onerror="this.onerror=null;this.src='${fallbackImage}'" alt="${product.name}" class="product-image">
        <div class="product-badge">${badgeText}</div>
        <button class="wishlist-btn" data-product-id="${product.id}">🤍</button>
      </div>
      <div class="product-content">
        <span class="stock-badge ${stockClass}">${stockText}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-category">${product.brand}</p>
        <div class="product-rating">
          <span class="stars">${'⭐'.repeat(Math.min(5, Math.max(0, Math.floor(product.rating))))}</span>
          <span class="review-count">${parseFloat(product.rating).toFixed(1)} (${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">₹${product.price}</span>
          <span class="price-original">₹${product.originalPrice}</span>
        </div>
        <div class="product-actions">
          ${actionBtn}
          <button class="btn btn-outline btn-small" data-action="view-details" data-product-id="${product.id}">View</button>
        </div>
      </div>
    </div>
  `;
}

function renderProductCards(containerId, items, badgeText) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items.map(product => createProductCardHTML(product, badgeText)).join('');
}

// ========================================
// PRODUCT RENDERING
// ========================================
function renderProducts(productsArray = products) {
  const container = document.getElementById('productsContainer');
  if (!container) return;

  if (productsArray.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1;">
        <div class="empty-state-icon">📦</div>
        <h3 class="empty-state-title">No Products Found</h3>
        <p class="empty-state-text">Try adjusting your filters or search terms</p>
      </div>
    `;
    return;
  }

  container.innerHTML = productsArray.map(product => createProductCardHTML(product, 'Sale')).join('');
  updateWishlistUI();
}

// ========================================
// SEARCH & FILTER FUNCTIONS
// ========================================
function searchProducts(query) {
  const results = query.trim() === '' ? products : products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.brand.toLowerCase().includes(query.toLowerCase()) ||
    p.subcategory.toLowerCase().includes(query.toLowerCase())
  );
  return results;
}

function applyFiltersAndSort() {
  let filteredProducts = [...products];

  // Get selected filters
  const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
  const selectedSubcategories = Array.from(document.querySelectorAll('input[name="subcategory"]:checked')).map(cb => cb.value);
  const minPrice = parseInt(document.getElementById('minPrice')?.value || 0);
  const maxPrice = parseInt(document.getElementById('maxPrice')?.value || 10000);
  const ratingChecked = document.querySelector('input[name="ratingFilter"]:checked');
  const minRating = ratingChecked ? parseFloat(ratingChecked.value) : 0;
  const searchQuery = (document.getElementById('productSearch')?.value || document.getElementById('searchInput')?.value || '').trim();
  const sortBy = document.getElementById('sortBy')?.value || 'default';

  // Apply category filter
  if (selectedCategories.length > 0) {
    filteredProducts = filteredProducts.filter(p => selectedCategories.includes(p.category));
  }

  // Apply subcategory filter
  if (selectedSubcategories.length > 0) {
    filteredProducts = filteredProducts.filter(p => selectedSubcategories.includes(p.subcategory));
  }

  // Apply price filter
  filteredProducts = filteredProducts.filter(p => p.price >= minPrice && p.price <= maxPrice);

  // Apply rating filter
  filteredProducts = filteredProducts.filter(p => p.rating >= minRating);

  // Apply search filter
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.subcategory.toLowerCase().includes(query)
    );
  }

  // Apply sorting
  switch (sortBy) {
    case 'price-low-high':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high-low':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      filteredProducts.reverse();
      break;
    case 'best-rated':
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
  }

  renderProducts(filteredProducts);
  updateFiltersUI(filteredProducts.length, products.length);
}

function updateFiltersUI(filteredCount, totalCount) {
  // Results count
  const countEl = document.getElementById('resultsCount');
  if (countEl) {
    countEl.textContent = `Showing ${filteredCount} of ${totalCount} products`;
  }

  // Breadcrumb
  const breadcrumbEl = document.getElementById('breadcrumbPath');
  if (breadcrumbEl) {
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const selectedSubcats = Array.from(document.querySelectorAll('input[name="subcategory"]:checked')).map(cb => cb.value);
    
    let path = '<a href="index.html">Home</a> &gt; <a href="shop.html">Shop</a>';
    if (selectedCategories.length > 0) {
      path += ` &gt; <span>${selectedCategories.join(', ')}</span>`;
      if (selectedSubcats.length > 0) {
        path += ` &gt; <span>${selectedSubcats.join(', ')}</span>`;
      }
    }
    breadcrumbEl.innerHTML = path;
  }

  // Active filter chips
  const chipsContainer = document.getElementById('activeFilters');
  if (chipsContainer) {
    chipsContainer.innerHTML = '';
    const activeFiltersList = [];

    // Categories
    document.querySelectorAll('input[name="category"]:checked').forEach(cb => {
      activeFiltersList.push({ type: 'category', value: cb.value, id: cb.id, label: cb.value });
    });

    // Subcategories
    document.querySelectorAll('input[name="subcategory"]:checked').forEach(cb => {
      activeFiltersList.push({ type: 'subcategory', value: cb.value, id: cb.id, label: cb.value });
    });

    // Price
    const minPrice = parseInt(document.getElementById('minPrice')?.value || 0);
    const maxPrice = parseInt(document.getElementById('maxPrice')?.value || 10000);
    if (minPrice > 0 || maxPrice < 10000) {
      activeFiltersList.push({ type: 'price', value: `${minPrice}-${maxPrice}`, label: `₹${minPrice} - ₹${maxPrice}` });
    }

    // Rating
    const ratingChecked = document.querySelector('input[name="ratingFilter"]:checked');
    const minRating = ratingChecked ? parseFloat(ratingChecked.value) : 0;
    if (minRating > 0) {
      activeFiltersList.push({ type: 'rating', value: minRating, label: `${minRating}★ & Above` });
    }

    if (activeFiltersList.length > 0) {
      activeFiltersList.forEach(filter => {
        const chip = document.createElement('span');
        chip.className = 'filter-chip';
        chip.innerHTML = `${filter.label} <button class="chip-remove" onclick="clearSingleFilter('${filter.type}', '${filter.id || ''}')">&times;</button>`;
        chipsContainer.appendChild(chip);
      });

      // Clear all button
      const clearBtn = document.createElement('button');
      clearBtn.className = 'btn-clear-all';
      clearBtn.textContent = 'Clear All';
      clearBtn.onclick = clearAllFilters;
      chipsContainer.appendChild(clearBtn);
    }
  }
}

function clearSingleFilter(type, elementId) {
  if (type === 'category' || type === 'subcategory') {
    const el = document.getElementById(elementId);
    if (el) {
      el.checked = false;
    }
  } else if (type === 'price') {
    const min = document.getElementById('minPrice');
    const max = document.getElementById('maxPrice');
    if (min) min.value = 0;
    if (max) max.value = 10000;
  } else if (type === 'rating') {
    const el = document.getElementById('rating-all');
    if (el) {
      el.checked = true;
    }
  }
  applyFiltersAndSort();
}

function clearAllFilters() {
  document.querySelectorAll('input[name="category"]:checked').forEach(cb => cb.checked = false);
  document.querySelectorAll('input[name="subcategory"]:checked').forEach(cb => cb.checked = false);
  const min = document.getElementById('minPrice');
  const max = document.getElementById('maxPrice');
  if (min) min.value = 0;
  if (max) max.value = 10000;
  const ratingAll = document.getElementById('rating-all');
  if (ratingAll) ratingAll.checked = true;
  const searchBar = document.getElementById('productSearch');
  if (searchBar) searchBar.value = '';
  const navbarSearch = document.getElementById('searchInput');
  if (navbarSearch) navbarSearch.value = '';
  applyFiltersAndSort();
}

// ========================================
// CART PAGE
// ========================================
async function renderCart() {
  const cartItemsContainer = document.getElementById('cartItems');
  if (!cartItemsContainer) return;

  const cart = await StorageManager.getCart();

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h3 class="empty-state-title">Your cart is empty</h3>
        <p class="empty-state-text">Start shopping to add items to your cart</p>
        <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
    await updateCartSummary();
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${getImageUrl(item)}" onerror="this.onerror=null;this.src='${fallbackImage}'" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        ${item.selectedSize ? `<p style="color: var(--text-light); font-size: var(--font-sm); margin: 0.5rem 0;">Size: ${item.selectedSize}</p>` : ''}
        <p class="cart-item-price">₹${item.price} x ${item.quantity}</p>
        <div class="quantity-control">
          <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1}, '${item.selectedSize}')" ${item.quantity <= 1 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>−</button>
          <span class="quantity-display">${item.quantity}</span>
          <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1}, '${item.selectedSize}')" ${item.quantity >= item.stock ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>+</button>
        </div>
      </div>
      <button class="btn btn-danger btn-small" onclick="removeFromCart(${item.id}, '${item.selectedSize}')">Remove</button>
      <div style="text-align: right; white-space: nowrap;">
        <strong style="font-size: var(--font-lg); color: var(--primary-color);">₹${(item.price * item.quantity).toFixed(2)}</strong>
      </div>
    </div>
  `).join('');

  await updateCartSummary();
}

async function updateCartSummary() {
  const subtotal = await StorageManager.getCartTotal();
  const gst = subtotal * 0.18; // 18% GST
  const delivery = subtotal > 500 ? 0 : 99; // Free delivery above 500
  const total = subtotal + gst + delivery;

  const subtotalEl = document.getElementById('subtotal');
  const gstEl = document.getElementById('gst');
  const deliveryEl = document.getElementById('delivery');
  const totalEl = document.getElementById('grandTotal');

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
  if (gstEl) gstEl.textContent = `₹${gst.toFixed(2)}`;
  if (deliveryEl) deliveryEl.textContent = delivery === 0 ? 'FREE' : `₹${delivery.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `₹${total.toFixed(2)}`;
}

// ========================================
// WISHLIST PAGE
// ========================================
async function renderWishlist() {
  const container = document.getElementById('wishlistItems');
  if (!container) return;

  const wishlist = await StorageManager.getWishlist();

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❤️</div>
        <h3 class="empty-state-title">Your wishlist is empty</h3>
        <p class="empty-state-text">Add items to your wishlist to save them for later</p>
        <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
    return;
  }

  container.innerHTML = wishlist.map(product => `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image-container">
        <img src="${getImageUrl(product)}" onerror="this.onerror=null;this.src='${fallbackImage}'" alt="${product.name}" class="product-image">
        <button class="wishlist-btn active" data-product-id="${product.id}">❤️</button>
      </div>
      <div class="product-content">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-category">${product.brand}</p>
        <div class="product-rating">
          <span class="stars">${'⭐'.repeat(Math.min(5, Math.max(0, Math.floor(product.rating))))}</span>
          <span class="review-count">${parseFloat(product.rating).toFixed(1)} (${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">₹${product.price}</span>
          <span class="price-original">₹${product.originalPrice}</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-small" data-action="move-to-cart" data-product-id="${product.id}">Move to Cart</button>
          <button class="btn btn-outline btn-small" data-action="view-details" data-product-id="${product.id}">View</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ========================================
// PRODUCT DETAILS PAGE
// ========================================
function renderProductDetails(productId) {
  const product = getProductById(productId);
  if (!product) {
    document.body.innerHTML = '<div class="empty-state"><h2>Product not found</h2></div>';
    return;
  }

  // Aggregate all unique images (main image first, followed by others)
  let allImages = [];
  if (product.image) allImages.push(product.image);
  if (product.images && Array.isArray(product.images)) {
    product.images.forEach(img => {
      if (img && !allImages.includes(img)) {
        allImages.push(img);
      }
    });
  }
  if (allImages.length === 0) {
    allImages.push(fallbackImage);
  }

  const mainImage = document.getElementById('mainImage');
  if (mainImage) {
    mainImage.style.cursor = 'pointer';
    mainImage.onclick = () => {
      openLightbox(mainImage.getAttribute('src'));
    };
    // Initialize main image with loading state
    const initialSrc = allImages[0] || fallbackImage;
    updateMainImage(initialSrc, null);
  }

  const thumbnailsContainer = document.querySelector('.thumbnail-gallery');
  if (thumbnailsContainer) {
    thumbnailsContainer.innerHTML = allImages.map((imgSrc, idx) => `
      <div class="thumbnail ${idx === 0 ? 'active' : ''}" onclick="updateMainImage('${imgSrc}', this)">
        <img src="${imgSrc}" onerror="this.onerror=null;this.src='${fallbackImage}'" alt="${product.name} thumbnail ${idx + 1}">
      </div>
    `).join('');
  }


  document.getElementById('productName').textContent = product.name;
  document.getElementById('productCategory').textContent = product.category + ' > ' + product.subcategory;
  document.getElementById('productPrice').innerHTML = `<span class="price-current">₹${product.price}</span> <span class="price-original">₹${product.originalPrice}</span>`;
  document.getElementById('productRating').innerHTML = `${product.rating} ⭐ | ${product.reviews} reviews`;
  document.getElementById('productDescription').textContent = product.description;
  
  // Stock Status Badges
  const stock = parseInt(product.stock || 0, 10);
  let stockHtml = '';
  if (stock === 0) {
    stockHtml = `<span class="stock-badge stock-out">Out of Stock</span>`;
  } else if (stock <= 20) {
    stockHtml = `<span class="stock-badge stock-low">Low Stock (Only ${stock} left)</span>`;
  } else {
    stockHtml = `<span class="stock-badge stock-in">In Stock</span>`;
  }
  document.getElementById('productStock').innerHTML = stockHtml;

  // Enforce stock boundaries on selectors and buttons
  const qtyInput = document.getElementById('quantity');
  const qtyDecrease = document.getElementById('qtyDecrease');
  const qtyIncrease = document.getElementById('qtyIncrease');
  const warningSpan = document.getElementById('stockWarning');
  const actionButtonsContainer = document.querySelector('.action-buttons');
  const buyNowButton = document.querySelector('.btn-success'); // "Buy Now" button

  if (qtyInput && qtyDecrease && qtyIncrease) {
    qtyInput.max = stock;
    qtyInput.min = stock === 0 ? 0 : 1;

    const updateButtonsState = () => {
      if (stock === 0) {
        qtyInput.value = 0;
        qtyIncrease.disabled = true;
        qtyIncrease.style.cursor = 'not-allowed';
        qtyIncrease.style.opacity = '0.5';
        qtyDecrease.disabled = true;
        qtyDecrease.style.cursor = 'not-allowed';
        qtyDecrease.style.opacity = '0.5';
        if (warningSpan) {
          warningSpan.textContent = 'Out of Stock';
        }
        return;
      }

      const currentVal = parseInt(qtyInput.value, 10);
      
      if (currentVal >= stock) {
        qtyInput.value = stock;
        qtyIncrease.disabled = true;
        qtyIncrease.style.cursor = 'not-allowed';
        qtyIncrease.style.opacity = '0.5';
        if (warningSpan) {
          warningSpan.textContent = `Maximum available stock reached (Only ${stock} items available)`;
        }
      } else {
        qtyIncrease.disabled = false;
        qtyIncrease.style.cursor = 'pointer';
        qtyIncrease.style.opacity = '1';
        if (warningSpan) {
          warningSpan.textContent = '';
        }
      }

      if (currentVal <= 1) {
        qtyInput.value = 1;
        qtyDecrease.disabled = true;
        qtyDecrease.style.cursor = 'not-allowed';
        qtyDecrease.style.opacity = '0.5';
      } else {
        qtyDecrease.disabled = false;
        qtyDecrease.style.cursor = 'pointer';
        qtyDecrease.style.opacity = '1';
      }
    };

    // Remove existing event listeners if any, by cloning
    const newQtyDecrease = qtyDecrease.cloneNode(true);
    const newQtyIncrease = qtyIncrease.cloneNode(true);
    qtyDecrease.parentNode.replaceChild(newQtyDecrease, qtyDecrease);
    qtyIncrease.parentNode.replaceChild(newQtyIncrease, qtyIncrease);

    newQtyDecrease.addEventListener('click', () => {
      let val = parseInt(qtyInput.value, 10);
      if (val > 1) {
        qtyInput.value = val - 1;
        updateButtonsState();
      }
    });

    newQtyIncrease.addEventListener('click', () => {
      let val = parseInt(qtyInput.value, 10);
      if (val < stock) {
        qtyInput.value = val + 1;
        updateButtonsState();
      }
    });

    updateButtonsState();
  }

  if (stock === 0) {
    if (qtyInput) qtyInput.disabled = true;
    const addToCartBtn = actionButtonsContainer?.querySelector('.btn-primary');
    if (addToCartBtn) {
      addToCartBtn.disabled = true;
      addToCartBtn.style.backgroundColor = '#BDC3C7';
      addToCartBtn.style.color = '#7F8C8D';
      addToCartBtn.style.cursor = 'not-allowed';
      addToCartBtn.textContent = 'Out Of Stock';
    }
    if (buyNowButton) {
      buyNowButton.disabled = true;
      buyNowButton.style.backgroundColor = '#BDC3C7';
      buyNowButton.style.color = '#7F8C8D';
      buyNowButton.style.cursor = 'not-allowed';
      buyNowButton.textContent = 'Out Of Stock';
    }
  }

  // Sizes
  const sizesContainer = document.getElementById('sizeOptions');
  if (sizesContainer) {
    sizesContainer.innerHTML = product.sizes.map(size => `
      <button class="size-option" data-size="${size}" onclick="selectSize('${size}', this)">${size}</button>
    `).join('');
  }

  // Colors
  const colorsContainer = document.getElementById('colorOptions');
  if (colorsContainer) {
    const colorMap = {
      'Black': '#000000',
      'White': '#FFFFFF',
      'Navy': '#001f3f',
      'Light Blue': '#87CEEB',
      'Dark Blue': '#00008B',
      'Red': '#FF0000',
      'Pink': '#FFC0CB',
      'Grey': '#808080',
      'Brown': '#A52A2A',
      'Tan': '#D2B48C',
      'Blue': '#0000FF',
      'Yellow': '#FFFF00',
      'Green': '#008000',
      'Purple': '#800080',
      'Olive': '#808000',
      'Blue Stripe': '#0000FF',
      'Pink Stripe': '#FFC0CB',
      'Black Stripe': '#000000',
      'Khaki': '#F0E68C',
      'Floral': '#FF69B4',
      'Rainbow': '#FF0000'
    };

    colorsContainer.innerHTML = product.colors.map(color => `
      <button class="color-option" style="background-color: ${colorMap[color] || color}" title="${color}" data-color="${color}" onclick="selectColor('${color}', this)"></button>
    `).join('');
  }

  // Similar Products
  const similarProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  renderSimilarProducts(similarProducts);
}

function renderSimilarProducts(similarProducts) {
  const container = document.getElementById('similarProducts');
  if (!container) return;
  container.innerHTML = similarProducts.map(product => createProductCardHTML(product, 'Sale')).join('');
  updateWishlistUI();
}

// ========================================
// IMAGE LIGHTBOX & ZOOM VIEW SYSTEM
// ========================================
window.lightboxImages = [];
window.currentLightboxIndex = 0;
window.currentZoomScale = 1.0;
window.zoomTranslateX = 0;
window.zoomTranslateY = 0;

function openLightbox(initialSrc) {
  const modal = document.getElementById('imageLightbox');
  if (!modal) return;

  const productId = getProductIdFromURL();
  const product = getProductById(productId);
  if (!product) return;

  let allImages = [];
  if (product.image) allImages.push(product.image);
  if (product.images && Array.isArray(product.images)) {
    product.images.forEach(img => {
      if (img && !allImages.includes(img)) {
        allImages.push(img);
      }
    });
  }
  if (allImages.length === 0) {
    allImages.push(fallbackImage);
  }

  window.lightboxImages = allImages;

  let initialIndex = allImages.indexOf(initialSrc);
  if (initialIndex === -1) {
    initialIndex = 0;
  }

  showLightboxImage(initialIndex);

  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (allImages.length > 1) {
    if (prevBtn) prevBtn.style.display = 'flex';
    if (nextBtn) nextBtn.style.display = 'flex';
  } else {
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
  }

  document.body.style.overflow = 'hidden';
  modal.style.visibility = 'visible';
  modal.classList.add('show');
}

function closeLightbox() {
  const modal = document.getElementById('imageLightbox');
  if (!modal) return;

  modal.classList.remove('show');
  
  // Wait for fade transition then hide visibility
  setTimeout(() => {
    if (!modal.classList.contains('show')) {
      modal.style.visibility = 'hidden';
    }
  }, 300);

  document.body.style.overflow = '';
  
  // Reset zoom settings
  window.currentZoomScale = 1.0;
  window.zoomTranslateX = 0;
  window.zoomTranslateY = 0;

  const img = document.getElementById('lightboxImg');
  if (img) {
    img.style.transform = '';
    img.classList.remove('zoomed', 'dragging');
  }
}

function showLightboxImage(index) {
  if (!window.lightboxImages || window.lightboxImages.length === 0) return;

  if (index >= window.lightboxImages.length) {
    index = 0;
  } else if (index < 0) {
    index = window.lightboxImages.length - 1;
  }

  window.currentLightboxIndex = index;

  const img = document.getElementById('lightboxImg');
  if (img) {
    window.currentZoomScale = 1.0;
    window.zoomTranslateX = 0;
    window.zoomTranslateY = 0;
    img.style.transform = '';
    img.classList.remove('zoomed', 'dragging');

    const wrapper = img.parentElement;
    if (wrapper) {
      wrapper.classList.remove('loaded');
      wrapper.classList.add('loading');
    }

    img.onload = () => {
      if (wrapper) {
        wrapper.classList.remove('loading');
        wrapper.classList.add('loaded');
      }
    };

    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackImage;
      if (wrapper) {
        wrapper.classList.remove('loading');
        wrapper.classList.add('loaded');
      }
    };

    img.src = window.lightboxImages[index] || fallbackImage;
  }

  const indicator = document.getElementById('zoomIndicator');
  if (indicator) {
    indicator.textContent = '100%';
  }
}

function prevLightboxImage() {
  showLightboxImage(window.currentLightboxIndex - 1);
}

function nextLightboxImage() {
  showLightboxImage(window.currentLightboxIndex + 1);
}

function getDragBounds() {
  const img = document.getElementById('lightboxImg');
  if (!img) return null;
  const parent = img.parentElement;
  if (!parent) return null;

  const w = img.offsetWidth * window.currentZoomScale;
  const h = img.offsetHeight * window.currentZoomScale;
  const pw = parent.clientWidth;
  const ph = parent.clientHeight;

  const overflowX = Math.max(0, (w - pw) / 2);
  const overflowY = Math.max(0, (h - ph) / 2);

  return {
    minX: -overflowX,
    maxX: overflowX,
    minY: -overflowY,
    maxY: overflowY
  };
}

function applyZoom() {
  const img = document.getElementById('lightboxImg');
  if (!img) return;

  if (window.currentZoomScale > 4.0) window.currentZoomScale = 4.0;
  if (window.currentZoomScale < 1.0) window.currentZoomScale = 1.0;

  if (window.currentZoomScale === 1.0) {
    window.zoomTranslateX = 0;
    window.zoomTranslateY = 0;
    img.classList.remove('zoomed');
  } else {
    img.classList.add('zoomed');
  }

  const bounds = getDragBounds();
  if (bounds) {
    window.zoomTranslateX = Math.max(bounds.minX, Math.min(bounds.maxX, window.zoomTranslateX));
    window.zoomTranslateY = Math.max(bounds.minY, Math.min(bounds.maxY, window.zoomTranslateY));
  }

  img.style.transform = `translate3d(${window.zoomTranslateX}px, ${window.zoomTranslateY}px, 0) scale(${window.currentZoomScale})`;

  const indicator = document.getElementById('zoomIndicator');
  if (indicator) {
    indicator.textContent = `${Math.round(window.currentZoomScale * 100)}%`;
  }
}

function initializeLightbox() {
  const modal = document.getElementById('imageLightbox');
  if (!modal) return;

  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const zoomResetBtn = document.getElementById('zoomResetBtn');
  const lightboxImg = document.getElementById('lightboxImg');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', prevLightboxImage);
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', nextLightboxImage);
  }

  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      window.currentZoomScale += 0.5;
      applyZoom();
    });
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      window.currentZoomScale -= 0.5;
      applyZoom();
    });
  }
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', () => {
      window.currentZoomScale = 1.0;
      window.zoomTranslateX = 0;
      window.zoomTranslateY = 0;
      applyZoom();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeLightbox();
    }
  });

  if (lightboxImg) {
    // Prevent default browser dragging behaviors
    lightboxImg.addEventListener('dragstart', (e) => e.preventDefault());

    // Double click to zoom toggling
    lightboxImg.addEventListener('dblclick', (e) => {
      e.preventDefault();
      if (window.currentZoomScale > 1.0) {
        window.currentZoomScale = 1.0;
        window.zoomTranslateX = 0;
        window.zoomTranslateY = 0;
      } else {
        window.currentZoomScale = 2.5;
      }
      applyZoom();
    });

    // Mouse wheel zoom
    lightboxImg.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomFactor = 0.15;
      if (e.deltaY < 0) {
        window.currentZoomScale += zoomFactor;
      } else {
        window.currentZoomScale -= zoomFactor;
      }
      applyZoom();
    }, { passive: false });

    // Drag / Pan functionality (Pointer Events)
    let isPointerDown = false;
    let startPointerX = 0;
    let startPointerY = 0;
    let startTranslateX = 0;
    let startTranslateY = 0;

    lightboxImg.addEventListener('pointerdown', (e) => {
      if (window.currentZoomScale <= 1.0) return;
      isPointerDown = true;
      startPointerX = e.clientX;
      startPointerY = e.clientY;
      startTranslateX = window.zoomTranslateX;
      startTranslateY = window.zoomTranslateY;
      lightboxImg.classList.add('dragging');
      lightboxImg.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    lightboxImg.addEventListener('pointermove', (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startPointerX;
      const dy = e.clientY - startPointerY;
      window.zoomTranslateX = startTranslateX + dx;
      window.zoomTranslateY = startTranslateY + dy;
      applyZoom();
    });

    const endDrag = (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      lightboxImg.classList.remove('dragging');
      try {
        lightboxImg.releasePointerCapture(e.pointerId);
      } catch (err) {}
    };

    lightboxImg.addEventListener('pointerup', endDrag);
    lightboxImg.addEventListener('pointercancel', endDrag);
  }
}


function selectSize(size, element) {
  document.querySelectorAll('.size-option').forEach(btn => {
    btn.classList.remove('selected');
  });
  if (element) {
    element.classList.add('selected');
  } else if (window.event) {
    window.event.target.classList.add('selected');
  }
  window.selectedSize = size;
}

function selectColor(color, element) {
  document.querySelectorAll('.color-option').forEach(btn => {
    btn.classList.remove('selected');
  });
  if (element) {
    element.classList.add('selected');
  } else if (window.event) {
    window.event.target.classList.add('selected');
  }
  window.selectedColor = color;
}

async function buyNow() {
  const quantity = parseInt(document.getElementById('quantity')?.value || 1);
  const productId = getProductIdFromURL();

  if (!window.selectedSize) {
    showNotification('Please select a size', 'warning');
    return;
  }

  const success = await addToCart(productId, quantity, window.selectedSize);
  if (!success) return;
  
  if (Auth.isLoggedIn()) {
    window.location.href = 'checkout.html';
  } else {
    localStorage.setItem('redirectAfterLogin', 'checkout.html');
    window.location.href = 'login.html';
  }
}

// ========================================
// CHECKOUT
// ========================================
async function renderCheckout() {
  if (!Auth.isLoggedIn()) {
    localStorage.setItem('redirectAfterLogin', 'checkout.html');
    window.location.href = 'login.html';
    return;
  }

  const cart = await StorageManager.getCart();
  if (cart.length === 0) {
    localStorage.setItem('pendingNotification', JSON.stringify({ message: "Your cart is empty. Please add at least one product.", type: "warning" }));
    window.location.href = 'cart.html';
    return;
  }

  const user = Auth.getCurrentUser();

  if (document.getElementById('userName')) {
    document.getElementById('userName').value = user.name || '';
  }
  if (document.getElementById('userEmail')) {
    document.getElementById('userEmail').value = user.email || '';
  }

  const summaryTable = document.getElementById('orderSummary');
  if (summaryTable) {
    summaryTable.innerHTML = cart.map(item => `
      <tr>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>₹${item.price}</td>
        <td>₹${(item.price * item.quantity).toFixed(2)}</td>
      </tr>
    `).join('');
  }

  await updateCheckoutSummary();
}

async function updateCheckoutSummary() {
  const subtotal = await StorageManager.getCartTotal();
  const gst = subtotal * 0.18;
  const delivery = subtotal > 500 ? 0 : 99;
  const total = subtotal + gst + delivery;

  if (document.getElementById('checkoutSubtotal')) {
    document.getElementById('checkoutSubtotal').textContent = `₹${subtotal.toFixed(2)}`;
  }
  if (document.getElementById('checkoutGST')) {
    document.getElementById('checkoutGST').textContent = `₹${gst.toFixed(2)}`;
  }
  if (document.getElementById('checkoutDelivery')) {
    document.getElementById('checkoutDelivery').textContent = delivery === 0 ? 'FREE' : `₹${delivery.toFixed(2)}`;
  }
  if (document.getElementById('checkoutTotal')) {
    document.getElementById('checkoutTotal').textContent = `₹${total.toFixed(2)}`;
  }
}

async function placeOrder() {
  // Validate shipping details
  const userName = document.getElementById('userName')?.value.trim();
  const userEmail = document.getElementById('userEmail')?.value.trim();
  const phone = document.getElementById('phone')?.value.trim();
  const address = document.getElementById('address')?.value.trim();
  const city = document.getElementById('city')?.value.trim();
  const state = document.getElementById('state')?.value.trim();
  const zipcode = document.getElementById('zipcode')?.value.trim();

  if (!userName || !userEmail || !phone || !address || !city || !state || !zipcode) {
    showNotification('Please fill in all shipping details', 'warning');
    return;
  }
  
  if (!/^\d{10}$/.test(phone.replace(/[^0-9]/g, ''))) {
    showNotification('Please enter a valid 10-digit phone number', 'warning');
    return;
  }

  if (!/^\d{6}$/.test(zipcode.replace(/[^0-9]/g, ''))) {
    showNotification('Please enter a valid 6-digit Zip Code', 'warning');
    return;
  }

  const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
  
  if (!paymentMethod) {
    showNotification('Please select a payment method', 'warning');
    return;
  }

  // Validate payment details
  if (paymentMethod === 'card') {
    const cardName = document.getElementById('cardName')?.value.trim() || '';
    const cardNumber = document.getElementById('cardNumber')?.value.trim() || '';
    const cvv = document.getElementById('cvv')?.value.trim() || '';
    const expiry = document.getElementById('expiry')?.value.trim() || '';

    if (!cardName || !cardNumber || !cvv || !expiry) {
      showNotification('Please fill all card details', 'warning');
      return;
    }

    const cleanCard = cardNumber.replace(/\s+/g, '');
    if (!/^\d{16}$/.test(cleanCard)) {
      showNotification('Card number must be 16 digits', 'warning');
      return;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      showNotification('Expiry date must be in MM/YY format', 'warning');
      return;
    }

    // Expiry date validity check
    const [month, year] = expiry.split('/').map(num => parseInt(num, 10));
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear() % 100;
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      showNotification('The card has expired', 'warning');
      return;
    }

    if (!/^\d{3}$/.test(cvv)) {
      showNotification('CVV must be 3 digits', 'warning');
      return;
    }
  }

  if (paymentMethod === 'upi') {
    const upiId = document.getElementById('upiId')?.value.trim() || '';
    if (!upiId || !/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z0-9]{2,}$/.test(upiId)) {
      showNotification('Please enter a valid UPI ID (e.g., name@upi)', 'warning');
      return;
    }
  }

  // Create order
  const cart = await StorageManager.getCart();
  if (cart.length === 0) {
    showNotification('Your cart is empty', 'warning');
    return;
  }

  const subtotal = await StorageManager.getCartTotal();
  const orderTotal = subtotal * 1.18 + (subtotal > 500 ? 0 : 99);

  const orderPayload = {
    totalAmount: parseFloat(orderTotal.toFixed(2)),
    paymentMethod,
    items: cart,
    address: {
      name: userName,
      phone,
      addressLine1: address,
      city,
      state,
      pincode: zipcode
    }
  };

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderPayload)
    });
    const data = await response.json();
    if (data.success) {
      // Store order ID for success page
      localStorage.setItem('lastOrderId', data.orderNumber);
      localStorage.setItem('lastOrderTotal', orderPayload.totalAmount.toFixed(2));
      localStorage.setItem('lastOrderPaymentMethod', orderPayload.paymentMethod);
      await updateCartCount();
      window.location.href = 'success.html';
    } else {
      showNotification(data.message || 'Failed to place order', 'error');
    }
  } catch (e) {
    console.error(e);
    showNotification('Server connection error', 'error');
  }
}

// ========================================
// LOGIN & REGISTER
// ========================================
async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showNotification('Please fill all fields', 'warning');
    return;
  }

  const result = await Auth.login(email, password);

  if (result.success) {
    showNotification('Login successful! Redirecting...', 'success');
    setTimeout(() => {
      const redirectUrl = localStorage.getItem('redirectAfterLogin') || 'index.html';
      localStorage.removeItem('redirectAfterLogin');
      window.location.href = redirectUrl;
    }, 1500);
  } else {
    showNotification(result.message, 'error');
  }
}

async function handleRegister(e) {
  e.preventDefault();

  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;

  const result = await Auth.register(name, email, password, confirmPassword);

  if (result.success) {
    showNotification(result.message + ' Redirecting to login...', 'success');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
  } else {
    showNotification(result.message, 'error');
  }
}

// ========================================
// PROFILE PAGE
// ========================================
async function renderProfile() {
  if (!Auth.isLoggedIn()) {
    window.location.href = 'login.html';
    return;
  }

  const user = Auth.getCurrentUser();
  const cart = await StorageManager.getCart();
  const wishlist = await StorageManager.getWishlist();
  const orders = await StorageManager.getOrders();

  document.getElementById('userName').textContent = user.name;
  document.getElementById('userEmail').textContent = user.email;
  document.getElementById('wishlistCount').textContent = wishlist.length;
  document.getElementById('cartCount').textContent = cart.length;
  document.getElementById('orderCount').textContent = orders.length;

  const orderHistoryContainer = document.getElementById('orderHistoryContainer');
  if (orderHistoryContainer) {
    if (orders.length === 0) {
      orderHistoryContainer.innerHTML = `<p style="color: var(--text-light); text-align: center; font-size: 0.9rem;">No orders placed yet.</p>`;
    } else {
      orderHistoryContainer.innerHTML = orders.map(order => {
        const isCancelled = order.status === 'Cancelled';
        const cancelBtn = isCancelled
          ? `<span style="color: var(--danger-color); font-weight: bold; text-transform: uppercase; font-size: 0.85rem;">Cancelled</span>`
          : `<button class="btn btn-danger btn-small" onclick="cancelOrder(${order.id})">Cancel Order</button>`;

        const itemsHtml = order.items.map(item => `
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.85rem;">
            <span>${item.name} (${item.selectedSize || 'N/A'}) x ${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        `).join('');

        return `
          <div style="background: var(--light-color); border: 1px solid var(--border-color); border-radius: 0.75rem; padding: 1.5rem; margin-bottom: 1.5rem; box-shadow: var(--shadow-sm); text-align: left;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid var(--border-color); padding-bottom: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
              <div>
                <strong style="color: var(--text-dark); font-size: 0.95rem;">Order #${order.orderNumber}</strong>
                <div style="color: var(--text-light); font-size: 0.75rem; margin-top: 0.25rem;">Placed on ${order.date}</div>
              </div>
              <div style="text-align: right;">
                <span style="font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-weight: 700; background: ${isCancelled ? 'rgba(236,62,62,0.12)' : 'rgba(3,166,133,0.12)'}; color: ${isCancelled ? 'var(--danger-color)' : 'var(--success-color)'}; text-transform: uppercase;">
                  ${order.status}
                </span>
              </div>
            </div>
            <div style="margin-bottom: 1rem; color: var(--text-main);">
              ${itemsHtml}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px dashed var(--border-color); padding-top: 1rem; flex-wrap: wrap; gap: 1rem;">
              <div>
                <span style="color: var(--text-light); font-size: 0.85rem;">Total Amount:</span>
                <strong style="color: var(--accent-color); font-size: 1.15rem; margin-left: 0.5rem;">₹${order.total.toFixed(2)}</strong>
              </div>
              <div>
                ${cancelBtn}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }
}

async function cancelOrder(orderId) {
  if (!confirm('Are you sure you want to cancel this order?')) return;
  try {
    const response = await fetch(`/api/orders/${orderId}/cancel`, {
      method: 'PUT',
      headers: getHeaders()
    });
    const data = await response.json();
    if (data.success) {
      showNotification('Order cancelled successfully', 'success');
      await renderProfile();
    } else {
      showNotification(data.message || 'Failed to cancel order', 'error');
    }
  } catch (error) {
    console.error(error);
    showNotification('Server connection error', 'error');
  }
}
window.cancelOrder = cancelOrder;

async function logout() {
  Auth.logout();
  
  // Clear other potential residues from localStorage
  localStorage.removeItem('redirectAfterLogin');
  localStorage.removeItem('lastOrderId');
  localStorage.removeItem('lastOrderTotal');
  localStorage.removeItem('lastOrderPaymentMethod');
  
  // Update Navbar immediately
  await updateUserDisplay();
  await updateCounters();
  
  showNotification('Logged out successfully', 'success');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
}
window.logout = logout;

// ========================================
// PRODUCT REVIEWS SYSTEM
// ========================================
let currentSelectedRating = 5;

async function fetchProductReviews(productId) {
  const reviewsContainer = document.getElementById('reviewsContainer');
  if (!reviewsContainer) return;

  try {
    const response = await fetch(`/api/products/${productId}/reviews`);
    const data = await response.json();
    if (data.success && data.reviews && data.reviews.length > 0) {
      reviewsContainer.innerHTML = data.reviews.map(review => `
        <div class="review-item">
          <div class="review-header">
            <span class="review-author">${review.user_name}</span>
            <span class="review-date">${new Date(review.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div class="product-rating" style="margin-bottom: 0.5rem;">
            <span class="stars" style="color: var(--warning-color); font-size: 0.9rem;">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
          </div>
          <p class="review-body">${review.review_text}</p>
        </div>
      `).join('');
    } else {
      reviewsContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: var(--text-light); font-size: 0.9rem;">
          No reviews yet for this product. Be the first to write one!
        </div>
      `;
    }
  } catch (error) {
    console.error('Error fetching product reviews:', error);
    reviewsContainer.innerHTML = `<p style="color: var(--danger-color); text-align: center; font-size: 0.9rem;">Failed to load reviews.</p>`;
  }
}

function initializeReviewForm(productId) {
  const container = document.getElementById('addReviewContainer');
  if (!container) return;

  if (!Auth.isLoggedIn()) {
    container.innerHTML = `
      <div style="text-align: center; padding: 0.5rem 0;">
        <p style="color: var(--text-light); margin: 0;">Please <a href="login.html" style="font-weight: 600; text-decoration: underline;">login</a> to write a review for this product.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <h3 style="font-size: 1.15rem; margin-bottom: 1rem; text-align: left; color: var(--text-dark);">Write a Review</h3>
    <form id="reviewForm" onsubmit="event.preventDefault(); handleReviewSubmit(${productId});">
      <div style="margin-bottom: 1rem; text-align: left;">
        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;">Your Rating</label>
        <div class="rating-stars" id="formStars">
          <span data-val="1">★</span>
          <span data-val="2">★</span>
          <span data-val="3">★</span>
          <span data-val="4">★</span>
          <span data-val="5">★</span>
        </div>
      </div>
      <div style="margin-bottom: 1.25rem; text-align: left;">
        <label for="reviewText" style="display: block; margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;">Your Review</label>
        <textarea id="reviewText" rows="4" placeholder="Share your experience with this product..." required style="resize: vertical;"></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Submit Review</button>
    </form>
  `;

  const stars = container.querySelectorAll('#formStars span');
  currentSelectedRating = 5;

  const updateFormStars = (rating) => {
    stars.forEach(star => {
      const val = parseInt(star.getAttribute('data-val'));
      if (val <= rating) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  };

  updateFormStars(5);

  stars.forEach(star => {
    star.addEventListener('click', () => {
      currentSelectedRating = parseInt(star.getAttribute('data-val'));
      updateFormStars(currentSelectedRating);
    });

    star.addEventListener('mouseover', () => {
      const hoverVal = parseInt(star.getAttribute('data-val'));
      stars.forEach(s => {
        const val = parseInt(s.getAttribute('data-val'));
        if (val <= hoverVal) {
          s.classList.add('hover');
        } else {
          s.classList.remove('hover');
        }
      });
    });

    star.addEventListener('mouseout', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });
  });
}

async function handleReviewSubmit(productId) {
  const textEl = document.getElementById('reviewText');
  if (!textEl) return;
  const reviewText = textEl.value.trim();

  if (!reviewText) {
    showNotification('Please enter a review text', 'warning');
    return;
  }

  try {
    const response = await fetch(`/api/products/${productId}/reviews`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ rating: currentSelectedRating, reviewText })
    });
    const data = await response.json();
    if (data.success) {
      showNotification('Review submitted successfully!', 'success');
      textEl.value = '';
      currentSelectedRating = 5;
      const stars = document.querySelectorAll('#formStars span');
      stars.forEach(s => {
        s.classList.add('active');
        s.classList.remove('hover');
      });

      await fetchProductReviews(productId);

      const product = getProductById(productId);
      if (product) {
        product.rating = data.rating;
        product.reviews = data.reviews;
        
        const ratingEl = document.getElementById('productRating');
        if (ratingEl) {
          ratingEl.innerHTML = `${product.rating.toFixed(2)} ⭐ | ${product.reviews} reviews`;
        }
      }
    } else {
      showNotification(data.message || 'Failed to submit review', 'error');
    }
  } catch (error) {
    console.error(error);
    showNotification('Server connection error', 'error');
  }
}

window.fetchProductReviews = fetchProductReviews;
window.initializeReviewForm = initializeReviewForm;
window.handleReviewSubmit = handleReviewSubmit;

// ========================================
// NAVBAR
// ========================================
function formatMemberSince(dateStr) {
  if (!dateStr) return 'June 2026';
  try {
    const parts = dateStr.split('-');
    const year = parts[0];
    const month = parseInt(parts[1], 10);
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${months[month - 1]} ${year}`;
  } catch (err) {
    console.error(err);
    return 'June 2026';
  }
}

async function initializeNavbar() {
  // Restructure userIcon to be inside .user-dropdown wrapper for proper click-outside/relative placement
  const userIcon = document.getElementById('userIcon');
  const userDropdown = document.querySelector('.user-dropdown');
  if (userIcon && userDropdown && userIcon.parentNode !== userDropdown) {
    userDropdown.insertBefore(userIcon, userDropdown.firstChild);
  }

  await updateCounters();
  await updateUserDisplay();

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      if (window.location.pathname.includes('shop.html')) {
        applyFiltersAndSort();
      }
    });
  }

  // Dropdown menu toggle and escape key handler
  const dropdownMenu = document.getElementById('dropdownMenu');

  if (userIcon && dropdownMenu) {
    userIcon.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropdownMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.user-dropdown')) {
        dropdownMenu.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdownMenu.classList.remove('active');
      }
    });
  }

  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

async function updateUserDisplay() {
  try {
    const userIcon = document.getElementById('userIcon');
    const dropdownMenu = document.getElementById('dropdownMenu');

    if (!userIcon || !dropdownMenu) return;

    const user = Auth.getCurrentUser();

    if (user) {
      // Pre-render immediate display using cache
      const displayName = user.name || user.email || 'User';
      const firstWord = displayName.split(' ')[0];
      userIcon.innerHTML = `👤 <span class="user-name-text">${firstWord}</span>`;

      const initial = (user.name || 'U').charAt(0).toUpperCase();
      dropdownMenu.innerHTML = `
        <div class="dropdown-user-profile">
          <div class="user-avatar-badge">${initial}</div>
          <div class="user-details">
            <h3>${user.name || 'User'}</h3>
            <p class="user-email">${user.email || ''}</p>
            <p class="user-member-since">📅 Loading account...</p>
          </div>
        </div>
        <div class="dropdown-stats-grid">
          <div class="dropdown-stat-card">
            <span class="stat-icon">📦</span>
            <span class="stat-value" id="dropdownOrderCount">...</span>
            <span class="stat-label">Orders</span>
          </div>
          <div class="dropdown-stat-card">
            <span class="stat-icon">❤️</span>
            <span class="stat-value" id="dropdownWishlistCount">...</span>
            <span class="stat-label">Wishlist</span>
          </div>
          <div class="dropdown-stat-card">
            <span class="stat-icon">🛒</span>
            <span class="stat-value" id="dropdownCartCount">...</span>
            <span class="stat-label">Cart</span>
          </div>
        </div>
        <ul class="dropdown-menu-list">
          <li><a href="profile.html"><span class="menu-icon">👤</span> My Profile</a></li>
          <li><a href="profile.html#orders" onclick="setTimeout(() => { const el = document.getElementById('orderHistoryContainer'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 100);"><span class="menu-icon">📦</span> My Orders</a></li>
          <li><a href="wishlist.html"><span class="menu-icon">❤️</span> Wishlist</a></li>
          <li><a href="cart.html"><span class="menu-icon">🛒</span> Cart</a></li>
          <li><a href="profile.html"><span class="menu-icon">⚙️</span> Settings</a></li>
        </ul>
        <div class="dropdown-footer">
          <button onclick="logout()" class="btn-dropdown-logout">🚪 Logout</button>
        </div>
      `;

      // Fetch dynamic profile statistics from backend
      try {
        const response = await apiFetch('/api/user/profile');
        const profile = await response.json();
        
        if (profile.success) {
          // Update navbar name text with live API data
          const liveName = profile.name || profile.email || 'User';
          const liveFirstWord = liveName.split(' ')[0];
          userIcon.innerHTML = `👤 <span class="user-name-text">${liveFirstWord}</span>`;

          const liveInitial = (profile.name || 'U').charAt(0).toUpperCase();
          const formattedMemberSince = formatMemberSince(profile.memberSince);

          dropdownMenu.innerHTML = `
            <div class="dropdown-user-profile">
              <div class="user-avatar-badge">${liveInitial}</div>
              <div class="user-details">
                <h3>${profile.name || 'User'}</h3>
                <p class="user-email">${profile.email || ''}</p>
                <p class="user-member-since">📅 Member since ${formattedMemberSince}</p>
              </div>
            </div>
            <div class="dropdown-stats-grid">
              <div class="dropdown-stat-card" title="Orders Placed">
                <span class="stat-icon">📦</span>
                <span class="stat-value" id="dropdownOrderCount">${profile.orders}</span>
                <span class="stat-label">Orders</span>
              </div>
              <div class="dropdown-stat-card" title="Wishlist Items">
                <span class="stat-icon">❤️</span>
                <span class="stat-value" id="dropdownWishlistCount">${profile.wishlist}</span>
                <span class="stat-label">Wishlist</span>
              </div>
              <div class="dropdown-stat-card" title="Cart Items">
                <span class="stat-icon">🛒</span>
                <span class="stat-value" id="dropdownCartCount">${profile.cart}</span>
                <span class="stat-label">Cart</span>
              </div>
            </div>
            <ul class="dropdown-menu-list">
              <li><a href="profile.html"><span class="menu-icon">👤</span> My Profile</a></li>
              <li><a href="profile.html#orders" onclick="setTimeout(() => { const el = document.getElementById('orderHistoryContainer'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 100);"><span class="menu-icon">📦</span> My Orders</a></li>
              <li><a href="wishlist.html"><span class="menu-icon">❤️</span> Wishlist</a></li>
              <li><a href="cart.html"><span class="menu-icon">🛒</span> Cart</a></li>
              <li><a href="profile.html"><span class="menu-icon">⚙️</span> Settings</a></li>
            </ul>
            <div class="dropdown-footer">
              <button onclick="logout()" class="btn-dropdown-logout">🚪 Logout</button>
            </div>
          `;
        }
      } catch (err) {
        console.error('Error fetching live profile details, falling back to local counts:', err);
        // Fallback to local counts on network/API failure
        const [cart, wishlist, orders] = await Promise.all([
          StorageManager.getCart().catch(() => []),
          StorageManager.getWishlist().catch(() => []),
          StorageManager.getOrders().catch(() => [])
        ]);
        const cartCount = cart.reduce((sum, item) => sum + parseInt(item.quantity || 1, 10), 0);
        const wishlistCount = wishlist.length;
        const orderCount = orders.length;

        dropdownMenu.innerHTML = `
          <div class="dropdown-user-profile">
            <div class="user-avatar-badge">${initial}</div>
            <div class="user-details">
              <h3>${user.name || 'User'}</h3>
              <p class="user-email">${user.email || ''}</p>
              <p class="user-member-since">📅 Member since June 2026</p>
            </div>
          </div>
          <div class="dropdown-stats-grid">
            <div class="dropdown-stat-card">
              <span class="stat-icon">📦</span>
              <span class="stat-value" id="dropdownOrderCount">${orderCount}</span>
              <span class="stat-label">Orders</span>
            </div>
            <div class="dropdown-stat-card">
              <span class="stat-icon">❤️</span>
              <span class="stat-value" id="dropdownWishlistCount">${wishlistCount}</span>
              <span class="stat-label">Wishlist</span>
            </div>
            <div class="dropdown-stat-card">
              <span class="stat-icon">🛒</span>
              <span class="stat-value" id="dropdownCartCount">${cartCount}</span>
              <span class="stat-label">Cart</span>
            </div>
          </div>
          <ul class="dropdown-menu-list">
            <li><a href="profile.html"><span class="menu-icon">👤</span> My Profile</a></li>
            <li><a href="profile.html#orders" onclick="setTimeout(() => { const el = document.getElementById('orderHistoryContainer'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 100);"><span class="menu-icon">📦</span> My Orders</a></li>
            <li><a href="wishlist.html"><span class="menu-icon">❤️</span> Wishlist</a></li>
            <li><a href="cart.html"><span class="menu-icon">🛒</span> Cart</a></li>
            <li><a href="profile.html"><span class="menu-icon">⚙️</span> Settings</a></li>
          </ul>
          <div class="dropdown-footer">
            <button onclick="logout()" class="btn-dropdown-logout">🚪 Logout</button>
          </div>
        `;
      }
    } else {
      userIcon.innerHTML = '👤';
      dropdownMenu.innerHTML = `
        <div class="dropdown-header-guest">
          <div class="guest-avatar">👤</div>
          <h3>Guest User</h3>
          <p>You are not logged in.</p>
        </div>
        <div class="dropdown-actions">
          <a href="login.html" class="btn-dropdown-primary">Login</a>
          <a href="register.html" class="btn-dropdown-secondary">Register</a>
        </div>
        <div class="dropdown-benefits">
          <h4>Exclusive Benefits</h4>
          <ul>
            <li><span>📦</span> Track your orders</li>
            <li><span>❤️</span> Save your wishlist</li>
            <li><span>⚡</span> Faster checkout</li>
            <li><span>✨</span> Personalized recommendations</li>
          </ul>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error in updateUserDisplay:', error);
  }
}

// ========================================
// UTILITIES
// ========================================
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type}`;
  notification.style.position = 'fixed';
  notification.style.top = '100px';
  notification.style.right = '20px';
  notification.style.zIndex = '3000';
  notification.style.maxWidth = '400px';
  notification.style.transition = 'all 0.3s ease';
  
  const iconMap = {
    'success': '✓',
    'warning': '⚠',
    'error': '✗',
    'info': 'ℹ'
  };
  const icon = iconMap[type] || 'ℹ';
  notification.innerHTML = `<span style="font-size: 1.15rem; margin-right: 0.5rem; font-weight: bold;">${icon}</span> <span>${message}</span>`;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(-10px) scale(0.95)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'));
}

// Function to get product by ID in global catalog array
function getProductById(id) {
  const numId = parseInt(id, 10);
  return products.find(product => product.id === numId);
}

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', async () => {
  // First, render initial static cards as a fast fallback so sections are never empty
  if (document.getElementById('trendingProducts') || document.getElementById('newArrivals') || document.getElementById('featuredProducts')) {
    if (typeof products !== 'undefined' && products.length > 0) {
      renderProductCards('trendingProducts', products.slice().sort((a, b) => b.rating - a.rating).slice(0, 8), 'Sale');
      renderProductCards('newArrivals', products.slice().sort((a, b) => b.id - a.id).slice(0, 8), 'New');
      renderProductCards('featuredProducts', products.slice().sort((a, b) => b.reviews - a.reviews).slice(0, 8), 'Hot');
    }
  }

  // Check for pending notifications from redirects
  const pendingNotification = localStorage.getItem('pendingNotification');
  if (pendingNotification) {
    try {
      const { message, type } = JSON.parse(pendingNotification);
      showNotification(message, type);
    } catch (e) {}
    localStorage.removeItem('pendingNotification');
  }

  // Fetch live products from database API and populate catalog array
  try {
    const response = await fetch('/api/products');
    const data = await response.json();
    if (data.success) {
      window.products = data.products;
      products = data.products;

      // Re-render homepage containers with live API products
      if (document.getElementById('trendingProducts') || document.getElementById('newArrivals') || document.getElementById('featuredProducts')) {
        renderProductCards('trendingProducts', products.slice().sort((a, b) => b.rating - a.rating).slice(0, 8), 'Sale');
        renderProductCards('newArrivals', products.slice().sort((a, b) => b.id - a.id).slice(0, 8), 'New');
        renderProductCards('featuredProducts', products.slice().sort((a, b) => b.reviews - a.reviews).slice(0, 8), 'Hot');
      }
    }
  } catch (error) {
    console.error('Failed to load products from database API:', error);
  }

  StorageManager.init();
  await initializeNavbar();

  if (document.getElementById('trendingProducts') || document.getElementById('newArrivals') || document.getElementById('featuredProducts')) {
    await updateWishlistUI();
  }

  if (document.getElementById('productsContainer')) {
    // Recall applyFiltersAndSort with MySQL products once loaded
    if (window.products && window.products.length > 0) {
      if (typeof applyFiltersAndSort === 'function') {
        applyFiltersAndSort();
      }
    }
  }

  if (document.getElementById('productName') && document.getElementById('productCategory')) {
    const productId = getProductIdFromURL();
    if (productId) {
      renderProductDetails(productId);
      fetchProductReviews(productId);
      initializeReviewForm(productId);
      if (document.getElementById('imageLightbox')) {
        initializeLightbox();
      }
    }
  }

  if (document.getElementById('cartItems')) {
    await renderCart();
  }

  if (document.getElementById('wishlistItems')) {
    await renderWishlist();
  }

  if (document.getElementById('orderSummary') && document.getElementById('userName') && document.getElementById('userEmail')) {
    await renderCheckout();
  }

  if (document.getElementById('wishlistCount') && document.getElementById('orderCount')) {
    await renderProfile();
  }

  // Event delegation for product card actions (Add to Cart, Wishlist, View Details)
  document.addEventListener('click', async (e) => {
    // 1. Wishlist Button click
    const wishlistBtn = e.target.closest('.wishlist-btn');
    if (wishlistBtn) {
      e.preventDefault();
      e.stopPropagation();
      const productId = parseInt(wishlistBtn.dataset.productId, 10);
      if (wishlistBtn.classList.contains('active') && window.location.pathname.includes('wishlist.html')) {
        await removeFromWishlist(productId);
      } else {
        await toggleWishlist(productId);
      }
      return;
    }

    // 2. Add To Cart Button click
    const addToCartBtn = e.target.closest('[data-action="add-to-cart"]');
    if (addToCartBtn) {
      e.preventDefault();
      e.stopPropagation();
      const productId = parseInt(addToCartBtn.dataset.productId, 10);
      const product = getProductById(productId);
      let size = null;
      if (product && product.sizes && product.sizes.length > 0) {
        size = product.sizes[0]; // use first size as default for quick adds
      }
      await addToCart(productId, 1, size);
      return;
    }

    // 3. Move To Cart Button click (from wishlist page)
    const moveToCartBtn = e.target.closest('[data-action="move-to-cart"]');
    if (moveToCartBtn) {
      e.preventDefault();
      e.stopPropagation();
      const productId = parseInt(moveToCartBtn.dataset.productId, 10);
      await moveToCart(productId);
      return;
    }

    // 4. View Details Button click
    const viewDetailsBtn = e.target.closest('[data-action="view-details"]');
    if (viewDetailsBtn) {
      e.preventDefault();
      e.stopPropagation();
      const productId = viewDetailsBtn.dataset.productId;
      window.location.href = `product.html?id=${productId}`;
      return;
    }

    // 5. General Product Card click
    const productCard = e.target.closest('.product-card');
    if (productCard && !e.target.closest('.product-actions') && !e.target.closest('.wishlist-btn')) {
      const productId = productCard.dataset.productId;
      if (productId) {
        window.location.href = `product.html?id=${productId}`;
      }
    }
  });
});
