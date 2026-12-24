
/* =====================================================
   CANGKIR HAYFA - SCRIPT.JS
===================================================== */

const STORE_WHATSAPP = "6285895940919";
const CART_STORAGE_KEY = "cangkirHayfaCart_v1";

const products = {
  espresso: {
    name: "Espresso",
    price: 15000,
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    description: "Karakter kopi pekat dengan rasa intens.",
    flavors: ["Original", "Vanilla", "Hazelnut"]
  },

  cappuccino: {
    name: "Cappuccino",
    price: 20000,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85",
    description: "Espresso berpadu susu dan foam lembut.",
    flavors: ["Original", "Vanilla", "Caramel"]
  },

  latte: {
    name: "Caffe Latte",
    price: 22000,
    image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=700&q=85",
    description: "Espresso dengan susu creamy.",
    flavors: ["Original", "Vanilla", "Hazelnut", "Caramel"]
  },

  americano: {
    name: "Americano",
    price: 18000,
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=700&q=85",
    description: "Espresso dengan air, ringan dan menyegarkan.",
    flavors: ["Original", "Citrus"]
  },

  "gula-aren": {
    name: "Kopi Gula Aren",
    price: 19000,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
    description: "Kopi susu dengan manis gula aren.",
    flavors: ["Gula Aren Original", "Extra Aren"]
  },

  macchiato: {
    name: "Caramel Macchiato",
    price: 24000,
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=700&q=85",
    description: "Espresso dan susu dengan karamel.",
    flavors: ["Caramel", "Vanilla", "Extra Caramel"]
  },

  "nasi-goreng-hayfa": {
    name: "Nasi Goreng Hayfa",
    price: 25000,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85",
    description: "Nasi goreng gurih dengan telur.",
    flavors: ["Reguler", "Extra Pedas"],
    type: "food"
  },

  "ayam-geprek": {
    name: "Ayam Geprek",
    price: 23000,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85",
    description: "Ayam renyah dengan sambal pilihan.",
    flavors: ["Sambal Original", "Sambal Extra Pedas"],
    type: "food"
  },

  "mie-goreng": {
    name: "Mie Goreng Spesial",
    price: 20000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85",
    description: "Mie goreng dengan sayuran dan telur.",
    flavors: ["Reguler", "Extra Pedas"],
    type: "food"
  },

  "kentang-goreng": {
    name: "Kentang Goreng",
    price: 15000,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85",
    description: "Kentang goreng renyah dengan saus.",
    flavors: ["Original", "Keju", "Barbeque"],
    type: "food"
  },

  samosa: {
    name: "Samosa",
    price: 14000,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    description: "Pastry renyah dengan isian gurih.",
    flavors: ["Original", "Pedas"],
    type: "food"
  },

  "avocado-egg-toast": {
    name: "Avocado Egg Toast",
    price: 16000,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=85",
    description: "Roti panggang dengan alpukat dan telur.",
    flavors: ["Telur Mata Sapi", "Telur Orak-arik"],
    type: "food"
  }
};

/* ==============================
   PENGATURAN DASAR
============================== */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const rupiah = value =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

let cart = loadCart();
let selectedProductId = null;
let selectedFlavor = "";
let toastTimer;

/* ==============================
   KERANJANG
============================== */

function loadCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return saved.filter(item =>
      item &&
      products[item.productId] &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );

  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(cart)
  );
}

function showToast(message) {
  const toast = $("#toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function cartTotal() {
  return cart.reduce((total, item) => {
    return total +
      products[item.productId].price * item.quantity;
  }, 0);
}

function cartCount() {
  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

/* ==============================
   MODAL PILIH MENU
============================== */

function openVariant(productId) {
  const product = products[productId];

  if (!product) {
    showToast("Menu tidak ditemukan.");
    return;
  }

  selectedProductId = productId;
  selectedFlavor = product.flavors[0];

  $("#modal-img").src = product.image;
  $("#modal-img").alt = product.name;

  $("#modal-title").textContent = product.name;
  $("#modal-desc").textContent = product.description;
  $("#modal-price").textContent = rupiah(product.price);

  const flavorContainer = $("#flavor-options");

  flavorContainer.innerHTML = "";

  product.flavors.forEach((flavor, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className =
      index === 0 ? "chip active" : "chip";

    button.textContent = flavor;
    button.dataset.val = flavor;

    button.addEventListener("click", () => {
      selectedFlavor = flavor;

      $$("#flavor-options .chip").forEach(chip => {
        chip.classList.toggle(
          "active",
          chip === button
        );
      });
    });

    flavorContainer.append(button);
  });

  const isFood = product.type === "food";

  $("#flavor-heading").textContent =
    isFood ? "Pilihan menu" : "Varian rasa";

  $("#temperature-group").hidden = isFood;
  $("#sugar-group").hidden = isFood;

  resetChips("#temp-options", "Ice (Dingin)");
  resetChips("#sugar-options", "Normal");

  $("#varian-modal").classList.add("open");

  $("#varian-modal").setAttribute(
    "aria-hidden",
    "false"
  );

  setBodyLock();
}

function resetChips(selector, value) {
  $$(".chip", $(selector)).forEach(chip => {
    chip.classList.toggle(
      "active",
      chip.dataset.val === value
    );
  });
}

function closeVariant() {
  $("#varian-modal").classList.remove("open");

  $("#varian-modal").setAttribute(
    "aria-hidden",
    "true"
  );

  setBodyLock();
}

function setBodyLock() {
  const modalOpen =
    $("#varian-modal").classList.contains("open");

  const cartOpen =
    $("#cart-overlay").classList.contains("open");

  document.body.classList.toggle(
    "no-scroll",
    modalOpen || cartOpen
  );
}

/* ==============================
   TAMBAH KE KERANJANG
============================== */

function addToCart() {
  if (!selectedProductId || !selectedFlavor) return;

  const product = products[selectedProductId];

  const isFood = product.type === "food";

  const temperature = isFood
    ? "-"
    : (
        $("#temp-options .chip.active")?.dataset.val ||
        "Ice (Dingin)"
      );

  const sugar = isFood
    ? "-"
    : (
        $("#sugar-options .chip.active")?.dataset.val ||
        "Normal"
      );

  const key = [
    selectedProductId,
    selectedFlavor,
    temperature,
    sugar
  ].join("|");

  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      key,
      productId: selectedProductId,
      flavor: selectedFlavor,
      temperature,
      sugar,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  closeVariant();

  showToast(
    `${product.name} berhasil ditambahkan ke keranjang.`
  );
}

/* ==============================
   TAMPILKAN KERANJANG
============================== */

function renderCart() {
  const list = $("#cart-items");

  list.innerHTML = "";

  $("#cart-count").textContent = cartCount();
  $("#cart-total").textContent = rupiah(cartTotal());

  $("#cart-empty").hidden = cart.length > 0;
  list.hidden = cart.length === 0;

  $("#checkout-button").disabled =
    cart.length === 0;

  cart.forEach(item => {
    const product = products[item.productId];

    const article = document.createElement("article");
    article.className = "cart-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const info = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = product.name;

    const detail = document.createElement("p");

    detail.textContent = product.type === "food"
      ? `Pilihan: ${item.flavor}`
      : `${item.flavor} · ${item.temperature} · ${item.sugar}`;

    const price = document.createElement("strong");

    price.textContent = rupiah(
      product.price * item.quantity
    );

    const controls = document.createElement("div");
    controls.className = "quantity-control";

    const minus = document.createElement("button");

    minus.type = "button";
    minus.textContent = "−";

    minus.addEventListener("click", () => {
      changeQuantity(item.key, -1);
    });

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");

    plus.type = "button";
    plus.textContent = "+";

    plus.addEventListener("click", () => {
      changeQuantity(item.key, 1);
    });

    controls.append(minus, quantity, plus);

    info.append(title, detail, price, controls);

    const remove = document.createElement("button");

    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Hapus";

    remove.addEventListener("click", () => {
      removeItem(item.key);
    });

    article.append(img, info, remove);

    list.append(article);
  });

  if (window.feather) {
    window.feather.replace();
  }
}

function changeQuantity(key, amount) {
  const item = cart.find(item => item.key === key);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.key !== key);
  }

  saveCart();
  renderCart();
}

function removeItem(key) {
  cart = cart.filter(item => item.key !== key);

  saveCart();
  renderCart();

  showToast("Produk berhasil dihapus.");
}

/* ==============================
   BUKA DAN TUTUP KERANJANG
============================== */

function openCart() {
  renderCart();

  $("#cart-overlay").classList.add("open");

  $("#cart-overlay").setAttribute(
    "aria-hidden",
    "false"
  );

  setBodyLock();
}

function closeCart() {
  $("#cart-overlay").classList.remove("open");

  $("#cart-overlay").setAttribute(
    "aria-hidden",
    "true"
  );

  setBodyLock();
}

/* ==============================
   WHATSAPP CHECKOUT
============================== */

function sendWhatsApp(message) {
  if (!/^\d{10,15}$/.test(STORE_WHATSAPP)) {
    showToast("Nomor WhatsApp admin belum benar.");
    return;
  }

  const url =
    `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

function checkout() {
  if (cart.length === 0) return;

  const lines = cart.map((item, index) => {
    const product = products[item.productId];

    const options = product.type === "food"
      ? `Pilihan: ${item.flavor}`
      : `Varian: ${item.flavor}
Penyajian: ${item.temperature}
Gula: ${item.sugar}`;

    return `${index + 1}. ${product.name}
${options}
Jumlah: ${item.quantity}
Subtotal: ${rupiah(product.price * item.quantity)}`;
  });

  const message = `
Halo Admin Cangkir Hayfa,
Saya ingin memesan:

${lines.join("\n\n")}

TOTAL: ${rupiah(cartTotal())}

Mohon konfirmasi pesanan saya.
Terima kasih.
`;

  sendWhatsApp(message);
}

/* ==============================
   PENCARIAN DAN FILTER MENU
============================== */

function filterMenu() {
  const query =
    $("#menu-search").value.trim().toLowerCase();

  const category =
    $("#category-filters .active")?.dataset.category ||
    "all";

  let visible = 0;

  $$(".menu-card").forEach(card => {
    const matchesText =
      card.textContent.toLowerCase().includes(query);

    const matchesCategory =
      category === "all" ||
      card.dataset.category === category;

    card.hidden = !(matchesText && matchesCategory);

    if (!card.hidden) visible++;
  });

  $("#no-menu-result").hidden = visible !== 0;
}

/* ==============================
   EVENT LISTENER
============================== */

function setupEvents() {

  // Tombol pilih produk
  $("#menu-grid").addEventListener("click", event => {
    const button = event.target.closest(".btn-varian");

    if (!button) return;

    event.preventDefault();

    const productId =
      button.dataset.product ||
      button.closest(".menu-card")?.dataset.menu;

    openVariant(productId);
  });

  // Pilihan suhu dan gula
  document.addEventListener("click", event => {

    const chip = event.target.closest(
      "#temp-options .chip, #sugar-options .chip"
    );

    if (chip) {
      $$(".chip", chip.parentElement).forEach(item => {
        item.classList.toggle("active", item === chip);
      });
    }

    if (event.target.closest("[data-close-modal]")) {
      closeVariant();
    }

    if (event.target.closest("[data-close-cart]")) {
      closeCart();
    }
  });

  // Tombol keranjang dan checkout
  $("#add-to-cart-btn").addEventListener(
    "click",
    addToCart
  );

  $("#close-modal").addEventListener(
    "click",
    closeVariant
  );

  $("#shopping-cart-button").addEventListener(
    "click",
    openCart
  );

  $("#close-cart").addEventListener(
    "click",
    closeCart
  );

  $("#checkout-button").addEventListener(
    "click",
    checkout
  );

  $("#continue-shopping").addEventListener(
    "click",
    closeCart
  );

  // Pencarian
  $("#menu-search").addEventListener(
    "input",
    filterMenu
  );

  // Filter kategori
  $$("#category-filters .filter-chip").forEach(button => {
    button.addEventListener("click", () => {

      $$("#category-filters .filter-chip").forEach(item => {
        item.classList.toggle(
          "active",
          item === button
        );
      });

      filterMenu();
    });
  });

  // Tombol pencarian
  $("#search-button").addEventListener("click", () => {
    $("#menu-search").focus();

    $("#menu").scrollIntoView({
      behavior: "smooth"
    });
  });

  // Navigasi mobile
  $("#hamburger-menu").addEventListener("click", () => {

    const nav = $("#navbar-nav");

    const isOpen = nav.classList.toggle("open");

    $("#hamburger-menu").setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  $$("#navbar-nav a").forEach(link => {
    link.addEventListener("click", () => {

      $("#navbar-nav").classList.remove("open");

      $("#hamburger-menu").setAttribute(
        "aria-expanded",
        "false"
      );
    });
  });

  // Form kontak
  $("#contact-form").addEventListener("submit", event => {

    event.preventDefault();

    const name = $("#contact-name").value.trim();
    const email = $("#contact-email").value.trim();
    const message = $("#contact-message").value.trim();

    if (!name || !email || !message) {
      showToast("Lengkapi formulir terlebih dahulu.");
      return;
    }

    sendWhatsApp(
      `Halo Cangkir Hayfa, saya ${name} (${email}).\n\n${message}`
    );
  });

  // Tombol Escape
  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeVariant();
      closeCart();
    }
  });
}

/* ==============================
   INISIALISASI WEBSITE
============================== */

function initCangkirHayfa() {

  $("#year").textContent = new Date().getFullYear();

  renderCart();

  setupEvents();

  if (window.feather) {
    window.feather.replace();
  }
}

document.addEventListener(
  "DOMContentLoaded",
  initCangkirHayfa
);
