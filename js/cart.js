// ============================================================
//  JUMIA ELECTRONICS — cart.js
//  Shopping cart state and functions
// ============================================================

let cart = [];

/* ── Helpers ── */
function fmtPrice(p) {
  return 'KES ' + p.toLocaleString();
}

/* ── Add / Remove / Change Qty ── */
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  updateCartBadge();
  showToast('🛒 ' + p.name.slice(0, 30) + '... added!');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartBadge();
  renderCart();
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    updateCartBadge();
    renderCart();
  }
}

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getCartItemCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

/* ── Badge ── */
function updateCartBadge() {
  document.getElementById('cartBadge').textContent = getCartItemCount();
}

/* ── Render Cart Page ── */
function renderCart() {
  const content = document.getElementById('cartContent');
  const summary = document.getElementById('cartSummary');

  if (cart.length === 0) {
    content.innerHTML = `
      <div class="empty-cart">
        <span class="ec-icon">🛒</span>
        <h3>Your cart is empty</h3>
        <p>Add some amazing electronics to get started!</p>
        <button class="btn-primary"
          onclick="showPage('products')"
          style="display:inline-block;padding:12px 32px;border-radius:11px">
          Start Shopping →
        </button>
      </div>`;
    summary.innerHTML = '';
    return;
  }

  const subtotal = getCartTotal();

  // Cart table
  content.innerHTML = `
    <div class="cart-table">
      <div class="cart-table-head">
        <span>Product</span>
        <span>Price</span>
        <span>Quantity</span>
        <span>Total</span>
        <span></span>
      </div>
      ${cart.map(item => `
        <div class="cart-row">
          <div class="cart-product">
            <span class="cart-product-img">${item.icon}</span>
            <div>
              <div class="cart-product-name">${item.name}</div>
              <div class="cart-product-meta">Brand: ${item.brand}</div>
            </div>
          </div>
          <div class="cart-price">${fmtPrice(item.price)}</div>
          <div>
            <div class="cart-qty-ctrl">
              <button class="cq-btn" onclick="changeCartQty(${item.id}, -1)">−</button>
              <input class="cq-num" value="${item.qty}" readonly />
              <button class="cq-btn" onclick="changeCartQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <div class="cart-total-price">${fmtPrice(item.price * item.qty)}</div>
          <button class="cart-remove" onclick="removeFromCart(${item.id})">🗑️</button>
        </div>`).join('')}
    </div>`;

  // Summary sidebar
  summary.innerHTML = `
    <div class="summary-title">Order Summary</div>
    <div class="coupon-row">
      <input class="coupon-input" placeholder="Enter coupon code" />
      <button class="coupon-btn" onclick="showToast('✅ Coupon applied!')">Apply</button>
    </div>
    <div class="summary-row">
      <span>Subtotal (${getCartItemCount()} items)</span>
      <span>${fmtPrice(subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Delivery</span>
      <span style="color:var(--green)">KES 250</span>
    </div>
    <div class="summary-row">
      <span>Discount</span>
      <span style="color:var(--red)">– KES 0</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>${fmtPrice(subtotal + 250)}</span>
    </div>
    <button class="checkout-btn" onclick="showPage('checkout')">Proceed to Checkout →</button>
    <button
      style="width:100%;background:none;border:2px solid var(--orange);color:var(--orange);
             padding:11px;border-radius:11px;font-size:14px;font-weight:700;margin-top:10px"
      onclick="showPage('products')">
      ← Continue Shopping
    </button>
    <div style="text-align:center;font-size:11.5px;color:var(--muted);margin-top:12px">
      🔐 Secure checkout guaranteed
    </div>`;
}

/* ── Render Checkout Order Summary ── */
function renderCheckout() {
  const subtotal = getCartTotal();
  document.getElementById('coSubtotal').textContent = fmtPrice(subtotal);
  document.getElementById('coTotal').textContent    = fmtPrice(subtotal + 250);

  document.getElementById('checkoutOrderItems').innerHTML = cart.map(item => `
    <div class="order-item-sm">
      <span class="oimg">${item.icon}</span>
      <span class="oname">${item.name.slice(0, 40)}... × ${item.qty}</span>
      <span class="oprice">${fmtPrice(item.price * item.qty)}</span>
    </div>`).join('');
}

/* ── Place Order ── */
function placeOrder() {
  const year     = new Date().getFullYear();
  const num      = String(Math.floor(Math.random() * 99999)).padStart(5, '0');
  const orderNum = `#JM-${year}-${num}`;

  document.getElementById('orderNumber').textContent = orderNum;

  // Clear cart after order
  cart = [];
  updateCartBadge();
  showPage('confirm');
}
