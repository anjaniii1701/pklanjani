const menuItems = [
  { id: "richcheese-original", name: "Paket RichCheese Original", category: "paket", description: "Ayam crispy, nasi hangat, dan saus keju signature.", detail: "Isi paket: 1 ayam crispy ukuran besar, nasi putih, saus keju signature, dan saus sambal. Cocok untuk menu pertama kalau mau rasa creamy gurih yang aman untuk semua.", price: 25000, label: "Best Seller", image: "imges/paket-richcheese-original.webp", available: true, spicy: ["Original", "Mild", "Spicy"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Nasi", price: 6000 }, { name: "Es Teh", price: 8000 }] },
  { id: "crispy-original", name: "Ayam Crispy Original", category: "original", description: "Potongan ayam crispy gurih tanpa nasi, cocok buat lauk atau snack berat.", detail: "Ayam crispy original dengan kulit renyah dan bumbu gurih. Bisa ditambah saus keju, sambal, atau nasi kalau mau jadi paket lengkap.", price: 18000, label: "Original", image: "imges/ayam-crispy-original.webp", available: true, spicy: ["Original", "Mild"], addons: [{ name: "Saus Keju", price: 5000 }, { name: "Nasi", price: 6000 }] },
  { id: "spicy-cheese", name: "Spicy Cheese Chicken", category: "spicy", description: "Ayam crispy dengan saus pedas dan lelehan keju creamy.", detail: "Perpaduan saus pedas, keju creamy, dan ayam crispy panas. Pilih level pedas sesuai mood, dari mild sampai fire.", price: 28000, label: "Spicy", image: "imges/spicy-cheese-chicken.webp", available: true, spicy: ["Mild", "Spicy", "Fire"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Extra Sambal", price: 3000 }, { name: "Es Teh", price: 8000 }] },
  { id: "fire-cheese", name: "Fire RichCheese", category: "spicy", description: "Level pedas paling berani dengan topping cheese ekstra.", detail: "Menu untuk pemburu pedas: ayam crispy, saus fire, taburan bubuk cabai, dan keju yang tetap creamy. Disarankan tambah minuman.", price: 32000, label: "Hot", image: "imges/fire-richcheese.webp", available: true, spicy: ["Spicy", "Fire"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Lemon Tea", price: 10000 }] },
  { id: "paket-berdua", name: "Paket Hemat Berdua", category: "hemat", description: "Dua paket ayam, dua es teh, dan satu snack sharing.", detail: "Paket hemat untuk berdua: 2 ayam crispy, 2 nasi, 2 es teh, dan cheese fries kecil. Praktis untuk makan siang atau nongkrong.", price: 49000, label: "Promo", image: "imges/paket-hemat-berdua.webp", available: true, spicy: ["Original", "Mild", "Spicy"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Upgrade Fries", price: 7000 }] },
  { id: "family-combo", name: "Family RichCheese Box", category: "hemat", description: "Empat ayam crispy, empat nasi, dan snack besar untuk keluarga.", detail: "Box sharing untuk keluarga atau kantor kecil. Isi 4 ayam crispy, 4 nasi, cheese fries besar, saus keju, dan sambal terpisah.", price: 92000, label: "New", image: "imges/family-richcheese-box.webp", available: true, spicy: ["Original", "Mild", "Spicy"], addons: [{ name: "Extra Cheese Cup", price: 9000 }, { name: "4 Es Teh", price: 28000 }] },
  { id: "cheese-fries", name: "Cheese Fries", category: "snack", description: "Kentang goreng renyah dengan saus keju creamy.", detail: "Kentang goreng renyah disiram saus keju hangat. Enak untuk sharing atau tambahan saat checkout.", price: 15000, label: "Snack", image: "imges/cheese-fries.webp", available: true, spicy: ["Original", "Spicy Powder"], addons: [{ name: "Extra Cheese", price: 5000 }] },
  { id: "nugget-cheese", name: "Nugget Cheese Dip", category: "snack", description: "Nugget crispy dengan cocolan saus keju signature.", detail: "Enam potong nugget crispy dengan cheese dip. Ringan, gurih, dan gampang dibagi.", price: 17000, label: "Snack", image: "imges/nugget-cheese-dip.webp", available: true, spicy: ["Original"], addons: [{ name: "Extra Dip", price: 4000 }] },
  { id: "iced-tea", name: "Es Teh Lemon", category: "minuman", description: "Teh dingin segar dengan aroma lemon ringan.", detail: "Minuman dingin yang pas untuk menyeimbangkan rasa creamy dan pedas.", price: 8000, label: "Fresh", image: "imges/es-teh-lemon.webp", available: true, spicy: [], addons: [] },
  { id: "cheese-milk", name: "Cheese Milk Tea", category: "minuman", description: "Milk tea dingin dengan foam cheese tipis.", detail: "Milk tea creamy dengan foam cheese lembut. Cocok untuk menu spicy atau fire cheese.", price: 14000, label: "New", image: "imges/cheese-milk-tea.webp", available: true, spicy: [], addons: [{ name: "Extra Foam", price: 4000 }] },
  { id: "paket-ayam-minum", name: "Paket 1 Ayam 1 Minum", category: "paket", description: "Ayam crispy, nasi hangat, dan minuman segar dalam satu paket.", detail: "Paket praktis berisi 1 ayam crispy, nasi putih, saus sambal, dan 1 minuman. Pas untuk makan siang cepat tanpa ribet.", price: 26000, label: "Paket", image: "imges/paket-1-ayam-1-minum.webp", available: true, spicy: ["Original", "Mild", "Spicy"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Tambah Nasi", price: 6000 }] },
  { id: "paket-isi-2-nasi", name: "Paket Isi 2 Nasi", category: "hemat", description: "Paket ayam crispy dengan dua nasi untuk porsi lebih kenyang.", detail: "Isi 1 ayam crispy besar, 2 nasi putih, saus sambal, dan pilihan saus keju. Cocok untuk yang butuh porsi lebih padat.", price: 30000, label: "Kenyang", image: "imges/paket-isi-2-nasi.webp", available: true, spicy: ["Original", "Mild", "Spicy"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Es Teh", price: 8000 }] },
  { id: "paket-paha-dada", name: "Paket Paha Punggung Dada", category: "paket", description: "Pilihan potongan ayam favorit dengan nasi dan saus signature.", detail: "Paket komplet dengan potongan paha, punggung, atau dada sesuai stok harian, nasi hangat, dan saus pilihan.", price: 27000, label: "Favorit", image: "imges/paket-paha-punggung-dada.webp", available: true, spicy: ["Original", "Mild", "Spicy"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Extra Sambal", price: 3000 }] },
  { id: "ayam-level-2", name: "Ayam Level 2", category: "spicy", description: "Ayam crispy pedas level sedang dengan bumbu meresap.", detail: "Ayam crispy dengan baluran bumbu level 2 yang pedasnya masih nyaman. Bisa ditambah cheese cup supaya lebih creamy.", price: 20000, label: "Level 2", image: "imges/ayam-level-2.webp", available: true, spicy: ["Level 2", "Level 3", "Fire"], addons: [{ name: "Saus Keju", price: 5000 }, { name: "Es Teh", price: 8000 }] },
  { id: "bbq-level-2", name: "BBQ Level 2", category: "spicy", description: "Ayam crispy saus BBQ pedas manis level sedang.", detail: "Rasa BBQ smoky, manis, dan pedas level 2. Cocok untuk yang mau pedas tapi tetap gurih manis.", price: 22000, label: "BBQ", image: "imges/bbq-level-2.webp", available: true, spicy: ["Mild", "Level 2", "Spicy"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Nasi", price: 6000 }] },
  { id: "rich-burger", name: "Rich Burger", category: "snack", description: "Burger ayam crispy dengan saus keju creamy.", detail: "Roti burger lembut, ayam crispy, sayuran segar, dan saus keju signature. Enak untuk camilan berat.", price: 23000, label: "Burger", image: "imges/rich burgerwebp.webp", available: true, spicy: ["Original", "Spicy"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Cheese Fries", price: 15000 }] },
  { id: "fire-burger", name: "Fire Burger", category: "spicy", description: "Burger ayam crispy dengan saus pedas fire cheese.", detail: "Versi pedas dari burger ayam crispy dengan saus fire, keju creamy, dan sayuran segar.", price: 25000, label: "Hot", image: "imges/fire burgerwebp.webp", available: true, spicy: ["Spicy", "Fire"], addons: [{ name: "Extra Cheese", price: 5000 }, { name: "Lemon Tea", price: 10000 }] },
  { id: "orange-drink", name: "Minuman Orange", category: "minuman", description: "Minuman botol rasa jeruk yang segar untuk menu pedas.", detail: "Minuman botol rasa jeruk, dingin dan manis segar. Pas untuk paket spicy atau burger.", price: 9000, label: "Fresh", image: "imges/minuman-orange-botol.webp", available: true, spicy: [], addons: [] },
  { id: "pink-drink", name: "Minuman Pink", category: "minuman", description: "Minuman botol rasa buah dengan warna pink segar.", detail: "Minuman dingin rasa buah yang ringan dan segar untuk teman ayam crispy.", price: 9000, label: "Fresh", image: "imges/minuman-pink-botol.webp", available: true, spicy: [], addons: [] },
  { id: "nugget-spicy", name: "Nugget Spicy 6 Pcs", category: "snack", description: "Enam nugget crispy dengan bumbu spicy gurih.", detail: "Nugget crispy isi 6 pcs dengan bumbu spicy. Cocok untuk tambahan menu sharing atau camilan.", price: 18000, label: "Snack", image: "imges/nuget spicy 6pcs_webp.webp", available: true, spicy: ["Spicy"], addons: [{ name: "Extra Dip", price: 4000 }] },
  { id: "ayam-1-ekor", name: "Ayam 1 Ekor", category: "hemat", description: "Satu ekor ayam crispy untuk makan rame-rame.", detail: "Satu ekor ayam crispy dipotong beberapa bagian, lengkap dengan saus sambal dan opsi saus keju cup.", price: 78000, label: "Sharing", image: "imges/ayam-1-ekor.webp", available: true, spicy: ["Original", "Mild", "Spicy"], addons: [{ name: "Extra Cheese Cup", price: 9000 }, { name: "4 Nasi", price: 24000 }] }
];

const cart = new Map();
const formatter = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const phone = "6288221345896";
let activeProduct = null;
let selectedSpice = "";
let selectedAddons = [];

const menuGrid = document.querySelector("#menuGrid");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const checkoutBtn = document.querySelector("#checkoutBtn");
const clearCart = document.querySelector("#clearCart");
const customerName = document.querySelector("#customerName");
const customerAddress = document.querySelector("#customerAddress");
const customerNote = document.querySelector("#customerNote");
const navToggle = document.querySelector(".nav-toggle");
const modal = document.querySelector("#productModal");
const modalImage = document.querySelector("#modalImage");
const modalLabel = document.querySelector("#modalLabel");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const modalTotal = document.querySelector("#modalTotal");
const modalAddBtn = document.querySelector("#modalAddBtn");
const spiceOptions = document.querySelector("#spiceOptions");
const addonOptions = document.querySelector("#addonOptions");
const contactForm = document.querySelector("#contactForm");

function formatPrice(value) { return formatter.format(value).replace("IDR", "Rp").trim(); }
function escapeHtml(value) { return value.replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char])); }
function getAddonTotal(addons) { return addons.reduce((total, addon) => total + addon.price, 0); }
function getEntryKey(item, spice, addons) { return [item.id, spice, ...addons.map(addon => addon.name).sort()].join("|"); }
function describeOptions(entry) {
  const details = [];
  if (entry.spice) details.push(`Level: ${entry.spice}`);
  if (entry.addons.length) details.push(`Tambahan: ${entry.addons.map(addon => addon.name).join(", ")}`);
  return details.join(" | ");
}

function renderMenu(filter = "all") {
  const items = filter === "all" ? menuItems : menuItems.filter(item => item.category === filter);
  menuGrid.innerHTML = items.map(item => `
    <article class="menu-card${item.available ? "" : " unavailable"}">
      <img src="${item.image}" alt="${escapeHtml(item.name)}">
      <div class="menu-card-body">
        <div class="menu-card-top"><h3>${escapeHtml(item.name)}</h3><span class="tag">${escapeHtml(item.label)}</span></div>
        <p>${escapeHtml(item.description)}</p>
        <div class="price-row">
          <span class="price">${formatPrice(item.price)}</span>
          <div class="card-actions">
            <button class="detail-btn" type="button" data-detail="${item.id}">Detail</button>
            <button class="add-btn" type="button" data-id="${item.id}" ${item.available ? "" : "disabled"}>${item.available ? "Pesan" : "Habis"}</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

function getCartTotal() { return [...cart.values()].reduce((total, entry) => total + entry.unitPrice * entry.qty, 0); }

function buildWhatsAppMessage() {
  const lines = [...cart.values()].map((entry, index) => {
    const optionText = describeOptions(entry);
    return `${index + 1}. ${entry.item.name}${optionText ? ` (${optionText})` : ""} x${entry.qty} - ${formatPrice(entry.unitPrice * entry.qty)}`;
  });
  return [
    "Halo Chicken RichCheese, saya mau pesan:", "", ...lines, "",
    `Total: ${formatPrice(getCartTotal())}`,
    `Nama: ${customerName.value.trim() || ""}`,
    `Alamat: ${customerAddress.value.trim() || ""}`,
    `Catatan: ${customerNote.value.trim() || ""}`
  ].join("\n");
}

function updateCheckout() {
  const hasItems = cart.size > 0;
  checkoutBtn.classList.toggle("disabled", !hasItems);
  checkoutBtn.setAttribute("aria-disabled", String(!hasItems));
  if (!hasItems) { checkoutBtn.setAttribute("href", "#"); return; }
  checkoutBtn.setAttribute("href", `https://wa.me/${phone}?text=${encodeURIComponent(buildWhatsAppMessage())}`);
  checkoutBtn.setAttribute("target", "_blank");
  checkoutBtn.setAttribute("rel", "noreferrer");
}

function renderCart() {
  if (cart.size === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Belum ada pesanan. Pilih menu favoritmu dulu.</p>';
    cartTotal.textContent = formatPrice(0);
    updateCheckout();
    return;
  }
  cartItems.innerHTML = [...cart.values()].map(entry => `
    <article class="cart-item">
      <div><strong>${escapeHtml(entry.item.name)}</strong><small>${escapeHtml(describeOptions(entry) || "Tanpa tambahan")}<br>${formatPrice(entry.unitPrice)} per item</small></div>
      <div class="qty-row">
        <div class="qty-controls" aria-label="Jumlah ${escapeHtml(entry.item.name)}">
          <button type="button" data-decrease="${encodeURIComponent(entry.key)}" aria-label="Kurangi ${escapeHtml(entry.item.name)}">-</button>
          <strong>${entry.qty}</strong>
          <button type="button" data-increase="${encodeURIComponent(entry.key)}" aria-label="Tambah ${escapeHtml(entry.item.name)}">+</button>
        </div>
        <strong>${formatPrice(entry.unitPrice * entry.qty)}</strong>
      </div>
    </article>
  `).join("");
  cartTotal.textContent = formatPrice(getCartTotal());
  updateCheckout();
}

function addConfiguredItem(item, spice = "", addons = []) {
  if (!item || !item.available) return;
  const key = getEntryKey(item, spice, addons);
  const current = cart.get(key);
  const unitPrice = item.price + getAddonTotal(addons);
  cart.set(key, { key, item, spice, addons, unitPrice, qty: current ? current.qty + 1 : 1 });
  renderCart();
}

function changeQty(key, direction) {
  const current = cart.get(key);
  if (!current) return;
  const nextQty = current.qty + direction;
  if (nextQty <= 0) cart.delete(key);
  else cart.set(key, { ...current, qty: nextQty });
  renderCart();
}

function refreshModalTotal() {
  if (!activeProduct) return;
  modalTotal.textContent = formatPrice(activeProduct.price + getAddonTotal(selectedAddons));
}

function renderOptionGroups(product) {
  selectedSpice = product.spicy[0] || "";
  selectedAddons = [];
  spiceOptions.innerHTML = product.spicy.length ? `<strong>Pilihan level</strong><div class="option-list">${product.spicy.map((level, index) => `<label class="option-pill"><input type="radio" name="spice" value="${escapeHtml(level)}" ${index === 0 ? "checked" : ""}>${escapeHtml(level)}</label>`).join("")}</div>` : "";
  addonOptions.innerHTML = product.addons.length ? `<strong>Tambahan</strong><div class="option-list">${product.addons.map(addon => `<label class="option-pill"><input type="checkbox" name="addon" value="${escapeHtml(addon.name)}">${escapeHtml(addon.name)} +${formatPrice(addon.price)}</label>`).join("")}</div>` : "";
  refreshModalTotal();
}

function openProductModal(id) {
  const product = menuItems.find(item => item.id === id);
  if (!product) return;
  activeProduct = product;
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalLabel.textContent = product.label;
  modalTitle.textContent = product.name;
  modalDescription.textContent = product.detail;
  modalAddBtn.disabled = !product.available;
  modalAddBtn.textContent = product.available ? "Tambah ke Keranjang" : "Stok Habis";
  renderOptionGroups(product);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderMenu(button.dataset.filter);
  });
});

menuGrid.addEventListener("click", event => {
  const detail = event.target.closest("[data-detail]");
  const add = event.target.closest("[data-id]");
  if (detail) openProductModal(detail.dataset.detail);
  if (add) {
    const item = menuItems.find(menuItem => menuItem.id === add.dataset.id);
    addConfiguredItem(item, item?.spicy[0] || "", []);
  }
});

cartItems.addEventListener("click", event => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  if (increase) changeQty(decodeURIComponent(increase.dataset.increase), 1);
  if (decrease) changeQty(decodeURIComponent(decrease.dataset.decrease), -1);
});

clearCart.addEventListener("click", () => { cart.clear(); renderCart(); });
[customerName, customerAddress, customerNote].forEach(field => field.addEventListener("input", updateCheckout));

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  document.body.classList.toggle("nav-open", !expanded);
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
}));

document.querySelectorAll("[data-close-modal]").forEach(item => item.addEventListener("click", closeProductModal));
modal.addEventListener("change", event => {
  if (event.target.name === "spice") selectedSpice = event.target.value;
  if (event.target.name === "addon") {
    selectedAddons = activeProduct.addons.filter(addon => [...modal.querySelectorAll('input[name="addon"]:checked')].some(input => input.value === addon.name));
  }
  refreshModalTotal();
});
modalAddBtn.addEventListener("click", () => {
  addConfiguredItem(activeProduct, selectedSpice, selectedAddons);
  closeProductModal();
});
document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) closeProductModal(); });

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const message = [`Halo Chicken RichCheese, saya mau bertanya:`, "", `Nama: ${data.get("name")}`, `Pesan: ${data.get("message")}`].join("\n");
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

renderMenu();
renderCart();
