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

function placeOrder() {
  alert("🎉 Order Placed Successfully!");
  cart = [];
  localStorage.removeItem("cart");
  updateCartCount();
  window.location.href = "idex.html";
}
// ---------------- SMOOTH SCROLL FOR SHOP NOW BUTTON ----------------
document.querySelector('.shop-now-btn').addEventListener('click', function(e) {
  e.preventDefault();
  document.querySelector('#new-arrivals').scrollIntoView({ behavior: 'smooth' });
});

// ---------------- END OF SCRIPT.JS ----------------
