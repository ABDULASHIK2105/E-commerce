const API_KEY = "2pHalMNvro1FpgVmVyDkCDEApZd0ofnq32cYQ86Vd6V6wIccTrZkf2bv"; // 🔑 Replace this with your Pexels API key
const imageContainer = document.getElementById("imageContainer");
const searchBar = document.getElementById("searchBar");

// Load default fashion images on page load
fetchImages("fashion outfits");

// Fetch images from Pexels API
async function fetchImages(query) {
  imageContainer.innerHTML = "<p>Loading images...</p>";

  const response = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=9`, {
    headers: { Authorization: API_KEY }
  });

  const data = await response.json();
  imageContainer.innerHTML = "";

  data.photos.forEach(photo => {
    const imgCard = document.createElement("div");
    imgCard.classList.add("image-card");
    imgCard.innerHTML = `
          <img src="${photo.src.medium}" alt="${photo.alt}">
          <p>${photo.alt}</p>
        `;
    imageContainer.appendChild(imgCard);
  });
}

// Search functionality (Enter key)
searchBar.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    const query = searchBar.value.trim();
    if (query !== "") fetchImages(query);
  }
});
// Mobile menu toggle

var menu = document.querySelector(".menubar")
var btn1 = document.getElementById("menu")
var btn2 = document.getElementById("close")

function showHome() {
  menu.style.left = "0"
}

function closeHome() {
  menu.style.left = "-65%"
}

// Simple confirmation for now
document.getElementById("contactForm").addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you for contacting us! We'll get back to you soon.");
      this.reset();
    });
