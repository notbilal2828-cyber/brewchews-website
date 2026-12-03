const WHATSAPP_NUMBER = '918788587979';
const items = [{"id": 0, "name": "Thick Cold Coffee", "price": 70, "category": "beverages"}, {"id": 1, "name": "Virgin Mojito", "price": 70, "category": "beverages"}, {"id": 2, "name": "Blue Lagoon", "price": 70, "category": "beverages"}, {"id": 3, "name": "Cranberry", "price": 70, "category": "beverages"}, {"id": 4, "name": "Green Apple", "price": 70, "category": "beverages"}, {"id": 5, "name": "Lime & Mint", "price": 70, "category": "beverages"}, {"id": 6, "name": "Pink Guava", "price": 70, "category": "beverages"}, {"id": 7, "name": "Watermelon", "price": 70, "category": "beverages"}, {"id": 8, "name": "Purple Exotic", "price": 80, "category": "beverages"}, {"id": 9, "name": "Green Bliss", "price": 80, "category": "beverages"}, {"id": 10, "name": "Belgian Waffle — Waffle Slice", "price": 70, "category": "waffles"}, {"id": 11, "name": "Double Chocolate — Waffle Slice", "price": 80, "category": "waffles"}, {"id": 12, "name": "Triple Chocolate — Waffle Slice", "price": 90, "category": "waffles"}, {"id": 13, "name": "KitKat Waffle — Waffle Slice", "price": 90, "category": "waffles"}, {"id": 14, "name": "Oreo Waffle — Waffle Slice", "price": 90, "category": "waffles"}, {"id": 15, "name": "Nutty Waffle — Waffle Slice", "price": 90, "category": "waffles"}, {"id": 16, "name": "Belgian Waffle — Signature Waffle & Dessert Bowl", "price": 140, "category": "waffles"}, {"id": 17, "name": "Double Chocolate — Signature Waffle & Dessert Bowl", "price": 150, "category": "waffles"}, {"id": 18, "name": "Triple Chocolate — Signature Waffle & Dessert Bowl", "price": 160, "category": "waffles"}, {"id": 19, "name": "KitKat Waffle — Signature Waffle & Dessert Bowl", "price": 160, "category": "waffles"}, {"id": 20, "name": "Oreo Waffle — Signature Waffle & Dessert Bowl", "price": 160, "category": "waffles"}, {"id": 21, "name": "Veg Momos", "price": 70, "category": "momos"}, {"id": 22, "name": "Veg Steamed Momos", "price": 80, "category": "momos"}, {"id": 23, "name": "Veg Fried Momos", "price": 90, "category": "momos"}, {"id": 24, "name": "Veg Tandoori Momos", "price": 100, "category": "momos"}, {"id": 25, "name": "Veg Tandoori Peri Peri", "price": 110, "category": "momos"}, {"id": 26, "name": "Chicken Momos", "price": 80, "category": "momos"}, {"id": 27, "name": "Chicken Fried Momos", "price": 90, "category": "momos"}, {"id": 28, "name": "Chicken Tandoori Momos", "price": 110, "category": "momos"}, {"id": 29, "name": "Chicken Tandoori Peri Peri", "price": 120, "category": "momos"}, {"id": 30, "name": "Salted Fries", "price": 70, "category": "fries"}, {"id": 31, "name": "Peri Peri Fries", "price": 80, "category": "fries"}, {"id": 32, "name": "Chicken Loaded Fries", "price": 140, "category": "fries"}];
const cart = new Map();
let activeFilter = 'all';
const itemRoot = document.getElementById('order-items');
const cartLines = document.getElementById('cart-lines');
const money = n => '₹' + n;
function renderItems() {
  const term = document.getElementById('item-search').value.trim().toLowerCase();
  const filtered = items.filter(item => (activeFilter === 'all' || item.category === activeFilter) && item.name.toLowerCase().includes(term));
  itemRoot.innerHTML = filtered.length ? filtered.map(item => `
    <article class="order-item">
      <div><span class="item-category">${item.category}</span><h3>${item.name}</h3><strong>${money(item.price)}</strong></div>
      <button class="add-button" type="button" data-add="${item.id}">＋ Add</button>
    </article>`).join('') : '<p class="empty-cart">No menu items match that search.</p>';
}
function renderCart() {
  const entries = [...cart.entries()];
  const count = entries.reduce((sum,[,qty]) => sum + qty,0);
  const total = entries.reduce((sum,[id,qty]) => sum + items[id].price * qty,0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total').textContent = money(total);
  cartLines.innerHTML = entries.length ? entries.map(([id,qty]) => `
    <div class="cart-line"><div><b>${items[id].name}</b><small>${money(items[id].price)} each</small></div>
      <div class="quantity-control"><button type="button" data-change="${id}" data-delta="-1" aria-label="Remove one">−</button><span>${qty}</span><button type="button" data-change="${id}" data-delta="1" aria-label="Add one">＋</button></div>
    </div>`).join('') : '<p class="empty-cart">Your cart is empty. Add something delicious.</p>';
  document.getElementById('place-order').disabled = !entries.length;
}
itemRoot.addEventListener('click', e => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const id = Number(btn.dataset.add);
  cart.set(id,(cart.get(id)||0)+1);
  renderCart();
});
cartLines.addEventListener('click', e => {
  const btn = e.target.closest('[data-change]');
  if (!btn) return;
  const id = Number(btn.dataset.change), next = (cart.get(id)||0) + Number(btn.dataset.delta);
  if (next <= 0) cart.delete(id); else cart.set(id,next);
  renderCart();
});
document.querySelectorAll('.order-filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.order-filter').forEach(b => b.classList.toggle('active',b===btn));
  activeFilter = btn.dataset.filter; renderItems();
}));
document.getElementById('item-search').addEventListener('input',renderItems);
document.getElementById('checkout-form').addEventListener('submit', e => {
  e.preventDefault();
  const error = document.getElementById('form-error');
  const entries = [...cart.entries()];
  if (!entries.length) { error.textContent = 'Please add at least one item to your cart.'; return; }
  const data = new FormData(e.currentTarget);
  const name = String(data.get('customerName')||'').trim();
  const phone = String(data.get('phone')||'').trim();
  const notes = String(data.get('notes')||'').trim();
  if (!name || !phone) { error.textContent = 'Please enter your name and phone number.'; return; }
  const total = entries.reduce((sum,[id,qty]) => sum + items[id].price*qty,0);
  const lines = entries.map(([id,qty]) => `• ${items[id].name} × ${qty} = ${money(items[id].price*qty)}`);
  const message = [
    'Hi Brewchews! I would like to place an order.',
    '',
    ...lines,
    '',
    `Total: ${money(total)}`,
    '',
    `Name: ${name}`,
    `Customer phone: ${phone}`,
    notes ? `Special instructions: ${notes}` : ''
  ].filter(Boolean).join('\n');
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url,'_blank','noopener,noreferrer');
  error.textContent = 'WhatsApp opened with your order. Press Send there to place it.';
});
document.getElementById('year').textContent = new Date().getFullYear();

// Header navigation and mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click',()=>nav.classList.remove('open')));

// Keep theme and language controls consistent with the home page.
const themeToggle = document.getElementById('theme-toggle');
function updateTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeToggle.innerHTML = (dark ? '☀' : '◐') + ' <span>' + (dark ? 'Light' : 'Dark') + '</span>';
}
if (localStorage.getItem('brewchews-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
updateTheme();
themeToggle.addEventListener('click',()=>{
  const dark = document.documentElement.dataset.theme !== 'dark';
  if (dark) document.documentElement.dataset.theme='dark'; else delete document.documentElement.dataset.theme;
  localStorage.setItem('brewchews-theme',dark?'dark':'light'); updateTheme();
});
const languageToggle = document.getElementById('language-toggle');
let lang = localStorage.getItem('brewchews-language') || 'en';
function updateLang() {
  const hi = lang === 'hi';
  languageToggle.innerHTML = hi ? 'EN <span>English</span>' : 'हि <span>हिन्दी</span>';
  document.documentElement.lang = hi ? 'hi' : 'en';
  document.querySelector('.orders-intro h1').innerHTML = hi ? 'अपना <em>ऑर्डर बनाएँ।</em>' : 'Build your <em>order.</em>';
  document.querySelector('.orders-intro p').textContent = hi ? 'अपनी पसंद चुनें, मात्रा तय करें और WhatsApp पर Brewchews को ऑर्डर भेजें।' : 'Choose your favourites, set the quantities and send your order straight to Brewchews on WhatsApp.';
}
updateLang();
languageToggle.addEventListener('click',()=>{lang=lang==='en'?'hi':'en';localStorage.setItem('brewchews-language',lang);updateLang();});
renderItems(); renderCart();
