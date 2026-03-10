// ============================================================
//  JUMIA ELECTRONICS — products.js
//  Product card rendering, filtering, sorting, view toggle
// ============================================================

let activeFilters   = { cats: [], brands: [] };
let minPrice        = 0;
let maxPrice        = 999999;
let currentView     = 'grid';
let filteredProducts = [...products];

/* ── Build a single product card HTML ── */
function renderCard(p) {
  const badgeMap = { sale: `-${p.discount}%`, new: 'NEW', hot: 'HOT' };
  const badgeHTML = p.badge
    ? `<span class="pbadge badge-${p.badge}">${badgeMap[p.badge]}</span>`
    : '';

  return `
    <div class="pcard" onclick="openDetail(${p.id})">
      <div class="pcard-img">
        ${p.icon}
        ${badgeHTML}
        <button class="pwish"
          onclick="event.stopPropagation(); showToast('❤️ Added to wishlist')">♡</button>
      </div>
      <div class="pcard-body">
        <div class="pname">${p.name}</div>
        <div class="pprice">
          <span class="pcurrent">${fmtPrice(p.price)}</span>
          ${p.old
            ? `<span class="pold">${fmtPrice(p.old)}</span>
               <span class="pdiscount">-${p.discount}%</span>`
            : ''}
        </div>
        <div class="prating">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span>
          <span class="rcount">(${p.reviews.toLocaleString()})</span>
        </div>
      </div>
      <button class="pcard-add" onclick="event.stopPropagation(); addToCart(${p.id})">
        🛒 Add to Cart
      </button>
    </div>`;
}

/* ── Populate the Home: Flash Sale grid ── */
function initFlashGrid() {
  const flashItems = products.filter(p => p.badge === 'sale').slice(0, 5);
  document.getElementById('flashGrid').innerHTML = flashItems.map(renderCard).join('');
}

/* ── Populate the Home: Top Picks grid ── */
function initTopPicks() {
  const topItems = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 5);
  document.getElementById('topPicksGrid').innerHTML = topItems.map(renderCard).join('');
}

/* ── Populate the Home: Brands row ── */
function initBrands() {
  document.getElementById('brandsRow').innerHTML = brands.map(b => `
    <div class="brand-chip" onclick="filterProducts('${b.cat}')">${b.name}</div>
  `).join('');
}

/* ── Navigate to products page with a pre-set category ── */
function filterProducts(cat) {
  activeFilters = { cats: [cat], brands: [] };
  document.getElementById('currentCat').textContent        = cat;
  document.getElementById('productsPageTitle').textContent = cat;
  document.getElementById('productsPageSub').textContent   =
    `Top ${cat} deals at the best prices`;
  showPage('products');
}

/* ── Re-render the products list based on current filters ── */
function renderProductsList() {
  let list = [...products];

  if (activeFilters.cats.length > 0) {
    list = list.filter(p => activeFilters.cats.includes(p.cat));
  }
  if (activeFilters.brands.length > 0) {
    list = list.filter(p => activeFilters.brands.includes(p.brand));
  }
  list = list.filter(p => p.price >= minPrice && p.price <= maxPrice);

  filteredProducts = list;
  document.getElementById('prodCount').textContent = list.length;

  const container = document.getElementById('productsList');

  if (currentView === 'grid') {
    container.className = 'products-grid';
  } else {
    container.className = 'products-list';
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:60px;color:var(--muted);grid-column:1/-1">
        <div style="font-size:60px;margin-bottom:12px">🔍</div>
        <h3 style="font-size:18px;color:var(--dark);margin-bottom:8px">No products found</h3>
        <p>Try adjusting your filters or search terms</p>
      </div>`;
  } else {
    container.innerHTML = list.map(renderCard).join('');
  }

  renderPagination();
}

/* ── Simple pagination placeholder ── */
function renderPagination() {
  document.getElementById('pagination').innerHTML = `
    <button class="pag-btn active">1</button>
    <button class="pag-btn">2</button>
    <button class="pag-btn">3</button>
    <button class="pag-btn">›</button>`;
}

/* ── Checkbox filter handler ── */
function applyFilter(el, type, val) {
  if (type === 'cat') {
    if (el.checked) {
      activeFilters.cats.push(val);
    } else {
      activeFilters.cats = activeFilters.cats.filter(c => c !== val);
    }
  } else {
    if (el.checked) {
      activeFilters.brands.push(val);
    } else {
      activeFilters.brands = activeFilters.brands.filter(b => b !== val);
    }
  }
  renderProductsList();
}

/* ── Price range filter ── */
function applyPriceFilter() {
  minPrice = parseInt(document.getElementById('minPrice').value) || 0;
  maxPrice = parseInt(document.getElementById('maxPrice').value) || 999999;
  renderProductsList();
}

/* ── Clear all filters ── */
function clearFilters() {
  activeFilters = { cats: [], brands: [] };
  minPrice = 0;
  maxPrice = 999999;
  document.querySelectorAll('.filter-check input').forEach(i => (i.checked = false));
  document.getElementById('minPrice').value = 0;
  document.getElementById('maxPrice').value = 500000;
  renderProductsList();
}

/* ── Sort products ── */
function sortProducts(val) {
  if (val === 'price-asc')  filteredProducts.sort((a, b) => a.price - b.price);
  if (val === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
  if (val === 'rating')     filteredProducts.sort((a, b) => b.rating - a.rating);
  if (val === 'discount')   filteredProducts.sort((a, b) => b.discount - a.discount);
  document.getElementById('productsList').innerHTML =
    filteredProducts.map(renderCard).join('');
}

/* ── Grid / List view toggle ── */
function setView(v) {
  currentView = v;
  document.getElementById('gridViewBtn').classList.toggle('active', v === 'grid');
  document.getElementById('listViewBtn').classList.toggle('active', v === 'list');
  renderProductsList();
}
