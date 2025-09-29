// =======================
// DATA PRODUK
// =======================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const products = [
  {
    id: 1,
    name: "Kail Pancing Jhook",
    price: 7000,
    stock: 10,
    image: "foto/jhook.jpg",
  },
  {
    id: 2,
    name: "Koja / Jaring Ikan",
    price: 15000,
    stock: 8,
    image: "foto/koja.jpg",
  },
  {
    id: 3,
    name: "Pelampung Panjang",
    price: 2000,
    stock: 20,
    image: "foto/pelapung-panjang.jpg",
  },
  {
    id: 4,
    name: "Kail Pancing Merek Carbon",
    price: 7000,
    stock: 5,
    image: "foto/power-carbon.jpg",
  },
  {
    id: 5,
    name: "Senar Pancing Merek Kuya",
    price: 10000,
    stock: 15,
    image: "foto/senar-kuya.jpg",
  },
  {
    id: 6,
    name: "Stoper Karet",
    price: 3000,
    stock: 3,
    image: "foto/stoper-karet.jpg",
  },
  {
    id: 7,
    name: "Kail Pancing Merek Titanium",
    price: 7000,
    stock: 25,
    image: "foto/titanium.jpg",
  },
];

// =======================
// RENDER PRODUK DI HALAMAN PRODUK
// =======================
function renderProducts(list = products) {
  const productList = document.getElementById("productList");
  if (!productList) return;
  productList.innerHTML = "";
  list.forEach((p) => {
    productList.innerHTML += `
      <div class="bg-white rounded-lg shadow p-4 flex flex-col">
        <img src="${p.image}" alt="${p.name}" class="rounded-md mb-3">
        <h3 class="font-bold text-lg">${p.name}</h3>
        <p class="text-gray-500 text-sm">Stok: ${p.stock}</p>
        <p class="text-gray-800 font-bold">Rp ${p.price.toLocaleString()}</p>
        <button onclick="addToCart(${p.id})"
          class="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">+ Keranjang</button>
      </div>
    `;
  });
}

// =======================
// RENDER PRODUK UNGGULAN DI BERANDA
// =======================
function renderFeatured() {
  const featured = document.getElementById("featuredProducts");
  if (!featured) return;

  const sample = products.slice(0, 4); // tampilkan 4 produk pertama
  featured.innerHTML = "";
  sample.forEach((p) => {
    featured.innerHTML += `
      <div class="bg-white rounded-lg shadow p-4 flex flex-col">
        <img src="${p.image}" alt="${p.name}" class="rounded-md mb-3">
        <h3 class="font-bold text-lg">${p.name}</h3>
        <p class="text-gray-800 font-bold">Rp ${p.price.toLocaleString()}</p>
        <button onclick="addToCart(${p.id})"
          class="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">+ Keranjang</button>
      </div>
    `;
  });
}

// =======================
// CRUD KERANJANG
// =======================
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
}

function updateQuantity(index, newQty) {
  if (newQty <= 0) {
    removeFromCart(index);
  } else {
    cart[index].qty = newQty;
    saveCart();
  }
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <li class="flex justify-between items-center bg-white p-3 rounded shadow">
        <span>${item.name}</span>
        <div class="flex items-center space-x-2">
          <button onclick="updateQuantity(${i}, ${
      item.qty - 1
    })" class="px-2 bg-gray-300 rounded">-</button>
          <span>${item.qty}</span>
          <button onclick="updateQuantity(${i}, ${
      item.qty + 1
    })" class="px-2 bg-gray-300 rounded">+</button>
        </div>
        <span>Rp ${(item.price * item.qty).toLocaleString()}</span>
        <button onclick="removeFromCart(${i})" class="text-red-600">✕</button>
      </li>
    `;
  });

  cartTotal.textContent = "Rp " + total.toLocaleString();
}

function updateCartCount() {
  const counts = document.querySelectorAll("#cartCount, #cartCountMobile");
  counts.forEach((c) => {
    if (c) c.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  });
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// =======================
// PENCARIAN PRODUK
// =======================
function setupSearch() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const keyword = searchInput.value.toLowerCase();
      const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(keyword)
      );
      renderProducts(filtered);
    });
  }
}

// =======================
// INIT
// =======================
document.addEventListener("DOMContentLoaded", () => {
  // Hamburger menu
  const menuBtn = document.getElementById("menuBtn");
  const menuMobile = document.getElementById("menuMobile");
  if (menuBtn && menuMobile) {
    menuBtn.addEventListener("click", () => {
      menuMobile.classList.toggle("hidden");
    });
  }

  renderProducts();
  renderFeatured();
  renderCart();
  updateCartCount();
  setupSearch();
});
