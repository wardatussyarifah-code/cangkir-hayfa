// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

hamburger.addEventListener("click", function (e) {
  e.preventDefault();
  navbarNav.classList.toggle("active");
});

// Klik di luar sidebar untuk menutup nav
document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// Data varian rasa setiap menu kopi
const menuVariants = {
  espresso: {
    name: "Espresso",
    desc: "Ekstraksi kopi murni dengan crema tebal dan aroma pekat.",
    img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Single Shot Original", price: 15000 },
      { label: "Double Shot Bold", price: 18000 },
      { label: "Espresso Roast Hazelnut", price: 20000 },
      { label: "Espresso Lemon Tonic", price: 22000 }
    ]
  },
  cappuccino: {
    name: "Cappuccino",
    desc: "Perpaduan seimbang espresso, susu hangat, dan foam lembut.",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Original Classic", price: 20000 },
      { label: "Cappuccino Hazelnut", price: 23000 },
      { label: "Cappuccino Vanilla", price: 23000 },
      { label: "Cappuccino Choco Cinnamon", price: 24000 }
    ]
  },
  latte: {
    name: "Caffe Latte",
    desc: "Espresso lembut dengan komposisi susu creamy lebih dominan.",
    img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Classic Creamy Latte", price: 22000 },
      { label: "Pandan Latte", price: 25000 },
      { label: "Tiramisu Latte", price: 26000 },
      { label: "Oat Milk Latte", price: 28000 }
    ]
  },
  americano: {
    name: "Americano",
    desc: "Espresso yang dipadukan dengan air mineral untuk rasa ringan dan segar.",
    img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Classic Americano", price: 18000 },
      { label: "Peach Americano", price: 22000 },
      { label: "Honey Yuzu Americano", price: 23000 },
      { label: "Berry Splash Americano", price: 23000 }
    ]
  },
  "gula-aren": {
    name: "Kopi Gula Aren",
    desc: "Menu favorit nusantara dengan manis legit gula aren asli.",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Aren Original Senja", price: 19000 },
      { label: "Aren Creamy Cheese", price: 23000 },
      { label: "Aren Pandan Wangi", price: 22000 },
      { label: "Aren Double Espresso", price: 23000 }
    ]
  },
  macchiato: {
    name: "Caramel Macchiato",
    desc: "Susu vanilla lembut berlapis espresso dan saus karamel gurih.",
    img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Classic Caramel", price: 24000 },
      { label: "Salted Caramel", price: 26000 },
      { label: "Butterscotch Macchiato", price: 26000 },
      { label: "Mocha Caramel", price: 27000 }
    ]
  }
};

// Elemen Modal
const modal = document.getElementById("varian-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const flavorOptionsEl = document.getElementById("flavor-options");
const modalPriceEl = document.getElementById("modal-price");
const addToCartBtn = document.getElementById("add-to-cart-btn");
const cartCountEl = document.getElementById("cart-count");

let selectedCoffee = "";
let selectedFlavor = "";
let selectedPrice = 0;
let selectedTemp = "Ice (Dingin)";
let selectedSugar = "Normal Sugar";
let cartCount = 0;

function formatRupiah(num) {
  return "IDR " + num.toLocaleString("id-ID");
}

// Buka modal saat kartu menu diklik
document.querySelectorAll(".menu-card").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.getAttribute("data-menu");
    const data = menuVariants[key];
    if (!data) return;

    selectedCoffee = data.name;
    modalImg.src = data.img;
    modalTitle.textContent = data.name;
    modalDesc.textContent = data.desc;

    flavorOptionsEl.innerHTML = "";
    data.flavors.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (index === 0 ? " active" : "");
      btn.textContent = `${item.label} (${item.price / 1000}K)`;
      btn.addEventListener("click", () => {
        flavorOptionsEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
        selectedFlavor = item.label;
        selectedPrice = item.price;
        modalPriceEl.textContent = formatRupiah(selectedPrice);
      });
      flavorOptionsEl.appendChild(btn);
    });

    selectedFlavor = data.flavors[0].label;
    selectedPrice = data.flavors[0].price;
    modalPriceEl.textContent = formatRupiah(selectedPrice);

    modal.classList.add("show");
  });
});

// Pilihan suhu & gula
document.querySelectorAll("#temp-options .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#temp-options .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    selectedTemp = chip.getAttribute("data-val");
  });
});

document.querySelectorAll("#sugar-options .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#sugar-options .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    selectedSugar = chip.getAttribute("data-val");
  });
});

// Tambah pesanan
addToCartBtn.addEventListener("click", () => {
  cartCount++;
  cartCountEl.textContent = cartCount;
  modal.classList.remove("show");
  alert(
    `Ditambahkan ke pesanan:\n` +
      `• Menu: ${selectedCoffee}\n` +
      `• Varian: ${selectedFlavor}\n` +
      `• Penyajian: ${selectedTemp} | ${selectedSugar}\n` +
      `• Harga: ${formatRupiah(selectedPrice)}`
  );
});

// Tutup modal
closeModalBtn.addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

// Form kontak
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Terima kasih! Pesanmu untuk Kopi Kenangan Senja sudah terkirim.");
    contactForm.reset();
  });
}