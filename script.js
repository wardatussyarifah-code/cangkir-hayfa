/* ===================== PENGATURAN TOKO =====================
   Ganti nomor di bawah dengan nomor WhatsApp admin.
   Format: kode negara + nomor, tanpa +, spasi, atau tanda hubung.
   Contoh Indonesia: 6281234567890
*/
const STORE_WHATSAPP = "6285895940919"; // Nomor WhatsApp admin Cangkir Hayfa.
const CART_STORAGE_KEY = "cangkirHayfaCart_v1";
// ============ KONEKSI SUPABASE ============
const SUPABASE_URL = "https://sbmlaketuoskdnvacvox.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_U_6dtRFk2ZNSPx7Kwa3iBw_faF5rKma ";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

console.log("Koneksi Supabase berhasil disiapkan!");
// ==========================================
const products = {
  espresso: { name: "Espresso", price: 15000, image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85", description: "Karakter kopi pekat dengan rasa yang intens.", flavors: ["Original", "Vanilla", "Hazelnut"] },
  cappuccino: { name: "Cappuccino", price: 20000, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85", description: "Espresso berpadu susu dan foam lembut.", flavors: ["Original", "Vanilla", "Caramel"] },
  latte: { name: "Caffe Latte", price: 22000, image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=700&q=85", description: "Rasa espresso seimbang dengan susu creamy.", flavors: ["Original", "Vanilla", "Hazelnut", "Caramel"] },
  americano: { name: "Americano", price: 18000, image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=700&q=85", description: "Espresso dengan air, ringan dan menyegarkan.", flavors: ["Original", "柑橘 (Citrus)"] },
  "gula-aren": { name: "Kopi Gula Aren", price: 19000, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85", description: "Perpaduan kopi, susu, dan manis gula aren.", flavors: ["Gula Aren Original", "Extra Aren"] },
  macchiato: { name: "Caramel Macchiato", price: 24000, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=700&q=85", description: "Espresso dan susu dengan sentuhan karamel.", flavors: ["Caramel", "Vanilla", "Extra Caramel"] }
  ,"nasi-goreng-hayfa": { name: "Nasi Goreng Hayfa", price: 25000, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85", description: "Nasi goreng gurih dengan telur dan pelengkap.", flavors: ["Reguler", "Extra Pedas"], type: "food" }
  ,"ayam-geprek": { name: "Ayam Geprek", price: 23000, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85", description: "Ayam renyah dengan sambal pilihan dan nasi hangat.", flavors: ["Sambal Original", "Sambal Extra Pedas"], type: "food" }
  ,"mie-goreng": { name: "Mie Goreng Spesial", price: 20000, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85", description: "Mie goreng berbumbu dengan sayuran dan telur.", flavors: ["Reguler", "Extra Pedas"], type: "food" }
  ,"kentang-goreng": { name: "Kentang Goreng", price: 15000, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85", description: "Kentang goreng renyah dengan saus cocol.", flavors: ["Original", "Keju", "Barbeque"], type: "food" }
  ,"samosa": { name: "Samosa", price: 14000, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85", description: "Pastry renyah berisi isian gurih, cocok untuk teman minum kopi.", flavors: ["Original", "Pedas"], type: "food" }
  ,"avocado-egg-toast": { name: "Avocado Egg Toast", price: 16000, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=85", description: "Roti panggang dengan alpukat lembut dan telur.", flavors: ["Telur Mata Sapi", "Telur Orak-arik"], type: "food" }
};

let cart = loadCart();
let selectedProductId = null;
let selectedFlavor = "";
let toastTimer;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const rupiah = value => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => item && products[item.productId] && Number.isInteger(item.quantity) && item.quantity > 0 && typeof item.flavor === "string");
  } catch { return []; }
}
function saveCart() {
  try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); }
  catch { showToast("Keranjang tidak dapat disimpan di browser ini."); }
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}
function setBodyLock() {
  document.body.classList.toggle("no-scroll", $("#varian-modal").classList.contains("open") || $("#cart-overlay").classList.contains("open") || $("#checkout-modal").classList.contains("open"));
}
function openVariant(productId) {
  const product = products[productId];
  if (!product) return;
  selectedProductId = productId;
  selectedFlavor = product.flavors[0];
  $("#modal-img").src = product.image;
  $("#modal-img").alt = product.name;
  $("#modal-title").textContent = product.name;
  $("#modal-desc").textContent = product.description;
  $("#modal-price").textContent = rupiah(product.price);
  $("#flavor-options").innerHTML = "";
  product.flavors.forEach((flavor, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chip${index === 0 ? " active" : ""}`;
    button.textContent = flavor;
    button.dataset.val = flavor;
    button.addEventListener("click", () => {
      selectedFlavor = flavor;
      $$("#flavor-options .chip").forEach(chip => chip.classList.toggle("active", chip === button));
    });
    $("#flavor-options").append(button);
  });
  const isFood = product.type === "food";
  $("#flavor-heading").textContent = isFood ? "Pilihan menu" : "Varian rasa";
  $("#temperature-group").hidden = isFood;
  $("#sugar-group").hidden = isFood;
  resetChips("#temp-options", "Ice (Dingin)");
  resetChips("#sugar-options", "Normal");
  $("#varian-modal").classList.add("open");
  $("#varian-modal").setAttribute("aria-hidden", "false");
  setBodyLock();
  $("#close-modal").focus();
}
function resetChips(selector, value) {
  $$(".chip", $(selector)).forEach(chip => chip.classList.toggle("active", chip.dataset.val === value));
}
function closeVariant() {
  $("#varian-modal").classList.remove("open");
  $("#varian-modal").setAttribute("aria-hidden", "true");
  setBodyLock();
}
function addToCart() {
  if (!selectedProductId || !selectedFlavor) return;
  const product = products[selectedProductId];
  const isFood = product.type === "food";
  const temperature = isFood ? "-" : ($("#temp-options .chip.active")?.dataset.val || "Ice (Dingin)");
  const sugar = isFood ? "-" : ($("#sugar-options .chip.active")?.dataset.val || "Normal");
  const key = [selectedProductId, selectedFlavor, temperature, sugar].join("|");
  const existing = cart.find(item => item.key === key);
  if (existing) existing.quantity += 1;
  else cart.push({ key, productId: selectedProductId, flavor: selectedFlavor, temperature, sugar, quantity: 1 });
  saveCart(); renderCart(); closeVariant(); showToast(`${product.name} ditambahkan ke keranjang.`);
}
function cartTotal() { return cart.reduce((sum, item) => sum + products[item.productId].price * item.quantity, 0); }
function cartCount() { return cart.reduce((sum, item) => sum + item.quantity, 0); }
function renderCart() {
  const list = $("#cart-items");
  list.innerHTML = "";
  $("#cart-count").textContent = cartCount();
  $("#cart-total").textContent = rupiah(cartTotal());
  $("#cart-empty").hidden = cart.length > 0;
  list.hidden = cart.length === 0;
  $("#checkout-button").disabled = cart.length === 0;
  cart.forEach(item => {
    const product = products[item.productId];
    const article = document.createElement("article");
    article.className = "cart-item";
    const img = document.createElement("img"); img.src = product.image; img.alt = product.name;
    const info = document.createElement("div");
    const title = document.createElement("h3"); title.textContent = product.name;
    const detail = document.createElement("p"); detail.textContent = product.type === "food" ? `Pilihan: ${item.flavor}` : `${item.flavor} · ${item.temperature} · ${item.sugar}`;
    const price = document.createElement("strong"); price.textContent = rupiah(product.price * item.quantity);
    const controls = document.createElement("div"); controls.className = "quantity-control";
    const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−"; minus.setAttribute("aria-label", `Kurangi ${product.name}`); minus.addEventListener("click", () => changeQuantity(item.key, -1));
    const qty = document.createElement("span"); qty.textContent = item.quantity;
    const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+"; plus.setAttribute("aria-label", `Tambah ${product.name}`); plus.addEventListener("click", () => changeQuantity(item.key, 1));
    controls.append(minus, qty, plus);
    info.append(title, detail, price, controls);
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove-item"; remove.textContent = "Hapus"; remove.addEventListener("click", () => removeItem(item.key));
    article.append(img, info, remove); list.append(article);
  });
  if (window.feather) feather.replace();
}
function changeQuantity(key, delta) {
  const item = cart.find(entry => entry.key === key);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.key !== key);
  saveCart(); renderCart();
}
function removeItem(key) { cart = cart.filter(item => item.key !== key); saveCart(); renderCart(); showToast("Produk dihapus dari keranjang."); }
function openCart() {
  renderCart(); $("#cart-overlay").classList.add("open"); $("#cart-overlay").setAttribute("aria-hidden", "false"); setBodyLock(); $("#close-cart").focus();
}
function closeCart() { $("#cart-overlay").classList.remove("open"); $("#cart-overlay").setAttribute("aria-hidden", "true"); setBodyLock(); }
function validWhatsAppNumber() {
  if (!/^\d{10,15}$/.test(STORE_WHATSAPP)) {
    showToast("Nomor WhatsApp admin belum diatur. Periksa STORE_WHATSAPP di script.js.");
    return false;
  }
  return true;
}
function sendWhatsApp(message) {
  if (!validWhatsAppNumber()) return;
  const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
  // Navigasi pada tab yang sama agar tidak diblokir oleh pemblokir pop-up browser.
  window.location.href = url;
}
function checkout() {
  if (!cart.length) return;
  $("#checkout-total").textContent = rupiah(cartTotal());
  $("#checkout-modal").classList.add("open");
  $("#checkout-modal").setAttribute("aria-hidden", "false");
  syncCheckoutOptions();
  setBodyLock();
  $("#buyer-name").focus();
}
function syncCheckoutOptions() {
  const fulfillment = $("#fulfillment-type").value;
  const payment = $("#payment-method").value;
  const isDelivery = fulfillment === "delivery";
  $("#delivery-address-wrap").hidden = !isDelivery;
  $("#buyer-address").required = isDelivery;
  const paymentSelect = $("#payment-method");
  const codOption = $('#payment-method option[value="cod"]');
  const pickupCashOption = $('#payment-method option[value="cash_pickup"]');
  codOption.disabled = !isDelivery;
  pickupCashOption.disabled = isDelivery;
  if (isDelivery && payment === "cash_pickup") paymentSelect.value = "cod";
  if (!isDelivery && payment === "cod") paymentSelect.value = "cash_pickup";
  $("#qris-instructions")?.setAttribute("hidden", "");
  $("#cod-note").hidden = false;
  $("#cod-note").textContent = isDelivery
    ? "Siapkan uang tunai dan bayar kepada kurir saat pesanan diterima (COD). Pesanan belum lunas sebelum uang diterima."
    : "Bayar dengan uang tunai saat mengambil pesanan di kedai. Pesanan belum lunas sebelum uang diterima admin.";
}
function closeCheckout() {
  $("#checkout-modal").classList.remove("open");
  $("#checkout-modal").setAttribute("aria-hidden", "true");
  setBodyLock();
}
function submitCheckout(event) {
  event.preventDefault();
  if (!cart.length) return;
  if (!validWhatsAppNumber()) return;
  const name = $("#buyer-name").value.trim();
  const phone = $("#buyer-phone").value.trim();
  const fulfillment = $("#fulfillment-type").value;
  const address = $("#buyer-address").value.trim();
  const payment = $("#payment-method").value;
  if (!name || !phone || (fulfillment === "delivery" && !address)) {
    showToast("Lengkapi data pemesan dan alamat pengantaran.");
    return;
  }
  if ((payment === "cod" && fulfillment !== "delivery") ||
      (payment === "cash_pickup" && fulfillment !== "pickup")) {
    showToast("Pilih metode pembayaran yang sesuai dengan cara menerima pesanan.");
    return;
  }
  const orderId = "CH-" + new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  const lines = cart.map((item, index) => {
    const product = products[item.productId];
    return `${index + 1}. ${product.name}\n   Pilihan: ${item.flavor}${product.type === "food" ? "" : `\n   Penyajian: ${item.temperature}\n   Gula: ${item.sugar}`}\n   Jumlah: ${item.quantity}\n   Subtotal: ${rupiah(product.price * item.quantity)}`;
  });
  const fulfillmentText = fulfillment === "delivery" ? `Diantar\nAlamat: ${address}` : "Ambil sendiri di kedai";
  const paymentText = payment === "cod"
    ? "CASH / COD (belum lunas; dibayar kepada kurir saat pesanan diterima)"
    : "CASH saat ambil sendiri di kedai (belum lunas; dibayar kepada admin saat pengambilan)";
  const initialStatus = payment === "cod"
    ? "Menunggu pembayaran COD saat pesanan diterima"
    : "Menunggu pembayaran tunai saat pengambilan di kedai";
  const message = `Halo Cangkir Hayfa, saya ingin memesan.\n\nID PESANAN: ${orderId}\nNama: ${name}\nWhatsApp: ${phone}\nPenerimaan: ${fulfillmentText}\nPembayaran: ${paymentText}\n\n${lines.join("\n\n")}\n\nTOTAL: ${rupiah(cartTotal())}\n\nSTATUS AWAL: ${initialStatus}\nMohon konfirmasi pesanan saya. Terima kasih.`;
  const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
  // Buka WhatsApp pada tab yang sama. window.open dapat diblokir browser.
  window.location.href = url;
}
function filterMenu() {
  const query = $("#menu-search").value.trim().toLowerCase();
  const category = $("#category-filters .active")?.dataset.category || "all";
  let visible = 0;
  $$(".menu-card").forEach(card => {
    const matchesText = card.textContent.toLowerCase().includes(query);
    const matchesCategory = category === "all" || card.dataset.category === category;
    card.hidden = !(matchesText && matchesCategory);
    if (!card.hidden) visible++;
  });
  $("#no-menu-result").hidden = visible !== 0;
}

// Event produk dan pilihan modal
// Pasang aksi tombol Pilih secara langsung agar setiap kartu menu dapat diklik.
$$(".btn-varian").forEach(button => {
  button.type = "button";
  button.addEventListener("click", () => {
    const productId = button.dataset.product || button.closest(".menu-card")?.dataset.menu;
    if (!products[productId]) {
      showToast("Menu belum terdaftar. Muat ulang halaman atau periksa data menu.");
      console.error("Produk tidak ditemukan:", productId);
      return;
    }
    openVariant(productId);
  });
});

document.addEventListener("click", event => {
  const chip = event.target.closest("#temp-options .chip, #sugar-options .chip");
  if (chip) $$(".chip", chip.parentElement).forEach(item => item.classList.toggle("active", item === chip));
  if (event.target.closest("[data-close-modal]")) closeVariant();
  if (event.target.closest("[data-close-cart]")) closeCart();
});
$("#add-to-cart-btn").addEventListener("click", addToCart);
$("#close-modal").addEventListener("click", closeVariant);
$("#shopping-cart-button").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#checkout-button").addEventListener("click", checkout);
$("#close-checkout").addEventListener("click", closeCheckout);
$("#checkout-modal").addEventListener("click", event => { if (event.target.closest("[data-close-checkout]")) closeCheckout(); });
$("#fulfillment-type").addEventListener("change", syncCheckoutOptions);
$("#payment-method").addEventListener("change", syncCheckoutOptions);
$("#checkout-form").addEventListener("submit", submitCheckout);
$("#continue-shopping").addEventListener("click", closeCart);

// Pencarian dan filter
$("#menu-search").addEventListener("input", filterMenu);
$$("#category-filters .filter-chip").forEach(button => button.addEventListener("click", () => {
  $$("#category-filters .filter-chip").forEach(item => item.classList.toggle("active", item === button)); filterMenu();
}));
$("#search-button").addEventListener("click", () => { $("#menu-search").focus(); document.querySelector("#menu").scrollIntoView({ behavior: "smooth" }); });

// Navigasi mobile
$("#hamburger-menu").addEventListener("click", () => {
  const nav = $("#navbar-nav"); const isOpen = nav.classList.toggle("open");
  $("#hamburger-menu").setAttribute("aria-expanded", String(isOpen));
});
$$("#navbar-nav a").forEach(link => link.addEventListener("click", () => {
  $("#navbar-nav").classList.remove("open"); $("#hamburger-menu").setAttribute("aria-expanded", "false");
}));

// Form kontak diarahkan ke WhatsApp
$("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("#contact-name").value.trim();
  const email = $("#contact-email").value.trim();
  const message = $("#contact-message").value.trim();
  if (!name || !email || !message) return;
  sendWhatsApp(`Halo Cangkir Hayfa, saya ${name} (${email}).\n\n${message}`);
});

// Keyboard: Escape menutup dialog yang sedang terbuka
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { closeVariant(); closeCart(); closeCheckout(); }
});
$("#year").textContent = new Date().getFullYear();
renderCart();
if (window.feather) feather.replace();
