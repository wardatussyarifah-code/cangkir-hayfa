
/* ================= PENGATURAN TOKO ================= */

// Ganti dengan nomor WhatsApp admin kedai
// Format Indonesia: 628xxxxxxxxxx
const STORE_WHATSAPP = "6285895940919";

const CART_STORAGE_KEY = "cangkirHayfaCart_v1";

const products = {
  espresso: {
    name: "Espresso",
    price: 15000,
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    description: "Karakter kopi pekat dengan rasa yang intens.",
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
    description: "Rasa espresso seimbang dengan susu creamy.",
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
    description: "Perpaduan kopi, susu, dan manis gula aren.",
    flavors: ["Gula Aren Original", "Extra Aren"]
  },
  macchiato: {
    name: "Caramel Macchiato",
    price: 24000,
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=700&q=85",
    description: "Espresso dan susu dengan sentuhan karamel.",
    flavors: ["Caramel", "Vanilla", "Extra Caramel"]
  }
};

let cart = loadCart();
let selectedProductId = null;
let selectedFlavor = "";
let toastTimer;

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


/* ================= KERANJANG ================= */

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
      item.quantity > 0 &&
      typeof item.flavor === "string"
    );
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart)
    );
  } catch {
    showToast("Keranjang tidak dapat disimpan.");
  }
}

function cartTotal() {
  return cart.reduce((sum, item) =>
    sum + products[item.productId].price * item.quantity, 0
  );
}

function cartCount() {
  return cart.reduce((sum, item) =>
    sum + item.quantity, 0
  );
}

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

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const info = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = product.name;

    const detail = document.createElement("p");
    detail.textContent =
      `${item.flavor} · ${item.temperature} · ${item.sugar}`;

    const price = document.createElement("strong");
    price.textContent = rupiah(
      product.price * item.quantity
    );

    const controls = document.createElement("div");
    controls.className = "quantity-control";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Kurangi ${product.name}`);
    minus.addEventListener("click", () =>
      changeQuantity(item.key, -1)
    );

    const qty = document.createElement("span");
    qty.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Tambah ${product.name}`);
    plus.addEventListener("click", () =>
      changeQuantity(item.key, 1)
    );

    controls.append(minus, qty, plus);

    info.append(title, detail, price, controls);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Hapus";
    remove.addEventListener("click", () =>
      removeItem(item.key)
    );

    article.append(img, info, remove);
    list.append(article);
  });

  if (window.feather) feather.replace();
}

function changeQuantity(key, delta) {
  const item = cart.find(entry => entry.key === key);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.key !== key);
  }

  saveCart();
  renderCart();
}

function removeItem(key) {
  cart = cart.filter(item => item.key !== key);
  saveCart();
  renderCart();
  showToast("Produk dihapus dari keranjang.");
}


/* ================= NOTIFIKASI ================= */

function showToast(message) {
  const toast = $("#toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


/* ================= PILIHAN VARIAN ================= */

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
    button.className =
      `chip${index === 0 ? " active" : ""}`;

    button.textContent = flavor;
    button.dataset.val = flavor;

    button.addEventListener("click", () => {
      selectedFlavor = flavor;

      $$("#flavor-options .chip").forEach(chip => {
        chip.classList.toggle("active", chip === button);
      });
    });

    $("#flavor-options").append(button);
  });

  resetChips("#temp-options", "Ice (Dingin)");
  resetChips("#sugar-options", "Normal");

  $("#varian-modal").classList.add("open");
  $("#varian-modal").setAttribute("aria-hidden", "false");

  setBodyLock();
  $("#close-modal").focus();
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
  $("#varian-modal").setAttribute("aria-hidden", "true");
  setBodyLock();
}

function addToCart() {
  if (!selectedProductId || !selectedFlavor) return;

  const product = products[selectedProductId];

  const temperature =
    $("#temp-options .chip.active")?.dataset.val ||
    "Ice (Dingin)";

  const sugar =
    $("#sugar-options .chip.active")?.dataset.val ||
    "Normal";

  const key = [
    selectedProductId,
    selectedFlavor,
    temperature,
    sugar
  ].join("|");

  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.quantity += 1;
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

  showToast(`${product.name} ditambahkan ke keranjang.`);
}


/* ================= TAMPILAN KERANJANG ================= */

function setBodyLock() {
  document.body.classList.toggle(
    "no-scroll",
    $("#varian-modal").classList.contains("open") ||
    $("#cart-overlay").classList.contains("open")
  );
}

function openCart() {
  renderCart();

  $("#cart-overlay").classList.add("open");
  $("#cart-overlay").setAttribute("aria-hidden", "false");

  setBodyLock();
  $("#close-cart").focus();
}

function closeCart() {
  $("#cart-overlay").classList.remove("open");
  $("#cart-overlay").setAttribute("aria-hidden", "true");

  setBodyLock();
}


/* ================= CHECKOUT WHATSAPP ================= */

function validWhatsAppNumber() {
  if (
    !/^\d{10,15}$/.test(STORE_WHATSAPP) ||
    STORE_WHATSAPP === "6281234567890"
  ) {
    showToast(
      "Nomor WhatsApp kedai belum diatur di script.js."
    );
    return false;
  }

  return true;
}

function sendWhatsApp(message) {
  if (!validWhatsAppNumber()) return;

  const url =
    `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

function checkout() {
  if (!cart.length) return;

  const lines = cart.map((item, index) => {
    const product = products[item.productId];

    return `${index + 1}. ${product.name}
Varian: ${item.flavor}
Penyajian: ${item.temperature}
Gula: ${item.sugar}
Jumlah: ${item.quantity}
Subtotal: ${rupiah(product.price * item.quantity)}`;
  });

  const message = `Halo Cangkir Hayfa, saya ingin memesan:

${lines.join("\n\n")}

TOTAL: ${rupiah(cartTotal())}

Mohon konfirmasi ketersediaan dan cara pembayarannya. Terima kasih.`;

  sendWhatsApp(message);
}


/* ================= PENCARIAN MENU ================= */

function filterMenu() {
  const query = $("#menu-search").value
    .trim()
    .toLowerCase();

  const category =
    $("#category-filters .active")?.dataset.category || "all";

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


/* ================= EVENT LISTENER ================= */

// Tombol produk dan modal
document.addEventListener("click", event => {
  const productButton = event.target.closest(".btn-varian");

  if (productButton) {
    openVariant(
      productButton.dataset.product ||
      productButton.closest(".menu-card")?.dataset.menu
    );
  }

  const chip = event.target.closest(
    "#temp-options .chip, #sugar-options .chip"
  );

  if (chip) {
    $$(".chip", chip.parentElement).forEach(item => {
      item.classList.toggle("active", item === chip);
    });
  }

  if (event.target.matches("[data-close-modal]")) {
    closeVariant();
  }

  if (event.target.matches("[data-close-cart]")) {
    closeCart();
  }
});

$("#add-to-cart-btn").addEventListener("click", addToCart);
$("#close-modal").addEventListener("click", closeVariant);

$("#shopping-cart-button").addEventListener("click", event => {
  event.preventDefault();
  openCart();
});

$("#close-cart").addEventListener("click", closeCart);
$("#checkout-button").addEventListener("click", checkout);

$("#continue-shopping").addEventListener(
  "click",
  closeCart
);


/* ================= FILTER KATEGORI ================= */

$("#menu-search").addEventListener("input", filterMenu);

$$("#category-filters .filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    $$("#category-filters .filter-chip").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    filterMenu();
  });
});

$("#search-button").addEventListener("click", event => {
  event.preventDefault();

  $("#menu-search").focus();

  document.querySelector("#menu").scrollIntoView({
    behavior: "smooth"
  });
});


/* ================= NAVIGASI MOBILE ================= */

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


/* ================= FORM KONTAK ================= */

$("#contact-form").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#contact-name").value.trim();
  const email = $("#contact-email").value.trim();
  const message = $("#contact-message").value.trim();

  if (!name || !email || !message) return;

  sendWhatsApp(
    `Halo Cangkir Hayfa, saya ${name} (${email}).\n\n${message}`
  );
});


/* ================= KEYBOARD ================= */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeVariant();
    closeCart();
  }
});


/* ================= INISIALISASI ================= */

$("#year").textContent = new Date().getFullYear();

renderCart();

if (window.feather) {
  feather.replace();
}
