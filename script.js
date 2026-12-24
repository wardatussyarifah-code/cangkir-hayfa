
/* ============================================================
   CANGKIR HAYFA — SCRIPT.JS
   Katalog menu, filter, pencarian, varian, keranjang, WhatsApp.
============================================================ */

const STORE_WHATSAPP = "6285895940919";
// SISTEM KERANJANG BELANJA

let cart = [];

const cartItemsContainer = document.getElementById("cart-items");
const cartEmptyMessage = document.getElementById("cart-empty");
const cartTotalElement = document.getElementById("cart-total");
const cartCountElement = document.getElementById("cart-count");
const toastElement = document.getElementById("toast");

const products = Object.fromEntries([
  {
    id: "espresso",
    name: "Espresso",
    price: 15000,
    category: "coffee",
    tag: "BLACK COFFEE",
    description: "Karakter kopi pekat dengan rasa yang intens.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Double Shot"],
    type: "drink"
  },
  {
    id: "americano",
    name: "Americano",
    price: 18000,
    category: "coffee",
    tag: "BLACK COFFEE",
    description: "Espresso dengan air, ringan dan menyegarkan.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Shot"],
    type: "drink"
  },
  {
    id: "long-black",
    name: "Long Black",
    price: 18000,
    category: "coffee",
    tag: "BLACK COFFEE",
    description: "Kopi hitam dengan karakter kuat dan aroma khas.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original"],
    type: "drink"
  },
  {
    id: "v60",
    name: "V60",
    price: 22000,
    category: "coffee",
    tag: "BLACK COFFEE",
    description: "Kopi seduh manual dengan rasa bersih dan aromatik.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    flavors: ["House Blend", "Single Origin"],
    type: "drink"
  },
  {
    id: "japanese-iced-coffee",
    name: "Japanese Iced Coffee",
    price: 23000,
    category: "coffee",
    tag: "BLACK COFFEE",
    description: "Kopi seduh manual yang disajikan dingin di atas es.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    flavors: ["House Blend", "Single Origin"],
    type: "drink"
  },
  {
    id: "kopi-tubruk",
    name: "Kopi Tubruk",
    price: 12000,
    category: "coffee",
    tag: "BLACK COFFEE",
    description: "Kopi hitam tradisional dengan rasa mantap.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    flavors: ["Robusta", "Arabika"],
    type: "drink"
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    price: 20000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Espresso berpadu susu dan foam lembut.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Vanilla", "Caramel"],
    type: "drink"
  },
  {
    id: "latte",
    name: "Caffe Latte",
    price: 22000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Rasa espresso seimbang dengan susu creamy.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Vanilla", "Hazelnut", "Caramel"],
    type: "drink"
  },
  {
    id: "gula-aren",
    name: "Kopi Gula Aren",
    price: 19000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Perpaduan kopi, susu, dan manis gula aren.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
    flavors: ["Gula Aren Original", "Extra Aren"],
    type: "drink"
  },
  {
    id: "macchiato",
    name: "Caramel Macchiato",
    price: 24000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Espresso dan susu dengan sentuhan karamel.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Caramel", "Vanilla", "Extra Caramel"],
    type: "drink"
  },
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    price: 23000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Kopi susu lembut dengan aroma vanilla.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Regular", "Extra Vanilla"],
    type: "drink"
  },
  {
    id: "hazelnut-latte",
    name: "Hazelnut Latte",
    price: 23000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Espresso dan susu dengan sentuhan hazelnut.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
    flavors: ["Regular", "Extra Hazelnut"],
    type: "drink"
  },
  {
    id: "mocha-latte",
    name: "Mocha Latte",
    price: 24000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Perpaduan espresso, susu, dan cokelat.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Regular", "Extra Chocolate"],
    type: "drink"
  },
  {
    id: "spanish-latte",
    name: "Spanish Latte",
    price: 24000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Kopi susu creamy dengan rasa manis yang lembut.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
    flavors: ["Regular", "Less Sweet"],
    type: "drink"
  },
  {
    id: "affogato",
    name: "Affogato",
    price: 22000,
    category: "milk",
    tag: "COFFEE MILK",
    description: "Espresso panas disajikan bersama es krim.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=85",
    flavors: ["Vanilla", "Chocolate"],
    type: "drink"
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    price: 22000,
    category: "noncoffee",
    tag: "NON-COFFEE",
    description: "Teh hijau matcha dengan susu creamy.",
    image: "https://images.unsplash.com/photo-1556677959-6cc7b1f8d4a5?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "chocolate",
    name: "Chocolate",
    price: 18000,
    category: "noncoffee",
    tag: "NON-COFFEE",
    description: "Minuman cokelat dengan rasa kaya dan lembut.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
    flavors: ["Hot", "Ice"],
    type: "drink"
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    price: 20000,
    category: "noncoffee",
    tag: "NON-COFFEE",
    description: "Minuman red velvet lembut dan manis.",
    image: "https://images.unsplash.com/photo-1542990253-0b8be3a7f9a7?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "taro-latte",
    name: "Taro Latte",
    price: 20000,
    category: "noncoffee",
    tag: "NON-COFFEE",
    description: "Minuman taro dengan campuran susu.",
    image: "https://images.unsplash.com/photo-1542990253-0b8be3a7f9a7?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "strawberry-milk",
    name: "Strawberry Milk",
    price: 20000,
    category: "noncoffee",
    tag: "NON-COFFEE",
    description: "Susu segar dengan rasa stroberi.",
    image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Strawberry"],
    type: "drink"
  },
  {
    id: "cookies-cream",
    name: "Cookies and Cream",
    price: 22000,
    category: "noncoffee",
    tag: "NON-COFFEE",
    description: "Minuman creamy dengan campuran biskuit.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Cookies"],
    type: "drink"
  },
  {
    id: "chocolate-hazelnut",
    name: "Chocolate Hazelnut",
    price: 22000,
    category: "noncoffee",
    tag: "NON-COFFEE",
    description: "Cokelat dengan aroma kacang hazelnut.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Hazelnut"],
    type: "drink"
  },
  {
    id: "lemon-tea",
    name: "Lemon Tea",
    price: 15000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Teh segar dengan perasan lemon.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "peach-tea",
    name: "Peach Tea",
    price: 18000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Teh dengan aroma dan rasa buah persik.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Peach"],
    type: "drink"
  },
  {
    id: "lychee-tea",
    name: "Lychee Tea",
    price: 18000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Teh segar dengan rasa leci.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Lychee"],
    type: "drink"
  },
  {
    id: "thai-tea",
    name: "Thai Tea",
    price: 18000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Teh Thailand dengan susu yang creamy.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "green-tea",
    name: "Green Tea",
    price: 18000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Teh hijau segar dengan rasa ringan.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "strawberry-yakult",
    name: "Strawberry Yakult",
    price: 20000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Minuman segar stroberi dan Yakult.",
    image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "mango-yakult",
    name: "Mango Yakult",
    price: 20000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Minuman mangga segar dengan Yakult.",
    image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Less Sweet"],
    type: "drink"
  },
  {
    id: "lemon-squash",
    name: "Lemon Squash",
    price: 18000,
    category: "tea",
    tag: "TEA & REFRESHING",
    description: "Minuman soda lemon yang menyegarkan.",
    image: "https://images.unsplash.com/photo-1513558161293-cdab4e6f4cd4?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Lemon"],
    type: "drink"
  },
  {
    id: "nasi-goreng",
    name: "Nasi Goreng Hayfa",
    price: 25000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Nasi goreng spesial dengan bumbu khas Hayfa.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Pedas"],
    type: "food"
  },
  {
    id: "ayam-geprek",
    name: "Ayam Geprek",
    price: 23000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Ayam crispy dengan sambal pilihan.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Tidak Pedas", "Sedang", "Pedas"],
    type: "food"
  },
  {
    id: "mie-goreng",
    name: "Mie Goreng Spesial",
    price: 22000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Mie goreng dengan topping pilihan.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Pedas"],
    type: "food"
  },
  {
    id: "chicken-katsu",
    name: "Chicken Katsu Rice",
    price: 28000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Nasi dengan ayam katsu renyah.",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Saus Teriyaki"],
    type: "food"
  },
  {
    id: "chicken-teriyaki",
    name: "Chicken Teriyaki Rice",
    price: 28000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Nasi dengan ayam saus teriyaki.",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Sauce"],
    type: "food"
  },
  {
    id: "beef-black-pepper",
    name: "Beef Black Pepper Rice",
    price: 32000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Nasi dengan daging sapi lada hitam.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Spicy"],
    type: "food"
  },
  {
    id: "spaghetti-bolognese",
    name: "Spaghetti Bolognese",
    price: 28000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Spaghetti dengan saus bolognese.",
    image: "https://images.unsplash.com/photo- pasta-bolognese?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Cheese"],
    type: "food"
  },
  {
    id: "spaghetti-carbonara",
    name: "Spaghetti Carbonara",
    price: 28000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Spaghetti saus creamy carbonara.",
    image: "https://images.unsplash.com/photo- pasta-carbonara?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Cheese"],
    type: "food"
  },
  {
    id: "chicken-steak",
    name: "Chicken Steak",
    price: 30000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Steak ayam dengan saus gurih.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85",
    flavors: ["Black Pepper", "Mushroom"],
    type: "food"
  },
  {
    id: "rice-bowl-sambal-matah",
    name: "Rice Bowl Sambal Matah",
    price: 26000,
    category: "heavy",
    tag: "MAKANAN BERAT",
    description: "Rice bowl ayam dengan sambal matah.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
    flavors: ["Tidak Pedas", "Pedas"],
    type: "food"
  },
  {
    id: "kentang-goreng",
    name: "Kentang Goreng",
    price: 15000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Kentang goreng renyah untuk teman santai.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "BBQ", "Keju"],
    type: "food"
  },
  {
    id: "samosa",
    name: "Samosa",
    price: 14000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Pastry gurih berisi isian berbumbu.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    flavors: ["Ayam", "Sayur"],
    type: "food"
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    price: 22000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Sayap ayam dengan saus pilihan.",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=85",
    flavors: ["BBQ", "Spicy", "Original"],
    type: "food"
  },
  {
    id: "dimsum",
    name: "Dimsum",
    price: 18000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Dimsum hangat dengan saus cocol.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Ayam", "Udang"],
    type: "food"
  },
  {
    id: "onion-rings",
    name: "Onion Rings",
    price: 17000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Irisan bawang bombai berbalut tepung renyah.",
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "BBQ"],
    type: "food"
  },
  {
    id: "nugget",
    name: "Chicken Nugget",
    price: 16000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Nugget ayam goreng dengan saus.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "BBQ"],
    type: "food"
  },
  {
    id: "cireng",
    name: "Cireng",
    price: 14000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Camilan aci goreng dengan bumbu rujak.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Pedas"],
    type: "food"
  },
  {
    id: "risoles",
    name: "Risoles",
    price: 15000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Risoles gurih dengan isian lembut.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    flavors: ["Sayur", "Ayam"],
    type: "food"
  },
  {
    id: "chicken-popcorn",
    name: "Chicken Popcorn",
    price: 20000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Potongan ayam kecil yang renyah.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Spicy"],
    type: "food"
  },
  {
    id: "mix-platter",
    name: "Mix Platter",
    price: 28000,
    category: "snack",
    tag: "MAKANAN RINGAN",
    description: "Kombinasi camilan untuk dinikmati bersama.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85",
    flavors: ["Regular", "Large"],
    type: "food"
  },
  {
    id: "avocado-egg-toast",
    name: "Avocado Egg Toast",
    price: 16000,
    category: "toast",
    tag: "TOAST & SANDWICH",
    description: "Roti panggang dengan alpukat dan telur.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=85",
    flavors: ["Sunny Side Up", "Scrambled Egg"],
    type: "food"
  },
  {
    id: "garlic-bread",
    name: "Garlic Bread",
    price: 16000,
    category: "toast",
    tag: "TOAST & SANDWICH",
    description: "Roti panggang dengan mentega bawang putih.",
    image: "https://images.unsplash.com/photo-1619531040576-f9416740661c?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Cheese"],
    type: "food"
  },
  {
    id: "french-toast",
    name: "French Toast",
    price: 18000,
    category: "toast",
    tag: "TOAST & SANDWICH",
    description: "Roti lembut dengan lapisan telur dan susu.",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Cinnamon"],
    type: "food"
  },
  {
    id: "beef-sandwich",
    name: "Beef Sandwich",
    price: 26000,
    category: "toast",
    tag: "TOAST & SANDWICH",
    description: "Sandwich isi daging sapi dan sayuran.",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Cheese"],
    type: "food"
  },
  {
    id: "chicken-sandwich",
    name: "Chicken Sandwich",
    price: 24000,
    category: "toast",
    tag: "TOAST & SANDWICH",
    description: "Sandwich ayam dengan sayuran segar.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Spicy"],
    type: "food"
  },
  {
    id: "cheese-toast",
    name: "Cheese Toast",
    price: 18000,
    category: "toast",
    tag: "TOAST & SANDWICH",
    description: "Roti panggang dengan keju meleleh.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=85",
    flavors: ["Cheddar", "Mozzarella"],
    type: "food"
  },
  {
    id: "brownies",
    name: "Brownies",
    price: 18000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Brownies cokelat lembut dan fudgy.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Walnut"],
    type: "food"
  },
  {
    id: "chocolate-cake",
    name: "Chocolate Cake",
    price: 22000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Kue cokelat dengan tekstur lembut.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Extra Chocolate"],
    type: "food"
  },
  {
    id: "cheesecake",
    name: "Cheesecake",
    price: 24000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Cheesecake creamy dengan rasa keju.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=85",
    flavors: ["Original", "Strawberry"],
    type: "food"
  },
  {
    id: "croissant",
    name: "Croissant",
    price: 18000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Pastry berlapis dengan tekstur renyah.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85",
    flavors: ["Butter", "Chocolate"],
    type: "food"
  },
  {
    id: "donat",
    name: "Donat",
    price: 12000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Donat lembut dengan topping pilihan.",
    image: "https://images.unsplash.com/photo-1551024506-0becd828d307?auto=format&fit=crop&w=700&q=85",
    flavors: ["Cokelat", "Gula", "Keju"],
    type: "food"
  },
  {
    id: "waffle",
    name: "Waffle",
    price: 20000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Waffle hangat dengan topping manis.",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=85",
    flavors: ["Chocolate", "Honey"],
    type: "food"
  },
  {
    id: "pancake",
    name: "Pancake",
    price: 20000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Pancake lembut dengan saus pilihan.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=85",
    flavors: ["Chocolate", "Maple"],
    type: "food"
  },
  {
    id: "ice-cream",
    name: "Ice Cream",
    price: 15000,
    category: "dessert",
    tag: "DESSERT & PASTRY",
    description: "Es krim lembut sebagai penutup.",
    image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=700&q=85",
    flavors: ["Vanilla", "Chocolate", "Strawberry"],
    type: "food"
  }
].map(product => [product.id, product]));


/* ============================================================
   TAMPILAN MENU, FILTER, DAN PENCARIAN
============================================================ */

let activeCategory = "all";
let searchKeyword = "";
let selectedProduct = null;

const menuGrid = document.getElementById("menu-grid");
const categoryFilters = document.getElementById("category-filters");
const menuSearch = document.getElementById("menu-search");
const noMenuResult = document.getElementById("no-menu-result");

const rupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
};

// Membuat kartu menu
function renderMenu() {
  if (!menuGrid) return;

  const filteredProducts = Object.values(products).filter((product) => {
    const matchesCategory =
      activeCategory === "all" ||
      product.category === activeCategory;

    const keyword = searchKeyword.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(keyword) ||
      product.description.toLowerCase().includes(keyword) ||
      product.tag.toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = "";

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const body = document.createElement("div");
    body.className = "menu-card-body";

    const tag = document.createElement("span");
    tag.className = "menu-tag";
    tag.textContent = product.tag;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const bottom = document.createElement("div");
    bottom.className = "menu-card-bottom";

    const price = document.createElement("strong");
    price.textContent = rupiah(product.price);

    const chooseButton = document.createElement("button");
    chooseButton.type = "button";
    chooseButton.className = "button-small";
    chooseButton.textContent = "Pilih";

    // Membuka pilihan varian produk
    chooseButton.addEventListener("click", () => {
      openProductModal(product.id);
    });

    bottom.append(price, chooseButton);
    body.append(tag, title, description, bottom);
    card.append(image, body);

    menuGrid.appendChild(card);
  });

  if (noMenuResult) {
    noMenuResult.hidden = filteredProducts.length !== 0;
  }
}

// Klik filter kategori
if (categoryFilters) {
  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;

    categoryFilters
      .querySelectorAll(".filter-chip")
      .forEach((chip) => {
        chip.classList.toggle("active", chip === button);
      });

    renderMenu();
  });
}

// Pencarian menu
if (menuSearch) {
  menuSearch.addEventListener("input", (event) => {
    searchKeyword = event.target.value.trim();
    renderMenu();
  });
}

// Tombol pencarian di navigasi
const searchButton = document.getElementById("search-button");

if (searchButton) {
  searchButton.addEventListener("click", () => {
    document.getElementById("menu")?.scrollIntoView({
      behavior: "smooth"
    });

    setTimeout(() => {
      menuSearch?.focus();
    }, 500);
  });
}

// Render pertama kali
renderMenu();


// ==========================================
// MODAL DETAIL PRODUK DAN VARIAN
// ==========================================

let selectedFlavor = "";
let selectedTemperature = "Ice (Dingin)";
let selectedSugar = "Normal";

const productModal = document.getElementById("varian-modal");
const modalImage = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-desc");
const flavorHeading = document.getElementById("flavor-heading");
const flavorOptions = document.getElementById("flavor-options");
const temperatureGroup = document.getElementById("temperature-group");
const temperatureOptions = document.getElementById("temp-options");
const sugarGroup = document.getElementById("sugar-group");
const sugarOptions = document.getElementById("sugar-options");
const modalPrice = document.getElementById("modal-price");
const addToCartButton = document.getElementById("add-to-cart-btn");

// Membuka modal detail produk
function openProductModal(productId) {
  const product = products[productId];

  if (!product || !productModal) {
    showToast("Produk tidak ditemukan.");
    return;
  }

  selectedProduct = product;
  selectedFlavor = product.flavors?.[0] || "";
  selectedTemperature = "Ice (Dingin)";
  selectedSugar = "Normal";

  modalImage.src = product.image || "";
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalDescription.textContent = product.description;
  modalPrice.textContent = rupiah(product.price);

  // Membuat pilihan varian rasa
  flavorOptions.innerHTML = "";

  if (product.flavors && product.flavors.length > 0) {
    flavorHeading.style.display = "block";
    flavorOptions.style.display = "flex";

    product.flavors.forEach((flavor, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "chip";
      button.textContent = flavor;
      button.dataset.val = flavor;

      if (index === 0) {
        button.classList.add("active");
      }

      flavorOptions.appendChild(button);
    });
  } else {
    flavorHeading.style.display = "none";
    flavorOptions.style.display = "none";
  }

  // Pilihan suhu dan gula hanya untuk minuman
  const isDrink = product.type === "drink";

  temperatureGroup.style.display = isDrink ? "block" : "none";
  sugarGroup.style.display = isDrink ? "block" : "none";

  // Mengatur pilihan suhu awal
  temperatureOptions.querySelectorAll(".chip").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.val === selectedTemperature
    );
  });

  // Mengatur pilihan gula awal
  sugarOptions.querySelectorAll(".chip").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.val === selectedSugar
    );
  });

  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

// Menutup modal produk
function closeProductModal() {
  if (!productModal) return;

  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  selectedProduct = null;
}

// Memilih varian rasa
flavorOptions?.addEventListener("click", (event) => {
  const button = event.target.closest(".chip");

  if (!button) return;

  selectedFlavor = button.dataset.val;

  flavorOptions.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip === button);
  });
});

// Memilih suhu minuman
temperatureOptions?.addEventListener("click", (event) => {
  const button = event.target.closest(".chip");

  if (!button) return;

  selectedTemperature = button.dataset.val;

  temperatureOptions.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip === button);
  });
});

// Memilih tingkat gula
sugarOptions?.addEventListener("click", (event) => {
  const button = event.target.closest(".chip");

  if (!button) return;

  selectedSugar = button.dataset.val;

  sugarOptions.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip === button);
  });
});

// Tombol tambah produk ke keranjang
addToCartButton?.addEventListener("click", () => {
  if (!selectedProduct) {
    showToast("Silakan pilih produk terlebih dahulu.");
    return;
  }

  addToCart(
    selectedProduct,
    selectedFlavor,
    selectedProduct.type === "drink" ? selectedTemperature : "",
    selectedProduct.type === "drink" ? selectedSugar : ""
  );

  closeProductModal();
  showToast(selectedProduct?.name
    ? "Produk berhasil ditambahkan!"
    : "Produk berhasil ditambahkan!");
});

// Menutup modal melalui tombol close atau area luar modal
document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeProductModal);
});

document.getElementById("close-modal")?.addEventListener(
  "click",
  closeProductModal
);


// ==========================================
// SISTEM KERANJANG BELANJA
// ==========================================

let cart = [];

const CART_STORAGE_KEY = "cangkirHayfaCart";

const cartItemsContainer = document.getElementById("cart-items");
const cartEmptyMessage = document.getElementById("cart-empty");
const cartTotalElement = document.getElementById("cart-total");
const cartCountElement = document.getElementById("cart-count");
const toastElement = document.getElementById("toast");

// Memuat keranjang dari penyimpanan browser
try {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);

  if (savedCart) {
    const parsedCart = JSON.parse(savedCart);

    if (Array.isArray(parsedCart)) {
      cart = parsedCart.filter((item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.productId === "string" &&
        Number.isFinite(item.price) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
    }
  }
} catch (error) {
  console.warn("Keranjang sebelumnya tidak dapat dimuat.", error);
  cart = [];
}

// Menyimpan keranjang
function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Keranjang tidak dapat disimpan.", error);
  }
}

// Menampilkan notifikasi
let toastTimer;

function showToast(message) {
  if (!toastElement) return;

  toastElement.textContent = message;
  toastElement.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toastElement.classList.remove("show");
  }, 2500);
}

// Memperbarui jumlah produk pada ikon keranjang
function updateCartCount() {
  if (!cartCountElement) return;

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCountElement.textContent = totalQuantity;
}

// Menambahkan produk ke keranjang
function addToCart(product, flavor = "", temperature = "", sugar = "") {
  if (!product) return;

  const existingItem = cart.find((item) =>
    item.productId === product.id &&
    item.flavor === flavor &&
    item.temperature === temperature &&
    item.sugar === sugar
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      flavor: flavor,
      temperature: temperature,
      sugar: sugar,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  updateCartCount();
}

// Membuat satu elemen produk keranjang
function createCartItem(item) {
  const wrapper = document.createElement("div");
  wrapper.className = "cart-item";

  const image = document.createElement("img");
  image.src = item.image || "";
  image.alt = item.name;
  image.loading = "lazy";

  const details = document.createElement("div");
  details.className = "cart-item-details";

  const name = document.createElement("h4");
  name.textContent = item.name;

  const price = document.createElement("p");
  price.textContent = rupiah(item.price);

  const options = document.createElement("small");
  const optionTexts = [
    item.flavor,
    item.temperature,
    item.sugar
  ].filter(Boolean);

  options.textContent = optionTexts.join(" • ");

  const controls = document.createElement("div");
  controls.className = "quantity-control";

  const decreaseButton = document.createElement("button");
  decreaseButton.type = "button";
  decreaseButton.textContent = "−";
  decreaseButton.dataset.action = "decrease";
  decreaseButton.dataset.id = item.id;
  decreaseButton.setAttribute("aria-label", "Kurangi jumlah");

  const quantity = document.createElement("span");
  quantity.textContent = item.quantity;

  const increaseButton = document.createElement("button");
  increaseButton.type = "button";
  increaseButton.textContent = "+";
  increaseButton.dataset.action = "increase";
  increaseButton.dataset.id = item.id;
  increaseButton.setAttribute("aria-label", "Tambah jumlah");

  controls.append(
    decreaseButton,
    quantity,
    increaseButton
  );

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-item";
  removeButton.textContent = "Hapus";
  removeButton.dataset.action = "remove";
  removeButton.dataset.id = item.id;

  details.append(name, price);

  if (optionTexts.length > 0) {
    details.appendChild(options);
  }

  details.append(controls, removeButton);
  wrapper.append(image, details);

  return wrapper;
}

// Menampilkan seluruh isi keranjang
function renderCart() {
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    if (cartEmptyMessage) {
      cartEmptyMessage.style.display = "block";
    }

    cartItemsContainer.style.display = "none";

    if (cartTotalElement) {
      cartTotalElement.textContent = rupiah(0);
    }

    updateCartCount();
    return;
  }

  if (cartEmptyMessage) {
    cartEmptyMessage.style.display = "none";
  }

  cartItemsContainer.style.display = "block";

  cart.forEach((item) => {
    cartItemsContainer.appendChild(createCartItem(item));
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartTotalElement) {
    cartTotalElement.textContent = rupiah(total);
  }

  updateCartCount();

  if (typeof window.feather !== "undefined") {
    window.feather.replace();
  }
}

// Mengatur tombol tambah, kurang, dan hapus
cartItemsContainer?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const itemId = button.dataset.id;
  const action = button.dataset.action;

  const item = cart.find((cartItem) => cartItem.id === itemId);

  if (!item) return;

  if (action === "increase") {
    item.quantity += 1;
  }

  if (action === "decrease") {
    item.quantity -= 1;

    if (item.quantity <= 0) {
      cart = cart.filter((cartItem) => cartItem.id !== itemId);
    }
  }

  if (action === "remove") {
    cart = cart.filter((cartItem) => cartItem.id !== itemId);
    showToast("Produk dihapus dari keranjang.");
  }

  saveCart();
  renderCart();
});


// ==========================================
// CHECKOUT, NAVIGASI, DAN INISIALISASI
// ==========================================

// Nomor WhatsApp admin.
// Pastikan nomor ini benar dan menggunakan kode negara 62.
const ADMIN_WHATSAPP = STORE_WHATSAPP;

// Elemen keranjang
const cartOverlay = document.getElementById("cart-overlay");
const openCartButton = document.getElementById("shopping-cart-button");
const closeCartButton = document.getElementById("close-cart");
const continueShoppingButton = document.getElementById("continue-shopping");
const checkoutButton = document.getElementById("checkout-button");

// Membuka keranjang
function openCart() {
  if (!cartOverlay) return;

  cartOverlay.classList.add("open");
  cartOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

// Menutup keranjang
function closeCart() {
  if (!cartOverlay) return;

  cartOverlay.classList.remove("open");
  cartOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

// Tombol buka keranjang
openCartButton?.addEventListener("click", openCart);

// Tombol tutup keranjang
closeCartButton?.addEventListener("click", closeCart);

// Klik area luar panel keranjang
cartOverlay?.addEventListener("click", (event) => {
  if (
    event.target === cartOverlay ||
    event.target.closest("[data-close-cart]")
  ) {
    closeCart();
  }
});

// Tombol lanjut belanja
continueShoppingButton?.addEventListener("click", () => {
  closeCart();

  document.getElementById("menu")?.scrollIntoView({
    behavior: "smooth"
  });
});

// Membuat pesan checkout WhatsApp
function createCheckoutMessage() {
  const orderNumber = `CH-${Date.now().toString().slice(-8)}`;

  let message = `Halo, saya ingin memesan di Cangkir Hayfa.\n\n`;
  message += `Nomor pesanan: ${orderNumber}\n`;
  message += `Daftar pesanan:\n`;

  cart.forEach((item, index) => {
    message += `\n${index + 1}. ${item.name}\n`;
    message += `   Jumlah: ${item.quantity}\n`;

    if (item.flavor) {
      message += `   Varian: ${item.flavor}\n`;
    }

    if (item.temperature) {
      message += `   Suhu: ${item.temperature}\n`;
    }

    if (item.sugar) {
      message += `   Gula: ${item.sugar}\n`;
    }

    message += `   Harga: ${rupiah(item.price * item.quantity)}\n`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  message += `\nTotal pesanan: ${rupiah(total)}\n\n`;
  message += `Mohon konfirmasi pesanan saya. Terima kasih.`;

  return message;
}

// Checkout melalui WhatsApp
checkoutButton?.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong.");
    return;
  }

  if (!ADMIN_WHATSAPP || !/^\d+$/.test(ADMIN_WHATSAPP)) {
    showToast("Nomor WhatsApp admin belum benar.");
    return;
  }

  const message = createCheckoutMessage();
  const whatsappURL =
    `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// ==========================================
// FORMULIR KONTAK
// ==========================================

const contactForm = document.getElementById("contact-form");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("contact-name")?.value.trim();
  const email = document.getElementById("contact-email")?.value.trim();
  const messageText = document.getElementById("contact-message")?.value.trim();

  if (!name || !email || !messageText) {
    showToast("Mohon lengkapi semua kolom.");
    return;
  }

  const message =
    `Halo Cangkir Hayfa!\n\n` +
    `Nama: ${name}\n` +
    `Email: ${email}\n\n` +
    `Pesan:\n${messageText}`;

  const whatsappURL =
    `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
  contactForm.reset();

  showToast("Pesan siap dikirim melalui WhatsApp.");
});

// ==========================================
// NAVIGASI MOBILE
// ==========================================

const hamburgerMenu = document.getElementById("hamburger-menu");
const navbarNav = document.getElementById("navbar-nav");

hamburgerMenu?.addEventListener("click", () => {
  navbarNav?.classList.toggle("active");
  hamburgerMenu.classList.toggle("active");
});

navbarNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navbarNav.classList.remove("active");
    hamburgerMenu?.classList.remove("active");
  });
});

// ==========================================
// TUTUP MODAL DAN KERANJANG DENGAN ESCAPE
// ==========================================

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProductModal();
    closeCart();
  }
});

// ==========================================
// TAHUN OTOMATIS PADA FOOTER
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// INISIALISASI WEBSITE
// ==========================================

renderMenu();
renderCart();
updateCartCount();

if (typeof window.feather !== "undefined") {
  window.feather.replace();
}

console.log("Cangkir Hayfa berhasil dimuat.");
