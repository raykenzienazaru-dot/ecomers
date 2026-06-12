// Database Menu TET Caffe
const menuData = [
  {
    id: 'espresso',
    name: 'Espresso Classic',
    description: 'Kopi hitam pekat dengan aroma kuat dan rasa bold yang membangunkan hari.',
    price: 25000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Hot'], sugar: ['No Sugar'] }
  },
  {
    id: 'latte',
    name: 'Caffe Latte',
    description: 'Espresso lembut berpadu susu steamed creamy dengan latte art cantik.',
    price: 35000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Hot', 'Ice'], sugar: ['Normal', 'Less Sugar', 'No Sugar'] }
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Perpaduan sempurna espresso, susu, dan foam tebal yang memanjakan.',
    price: 32000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Hot', 'Ice'], sugar: ['Normal', 'Less Sugar', 'No Sugar'] }
  },
  {
    id: 'coldbrew',
    name: 'Cold Brew',
    description: 'Kopi dingin diseduh 12 jam, menghasilkan rasa smooth dan segar.',
    price: 38000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Ice'], sugar: ['Normal', 'Less Sugar', 'No Sugar'] }
  },
  {
    id: 'matcha',
    name: 'Matcha Latte',
    description: 'Matcha premium Jepang dengan susu segar, manis dan menyegarkan.',
    price: 40000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Hot', 'Ice'], sugar: ['Normal', 'Less Sugar', 'No Sugar'] }
  },
  {
    id: 'hotchocolate',
    name: 'Hot Chocolate',
    description: 'Cokelat panas creamy dengan marshmallow lembut, hangat di hati.',
    price: 30000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop&q=60',
    badge: 'BARU',
    options: { temp: ['Hot', 'Ice'], sugar: ['Normal', 'Less Sugar'] }
  },
  {
    id: 'thaitea',
    name: 'Thai Tea',
    description: 'Teh Thailand manis dengan susu kental, segar dan creamy sempurna.',
    price: 28000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Ice'], sugar: ['Normal', 'Less Sugar'] }
  },
  {
    id: 'lemontea',
    name: 'Lemon Tea',
    description: 'Teh lemon segar dengan madu, menyegarkan dan kaya vitamin C.',
    price: 22000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Hot', 'Ice'], sugar: ['Normal', 'Less Sugar'] }
  },
  {
    id: 'smoothie',
    name: 'Strawberry Smoothie',
    description: 'Smoothie strawberry segar dengan yogurt, manis dan menyehatkan.',
    price: 35000,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: { temp: ['Ice'], sugar: ['Normal'] }
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    description: 'Croissant renyah berlapis mentega, cocok menemani kopi pagi kamu.',
    price: 28000,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: {}
  },
  {
    id: 'redvelvet',
    name: 'Red Velvet Cake',
    description: 'Kue red velvet lembut dengan cream cheese frosting yang lezat.',
    price: 42000,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: {}
  },
  {
    id: 'brownies',
    name: 'Fudgy Brownies',
    description: 'Brownies cokelat fudgy dengan kacang almond, manis dan chewy.',
    price: 32000,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60',
    badge: 'BARU',
    options: {}
  },
  {
    id: 'cookies',
    name: 'Choco Chip Cookies',
    description: 'Cookies renyah dengan choco chip melimpah, pas untuk teman ngopi.',
    price: 25000,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: {}
  },
  {
    id: 'sandwich',
    name: 'Club Sandwich',
    description: 'Sandwich isi ayam, telur, sayur segar dengan roti gandum panggang.',
    price: 38000,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=60',
    badge: '',
    options: {}
  }
];

// Inisialisasi State Aplikasi
let cart = JSON.parse(localStorage.getItem('tetcaffe_cart')) || {};
let comments = JSON.parse(localStorage.getItem('tetcaffe_comments')) || [
  { name: 'Rina S.', rating: 5, comment: 'Kopinya enak banget, suasananya cozy, dan barista-nya ramah. Pasti balik lagi!' },
  { name: 'Dimas P.', rating: 5, comment: 'Cold Brew-nya juara! Segar dan tidak terlalu pahit. Cocok buat kerja seharian.' },
  { name: 'Sari W.', rating: 4, comment: 'Tempatnya instagramable, menunya variatif. Matcha Latte-nya recommended!' }
];
let currentCategory = 'all';
let searchQuery = '';
let selectedPayMethod = '';

// Format angka ke format Rupiah
function formatRp(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

// Menjalankan inisialisasi saat DOM selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi Tema
  initTheme();
  
  // Render Data Dinamis
  renderMenu();
  renderComments();
  updateCartCount();

  // Setup Event Listener Ulasan
  const nameInput = document.getElementById('inputName');
  if (nameInput) {
    // Membaca scroll event untuk navbar link active highlighting
    window.addEventListener('scroll', handleNavbarScroll);
  }

  // Setup close modal by clicking overlay
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal(this.id);
      }
    });
  });
});

/* ==================== TEMA (LIGHT/DARK) ==================== */
function initTheme() {
  const savedTheme = localStorage.getItem('tetcaffe_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeButtonIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('tetcaffe_theme', newTheme);
  updateThemeButtonIcon(newTheme);
  showToast(`☀️ Mode ${newTheme === 'dark' ? 'Gelap' : 'Terang'} Diaktifkan`);
}

function updateThemeButtonIcon(theme) {
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.innerHTML = theme === 'dark' ? '<i class="fi fi-rr-sun"></i>' : '<i class="fi fi-rr-moon"></i>';
  }
}

/* ==================== NAVIGATION ==================== */
function handleNavbarScroll() {
  const sections = ['home', 'menu', 'content', 'comments'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) {
      current = id;
    }
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

function toggleMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  if (navLinks) {
    navLinks.classList.toggle('open');
  }
}

function closeMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  if (navLinks && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
  }
}

function setActive(el) {
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
  closeMobileMenu();
}

/* ==================== RENDER MENU (DYNAMIC) ==================== */
function renderMenu() {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  // Filter menu berdasarkan kategori & pencarian
  const filteredMenu = menuData.filter(item => {
    const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filteredMenu.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">
      <span style="font-size: 48px;"><i class="fi fi-rr-search-alt"></i></span>
      <p style="margin-top: 10px;">Menu tidak ditemukan. Coba kata kunci lain.</p>
    </div>`;
    return;
  }

  filteredMenu.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-card';

    // Opsi variasi jika ada
    let optionsHtml = '';
    if (item.options && Object.keys(item.options).length > 0) {
      optionsHtml = `<div class="product-options">`;
      if (item.options.temp) {
        optionsHtml += `
          <div class="option-select-wrap">
            <label for="temp-${item.id}">Suhu</label>
            <select id="temp-${item.id}">
              ${item.options.temp.map(t => `<option value="${t}">${t}</option>`).join('')}
            </select>
          </div>
        `;
      }
      if (item.options.sugar) {
        optionsHtml += `
          <div class="option-select-wrap">
            <label for="sugar-${item.id}">Manis</label>
            <select id="sugar-${item.id}">
              ${item.options.sugar.map(s => `<option value="${s}">${s}</option>`).join('')}
            </select>
          </div>
        `;
      }
      optionsHtml += `</div>`;
    }

    card.innerHTML = `
      <div class="menu-image-container">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="menu-card-body">
        <div class="menu-card-header">
          <h3>${item.name}</h3>
          ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
        </div>
        <p>${item.description}</p>
        ${optionsHtml}
        <div class="menu-card-footer">
          <span class="price">${formatRp(item.price)}</span>
          <button class="btn-order" onclick="addProductToCart('${item.id}')"><i class="fi fi-rr-shopping-bag"></i> Pesan</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function showCategory(buttonEl, category) {
  currentCategory = category;
  document.querySelectorAll('.menu-tab').forEach(btn => btn.classList.remove('active'));
  buttonEl.classList.add('active');
  renderMenu();
}

function handleSearch(val) {
  searchQuery = val.trim();
  renderMenu();
}

/* ==================== TOAST NOTIFICATION ==================== */
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
}

/* ==================== KERANJANG BELANJA (CART) ==================== */
function addProductToCart(id) {
  const item = menuData.find(m => m.id === id);
  if (!item) return;

  // Baca opsi variasi jika ada
  let optionText = [];
  const tempEl = document.getElementById(`temp-${id}`);
  const sugarEl = document.getElementById(`sugar-${id}`);
  
  if (tempEl) optionText.push(tempEl.value);
  if (sugarEl) optionText.push(sugarEl.value);
  
  const optionsString = optionText.join(', ');
  const cartKey = item.name + (optionsString ? ` (${optionsString})` : '');

  if (cart[cartKey]) {
    cart[cartKey].qty++;
  } else {
    cart[cartKey] = {
      name: item.name,
      baseName: item.name,
      qty: 1,
      price: item.price,
      options: optionsString
    };
  }

  updateCartCount();
  saveCart();
  showToast(`✅ ${cartKey} ditambahkan ke keranjang!`);
}

function updateCartCount() {
  const totalQty = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  const cartCountEl = document.getElementById('cartCount');
  if (cartCountEl) {
    cartCountEl.textContent = totalQty;
  }
}

function saveCart() {
  localStorage.setItem('tetcaffe_cart', JSON.stringify(cart));
}

function openCart() {
  renderCart();
  document.getElementById('cartModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function renderCart() {
  const isEmpty = Object.keys(cart).length === 0;
  document.getElementById('cartEmpty').style.display = isEmpty ? 'block' : 'none';
  document.getElementById('cartContent').style.display = isEmpty ? 'none' : 'block';

  if (isEmpty) return;

  const list = document.getElementById('cartList');
  list.innerHTML = '';
  let total = 0;

  Object.entries(cart).forEach(([key, item]) => {
    const subtotal = item.qty * item.price;
    total += subtotal;

    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        ${item.options ? `<div class="cart-item-desc">${item.options}</div>` : ''}
      </div>
      <div class="qty-ctrl">
        <button onclick="changeQty('${key}', -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty('${key}', 1)">+</button>
      </div>
      <span class="cart-item-price">${formatRp(subtotal)}</span>
    `;
    list.appendChild(li);
  });

  document.getElementById('cartTotalPrice').textContent = formatRp(total);
  renderChart();
}

function changeQty(key, delta) {
  if (!cart[key]) return;
  cart[key].qty += delta;
  if (cart[key].qty <= 0) {
    delete cart[key];
  }
  updateCartCount();
  saveCart();
  renderCart();
}

function clearCart() {
  cart = {};
  updateCartCount();
  saveCart();
  renderCart();
  showToast('🗑️ Keranjang belanja telah dikosongkan.');
}

/* ==================== GRAPHIC / CHART IN CART ==================== */
function renderChart() {
  const container = document.getElementById('chartBars');
  if (!container) return;
  
  container.innerHTML = '';
  const entries = Object.entries(cart);
  if (entries.length === 0) return;

  const maxQty = Math.max(...entries.map(([, item]) => item.qty));

  entries.forEach(([key, item]) => {
    const heightPct = maxQty > 0 ? (item.qty / maxQty) * 90 : 0; // max 90px
    const wrap = document.createElement('div');
    wrap.className = 'bar-wrap';
    
    // Label ringkas jika terlalu panjang
    let displayName = item.baseName;
    if (item.options) displayName += ` (${item.options.split(',')[0]})`;

    wrap.innerHTML = `
      <span class="bar-qty">${item.qty}x</span>
      <div class="bar" style="height:${heightPct}px;"></div>
      <span class="bar-label">${displayName}</span>
    `;
    container.appendChild(wrap);
  });
}

/* ==================== PAYMENT SYSTEM ==================== */
function openPayment() {
  let html = '';
  let total = 0;
  
  Object.values(cart).forEach(item => {
    const sub = item.qty * item.price;
    total += sub;
    const detail = item.options ? ` <small style="color:var(--text-muted);">(${item.options})</small>` : '';
    html += `
      <div class="pay-row">
        <span>${item.qty}x ${item.baseName}${detail}</span>
        <span>${formatRp(sub)}</span>
      </div>
    `;
  });
  
  html += `
    <div class="pay-row total">
      <span>Total Pembayaran</span>
      <span>${formatRp(total)}</span>
    </div>
  `;
  
  document.getElementById('paySummary').innerHTML = html;

  // Reset Form Pembayaran
  selectedPayMethod = '';
  document.querySelectorAll('.pay-method').forEach(el => el.classList.remove('selected'));
  document.getElementById('payDetailBox').style.display = 'none';
  document.getElementById('payName').value = '';
  document.getElementById('payNote').value = '';
  document.getElementById('payForm').style.display = 'block';
  document.getElementById('paySuccess').style.display = 'none';

  closeModal('cartModal');
  document.getElementById('payModal').classList.add('open');
}

function selectPayMethod(el, method) {
  document.querySelectorAll('.pay-method').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  selectedPayMethod = method;

  const box = document.getElementById('payDetailBox');
  const info = {
    cash: '💵 Silakan lakukan pembayaran di kasir saat mengambil pesanan.',
    qris: '📱 QRIS otomatis akan tertera di kasir. Silakan tunjukkan nama pemesan.',
    transfer: '🏦 Silakan transfer ke Rekening BCA: 1234567890 a/n TET Caffe. Kirim bukti transfer di kasir.',
    ewallet: '💳 GoPay / OVO / Dana: 0812-3456-7890 (TET Caffe).'
  };
  
  box.textContent = info[method] || '';
  box.style.display = 'block';
}

function processPayment() {
  const name = document.getElementById('payName').value.trim();
  if (!name) {
    showToast('⚠️ Masukkan nama pemesan!');
    return;
  }
  if (!selectedPayMethod) {
    showToast('⚠️ Pilih metode pembayaran!');
    return;
  }

  const note = document.getElementById('payNote').value.trim();
  const methodLabel = { cash: 'Cash', qris: 'QRIS', transfer: 'Transfer Bank', ewallet: 'E-Wallet' };
  const now = new Date();
  const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const orderId = 'TET-' + Math.random().toString(36).substr(2, 6).toUpperCase();

  let total = 0;
  let itemLines = '';
  
  Object.values(cart).forEach(item => {
    const sub = item.qty * item.price;
    total += sub;
    const detail = item.options ? `<br><small style="color:var(--text-muted);font-size:10px;">${item.options}</small>` : '';
    itemLines += `
      <div style="display:flex; justify-content:space-between; margin-bottom: 6px; font-size:12px;">
        <span>${item.qty}x ${item.baseName}${detail}</span>
        <span>${formatRp(sub)}</span>
      </div>
    `;
  });

  document.getElementById('receiptBox').innerHTML = `
    <div style="text-align:center; font-family:var(--font-heading); font-size:18px; color:var(--brown); font-weight:900; margin-bottom:12px;">TET Caffe</div>
    <div style="border-top:1px dashed var(--border-color); margin:8px 0;"></div>
    <div style="display:flex; justify-content:space-between; color:var(--text-muted); font-size:11px; margin-bottom:3px;">
      <span>No. Order</span><span>${orderId}</span>
    </div>
    <div style="display:flex; justify-content:space-between; color:var(--text-muted); font-size:11px; margin-bottom:3px;">
      <span>Pelanggan</span><span>${name}</span>
    </div>
    <div style="display:flex; justify-content:space-between; color:var(--text-muted); font-size:11px; margin-bottom:3px;">
      <span>Tanggal</span><span>${dateStr}, ${timeStr}</span>
    </div>
    <div style="display:flex; justify-content:space-between; color:var(--text-muted); font-size:11px; margin-bottom:3px;">
      <span>Metode</span><span>${methodLabel[selectedPayMethod]}</span>
    </div>
    ${note ? `
    <div style="display:flex; justify-content:space-between; color:var(--text-muted); font-size:11px; margin-bottom:3px;">
      <span>Catatan</span><span>${note}</span>
    </div>` : ''}
    <div style="border-top:1px dashed var(--border-color); margin:10px 0;"></div>
    ${itemLines}
    <div style="border-top:1px dashed var(--border-color); margin:10px 0;"></div>
    <div style="display:flex; justify-content:space-between; font-weight:800; font-size:15px; color:var(--text-primary);">
      <span>TOTAL</span><span>${formatRp(total)}</span>
    </div>
    <div style="text-align:center; margin-top:16px; color:var(--text-muted); font-size:11px;">Terima kasih sudah memesan! ☕</div>
  `;

  document.getElementById('payForm').style.display = 'none';
  document.getElementById('paySuccess').style.display = 'block';
}

function finishPayment() {
  cart = {};
  updateCartCount();
  saveCart();
  closeModal('payModal');
  showToast('☕ Pesanan diproses, mohon tunggu sebentar!');
}

/* ==================== COMMENTS / REVIEWS SYSTEM ==================== */
function renderComments() {
  const container = document.getElementById('commentsContainer');
  if (!container) return;

  container.innerHTML = '';
  comments.forEach(c => {
    let starsHtml = '';
    for (let i = 0; i < c.rating; i++) {
      starsHtml += '<i class="fi fi-sr-star"></i>';
    }
    for (let i = c.rating; i < 5; i++) {
      starsHtml += '<i class="fi fi-rr-star"></i>';
    }
    const card = document.createElement('div');
    card.className = 'comment-card';
    card.innerHTML = `
      <div class="stars">${starsHtml}</div>
      <p>"${c.comment}"</p>
      <span class="author">— ${c.name}</span>
    `;
    container.appendChild(card);
  });
}

function submitComment() {
  const nameInput = document.getElementById('inputName');
  const ratingInput = document.getElementById('inputRating');
  const commentInput = document.getElementById('inputComment');

  const name = nameInput.value.trim();
  const rating = parseInt(ratingInput.value);
  const comment = commentInput.value.trim();

  if (!name || !comment) {
    showToast('⚠️ Nama dan komentar wajib diisi!');
    return;
  }

  const newComment = { name, rating, comment };
  comments.unshift(newComment); // Tambahkan di bagian atas ulasan
  localStorage.setItem('tetcaffe_comments', JSON.stringify(comments));

  renderComments();

  // Reset input form
  nameInput.value = '';
  commentInput.value = '';
  ratingInput.value = '5';

  showToast(`🎉 Terima kasih atas ulasan Anda, ${name}!`);
}
