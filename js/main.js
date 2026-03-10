// ============================================================
//  JUMIA ELECTRONICS — main.js
//  App initialization, countdown timer, search, toast
// ============================================================

/* ── Toast Notification ── */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ── Flash Sale Countdown Timer ── */
function startCountdown() {
  let h = 4, m = 27, s = 59;
  setInterval(() => {
    s--;
    if (s < 0)  { s = 59; m--; }
    if (m < 0)  { m = 59; h--; }
    if (h < 0)  { h = 23; m = 59; s = 59; }
    document.getElementById('ch').textContent = String(h).padStart(2, '0');
    document.getElementById('cm').textContent = String(m).padStart(2, '0');
    document.getElementById('cs').textContent = String(s).padStart(2, '0');
  }, 1000);
}

/* ── Auto-rotate Hero Slider ── */
function startSlider() {
  setInterval(() => {
    const total  = document.querySelectorAll('.slide').length;
    const next   = (slideIndex + 1) % total;
    goSlide(next);
  }, 4000);
}

/* ── Search (press Enter to search) ── */
function initSearch() {
  document.getElementById('searchInput').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;

    const query = this.value.trim().toLowerCase();
    if (!query) {
      showPage('products');
      return;
    }

    // Filter products globally by name, brand, or category
    const results = products.filter(p =>
      p.name.toLowerCase().includes(query)  ||
      p.brand.toLowerCase().includes(query) ||
      p.cat.toLowerCase().includes(query)
    );

    // Update state so renderProductsList uses these results
    activeFilters    = { cats: [], brands: [] };
    filteredProducts = results;

    document.getElementById('productsPageTitle').textContent = `Search: "${this.value}"`;
    document.getElementById('productsPageSub').textContent   = `${results.length} results found`;
    document.getElementById('currentCat').textContent        = 'Search Results';

    showPage('products');

    // Render results directly (bypass category filter inside renderProductsList)
    setTimeout(() => {
      document.getElementById('prodCount').textContent      = results.length;
      document.getElementById('productsList').className     = 'products-grid';
      document.getElementById('productsList').innerHTML     =
        results.length > 0
          ? results.map(renderCard).join('')
          : `<div style="text-align:center;padding:60px;color:var(--muted);grid-column:1/-1">
               <div style="font-size:60px;margin-bottom:12px">🔍</div>
               <h3 style="font-size:18px;color:var(--dark);margin-bottom:8px">No results found</h3>
               <p>Try a different search term</p>
             </div>`;
    }, 50);
  });
}

/* ── Initialise everything on DOMContentLoaded ── */
document.addEventListener('DOMContentLoaded', () => {
  initFlashGrid();     // Home: flash sale row
  initTopPicks();      // Home: top picks grid
  initBrands();        // Home: brand chips

  startCountdown();    // Flash sale timer
  startSlider();       // Hero auto-slide

  initSearch();        // Search bar (Enter key)
});
