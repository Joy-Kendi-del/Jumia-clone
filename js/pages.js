// ============================================================
//  JUMIA ELECTRONICS — pages.js
//  Page navigation, product detail, tabs, slider
// ============================================================

let currentProduct = null;
let slideIndex     = 0;

/* ── Page Router ── */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Run page-specific setup
  if (page === 'cart')     renderCart();
  if (page === 'checkout') renderCheckout();
  if (page === 'products') renderProductsList();
}

/* ── Hero Slider ── */
function goSlide(i) {
  document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sdot').forEach(d => d.classList.remove('active'));

  // Activate all slides at index i and their dots
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.sdot');

  // Each slide contains its own set of dots — we update by slide position
  slideIndex = i;

  // Show correct slide
  slides.forEach((slide, idx) => {
    if (idx === i) slide.classList.add('active');
  });

  // Update dots inside the active slide
  const activeDots = slides[i].querySelectorAll('.sdot');
  activeDots.forEach((d, idx) => {
    d.classList.toggle('active', idx === i);
  });
}

/* ── Product Detail ── */
function openDetail(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;

  // Basic info
  document.getElementById('detailMainImg').textContent    = p.icon;
  document.getElementById('detailBrand').textContent      = p.brand;
  document.getElementById('detailName').textContent       = p.name;
  document.getElementById('detailPrice').textContent      = fmtPrice(p.price);
  document.getElementById('detailOld').textContent        = p.old ? fmtPrice(p.old) : '';
  document.getElementById('detailCatBread').textContent   = p.cat;
  document.getElementById('detailNameBread').textContent  = p.name.slice(0, 35) + '...';
  document.getElementById('detailQty').value = 1;

  // Save amount
  const saved = p.old ? p.old - p.price : 0;
  document.getElementById('detailSave').textContent = saved > 0
    ? `You save: ${fmtPrice(saved)} (${p.discount}% OFF)`
    : '';

  // Rating stars
  document.getElementById('detailStars').textContent =
    '★'.repeat(Math.floor(p.rating)) + '☆'.repeat(5 - Math.floor(p.rating));
  document.getElementById('detailRatingText').textContent =
    `${p.rating} (${p.reviews.toLocaleString()} reviews)`;

  // Thumbnails
  const thumbEmojis = [p.icon, '📦', '🔍', '🌟'];
  document.getElementById('detailThumbs').innerHTML = thumbEmojis.map((e, i) => `
    <div class="thumb ${i === 0 ? 'active' : ''}"
      onclick="setActiveThumb(this)">${e}</div>
  `).join('');

  // Storage variants
  document.getElementById('storageVariants').innerHTML =
    (p.storage || []).length > 0
      ? p.storage.map((s, i) => `
          <button class="vbtn ${i === 0 ? 'active' : ''}"
            onclick="selectVariant(this)">${s}</button>`).join('')
      : '<span style="color:var(--muted);font-size:13px">One size</span>';

  // Color variants
  document.getElementById('colorVariants').innerHTML =
    (p.colors || []).length > 0
      ? p.colors.map((c, i) => `
          <button class="vbtn ${i === 0 ? 'active' : ''}"
            onclick="selectVariant(this)">${c}</button>`).join('')
      : '<span style="color:var(--muted);font-size:13px">One color</span>';

  // Description tab
  document.getElementById('tab-desc').innerHTML = `<p>${p.desc}</p>`;

  // Specs tab
  document.getElementById('specTable').innerHTML =
    Object.entries(p.specs || {}).map(([k, v]) =>
      `<tr><td>${k.replace(/_/g, ' ')}</td><td>${v}</td></tr>`
    ).join('');

  // Reviews tab
  document.getElementById('tab-reviews').innerHTML =
    (p.reviews_data || []).map(r => `
      <div class="review-card">
        <div class="review-head">
          <span class="reviewer">👤 ${r.name}</span>
          <span class="review-date">
            ${r.rating === 5 ? '★★★★★' : '★★★★☆'} · Verified Purchase
          </span>
        </div>
        <div class="review-text">${r.text}</div>
      </div>`
    ).join('');

  // Reset tabs to first
  document.querySelectorAll('.tab-btn').forEach((b, i) =>
    b.classList.toggle('active', i === 0));
  document.querySelectorAll('.tab-content').forEach((t, i) =>
    t.classList.toggle('active', i === 0));

  showPage('detail');
}

/* ── Thumbnail selector ── */
function setActiveThumb(el) {
  el.parentNode.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

/* ── Variant selector (storage / color) ── */
function selectVariant(el) {
  el.parentNode.querySelectorAll('.vbtn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

/* ── Quantity control on detail page ── */
function changeQty(delta) {
  const inp = document.getElementById('detailQty');
  let v = parseInt(inp.value) + delta;
  if (v < 1)  v = 1;
  if (v > 10) v = 10;
  inp.value = v;
}

/* ── Add to cart from detail page ── */
function addToCartFromDetail() {
  if (!currentProduct) return;
  const qty = parseInt(document.getElementById('detailQty').value);
  for (let i = 0; i < qty; i++) addToCart(currentProduct.id);
}

/* ── Buy now from detail page ── */
function buyNow() {
  addToCartFromDetail();
  showPage('checkout');
}

/* ── Tab switcher on detail page ── */
function switchTab(btn, tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

/* ── Payment / Delivery method selector ── */
document.addEventListener('click', function (e) {
  const method = e.target.closest('.pay-method');
  if (method) {
    const group = method.parentNode;
    group.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
    method.classList.add('selected');
  }
});
