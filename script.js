// ---------------- PEXELS COLLECTION ----------------
const API_KEY = "2pHalMNvro1FpgVmVyDkCDEApZd0ofnq32cYQ86Vd6V6wIccTrZkf2bv";
const imageContainer = document.getElementById("imageContainer");
const searchBar = document.getElementById("searchBar");

if (imageContainer) fetchImages("fashion outfits");

async function fetchImages(query) {
  imageContainer.innerHTML = "<p>Loading...</p>";

  const response = await fetch(
    `https://api.pexels.com/v1/search?query=${query}&per_page=9`,
    { headers: { Authorization: API_KEY } }
  );

  const data = await response.json();
  imageContainer.innerHTML = "";

  data.photos.forEach(photo => {
    const card = document.createElement("div");
    card.className = "image-card";
    card.innerHTML = `
      <img src="${photo.src.medium}">
      <p>${photo.alt}</p>
      <p><strong>₹999</strong></p>
      <button class="add-cart">Add to Cart</button>
    `;

    card.querySelector("button").onclick = () =>
      addToCart(photo.alt, 999, photo.src.medium);

    imageContainer.appendChild(card);
  });
}

if (searchBar) {
  searchBar.addEventListener("keyup", e => {
    if (e.key === "Enter") fetchImages(searchBar.value);
  });
}

// ---------------- MOBILE MENU ----------------
var menu = document.querySelector(".menubar");

function showHome() {
  if (menu) menu.style.left = "0";
}

function closeHome() {
  if (menu) menu.style.left = "-100%";
}

// ---------------- CONTACT FORM ----------------
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent successfully!");
    form.reset();
  });
}

// ---------------- SUBSCRIBE BUTTON ----------------
document.querySelectorAll(".news button").forEach(btn => {
  btn.onclick = () => alert("Subscribed successfully!");
});

// ---------------- NAVIGATION TO CART ----------------
document.querySelector(".cart")?.addEventListener("click", () => {
  window.location.href = "cart.html";
});

// ---------------- ADVANCED CART SYSTEM ----------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, image) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      image: image,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(name + " added to cart");
}

function updateCartCount() {
  const count = document.getElementById("cartCount");
  if (count) {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    count.innerText = totalQty;
  }
}

updateCartCount();

// ---------------- CART PAGE DISPLAY ----------------
const cartItemsDiv = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

if (cartItemsDiv) renderCart();

function renderCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty</p>";
    totalPriceEl.innerText = "Total: ₹0";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" class="cart-img">
      <div class="cart-details">
        <h4>${item.name}</h4>
        <p>Price: ₹${item.price}</p>
        <div class="qty-controls">
          <button onclick="changeQty(${index}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
          <button onclick="removeItem(${index})">❌</button>
        </div>
      </div>
    `;
    cartItemsDiv.appendChild(div);
  });

  totalPriceEl.innerText = "Total: ₹" + total;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  renderCart();
  updateCartCount();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
  updateCartCount();
}

// ---------------- CHECKOUT ----------------
function goCheckout() {
  window.location.href = "checkout.html";
}

// ---------------- PLACE ORDER ----------------
function placeOrder() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  const order = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  };

  orders.push(order);

  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.removeItem("cart");

  alert("🎉 Order placed successfully!");
  window.location.href = "Order_History.html";
}

// ---------------- SMOOTH SCROLL FOR SHOP NOW BUTTON ----------------
const shopNowBtn = document.querySelector('.shop-now-btn');
const newArrivalsSection = document.querySelector('#new-arrivals');

if (shopNowBtn && newArrivalsSection) {
  shopNowBtn.addEventListener('click', function (e) {
    e.preventDefault();
    newArrivalsSection.scrollIntoView({ behavior: 'smooth' });
  });
}

// ---------------- ORDER HISTORY PAGE ----------------
const ordersDiv = document.getElementById("orders");

if (ordersDiv) {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (orders.length === 0) {
    ordersDiv.innerHTML = "<p>No orders yet.</p>";
  } else {
    orders.reverse().forEach(order => {
      let html = `
        <div class="order-box">
          <h3>Order ID: ${order.id}</h3>
          <p>Date: ${order.date}</p>
          <p><strong>Total: ₹${order.total}</strong></p>
      `;

      order.items.forEach(item => {
        html += `
          <div class="order-item">
            <img src="${item.image}" class="cart-img">
            <span>${item.name} (x${item.qty}) - ₹${item.price}</span>
          </div>
        `;
      });

      html += "</div><hr>";
      ordersDiv.innerHTML += html;
    });
  }
}

// ---------------- NAVIGATION TO ORDER HISTORY ----------------
const orderBtn = document.querySelector(".order-history-btn");

if (orderBtn) {
  orderBtn.addEventListener("click", () => {
    window.location.href = "Order_History.html";
  });
}

// ---------------- CLEAR ORDER HISTORY WITH CONFIRMATION POPUP ----------------
const clearBtn = document.getElementById("clearHistoryBtn");
const modal = document.getElementById("confirmModal");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// Open popup
clearBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// YES clicked
yesBtn.addEventListener("click", () => {
  localStorage.removeItem("orders");
  modal.style.display = "none";
  location.reload();
});

// NO clicked
noBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// ---------------- END OF SCRIPT.JS ----------------
