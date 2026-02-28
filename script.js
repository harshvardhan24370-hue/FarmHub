// Toggle Menu for Mobile
document.getElementById("menuBtn").onclick = function () {
    let nav = document.getElementById("nav-links");
    nav.classList.toggle("active");
};

// Close menu when a link is clicked (mobile)
document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById("nav-links").classList.remove("active");
    });
});

// Slider Auto Change
let slides = document.querySelectorAll(".slide");
let index = 0;

if (slides.length > 0) {
    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 5000); // 5 seconds for better reading
}

// Scroll Animations using Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
    // Check for login animation flag
    const welcomeOverlay = document.getElementById('welcomeOverlay');
    if (sessionStorage.getItem('justLoggedIn') === 'true' && welcomeOverlay) {
        welcomeOverlay.classList.remove('hidden');
        sessionStorage.removeItem('justLoggedIn');

        // Hide after animation (3.5s total time)
        setTimeout(() => {
            welcomeOverlay.style.opacity = '0';
            setTimeout(() => {
                welcomeOverlay.classList.add('hidden');
                welcomeOverlay.style.opacity = '1';
            }, 1000); // fade out duration
        }, 3500);
    }

    // Update Auth Buttons
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (isLoggedIn) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
    } else {
        if (logoutBtn) logoutBtn.style.display = 'none';
    }

    renderProducts();
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in-section').forEach((el) => {
        observer.observe(el);
    });

    updateHeaderLocation();
});

// Search Function
document.getElementById("searchBar").addEventListener("input", function () {
    let value = this.value.toLowerCase().trim();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let name = card.getAttribute("data-name").toLowerCase();
        if (name.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

// Toast Notification System
function showToast(message) {
    let toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    // reset animation if clicked rapidly
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Logout Function
function logoutUser() {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('justLoggedIn');
    showToast("Logged out successfully! ✅");
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

// Complete Product Data
const productData = [
    // Cereal Seeds
    { name: "Wheat", category: "Cereal Seeds", icon: "🌾", basePrice: 30 },
    { name: "Paddy (Rice)", category: "Cereal Seeds", icon: "🌾", basePrice: 40 },
    { name: "Maize (Corn)", category: "Cereal Seeds", icon: "🌽", basePrice: 25 },
    { name: "Barley", category: "Cereal Seeds", icon: "🌾", basePrice: 35 },
    { name: "Oats", category: "Cereal Seeds", icon: "🌾", basePrice: 50 },
    { name: "Sorghum (Jowar)", category: "Cereal Seeds", icon: "🌾", basePrice: 45 },
    { name: "Pearl Millet (Bajra)", category: "Cereal Seeds", icon: "🌾", basePrice: 40 },
    { name: "Finger Millet (Ragi)", category: "Cereal Seeds", icon: "🌾", basePrice: 60 },
    { name: "Foxtail Millet", category: "Cereal Seeds", icon: "🌾", basePrice: 70 },
    { name: "Little Millet", category: "Cereal Seeds", icon: "🌾", basePrice: 75 },
    { name: "Kodo Millet", category: "Cereal Seeds", icon: "🌾", basePrice: 65 },
    { name: "Proso Millet", category: "Cereal Seeds", icon: "🌾", basePrice: 80 },

    // Pulse Seeds
    { name: "Chickpea (Chana)", category: "Pulse Seeds", icon: "🌱", basePrice: 80 },
    { name: "Pigeon Pea (Arhar / Tur)", category: "Pulse Seeds", icon: "🌱", basePrice: 120 },
    { name: "Green Gram (Moong)", category: "Pulse Seeds", icon: "🌱", basePrice: 110 },
    { name: "Black Gram (Urad)", category: "Pulse Seeds", icon: "🌱", basePrice: 105 },
    { name: "Lentil (Masoor)", category: "Pulse Seeds", icon: "🌱", basePrice: 95 },
    { name: "Field Pea", category: "Pulse Seeds", icon: "🌱", basePrice: 60 },
    { name: "Cowpea", category: "Pulse Seeds", icon: "🌱", basePrice: 85 },
    { name: "Rajma (Kidney Bean)", category: "Pulse Seeds", icon: "🌱", basePrice: 130 },
    { name: "Horse Gram", category: "Pulse Seeds", icon: "🌱", basePrice: 55 },

    // Oilseed Seeds
    { name: "Mustard", category: "Oilseed Seeds", icon: "🌻", basePrice: 60 },
    { name: "Groundnut (Peanut)", category: "Oilseed Seeds", icon: "🥜", basePrice: 100 },
    { name: "Soybean", category: "Oilseed Seeds", icon: "🌱", basePrice: 55 },
    { name: "Sunflower", category: "Oilseed Seeds", icon: "🌻", basePrice: 70 },
    { name: "Sesame (Til)", category: "Oilseed Seeds", icon: "🌻", basePrice: 150 },
    { name: "Linseed (Flax)", category: "Oilseed Seeds", icon: "🌻", basePrice: 120 },
    { name: "Castor", category: "Oilseed Seeds", icon: "🌻", basePrice: 45 },
    { name: "Safflower", category: "Oilseed Seeds", icon: "🌻", basePrice: 65 },
    { name: "Niger Seed", category: "Oilseed Seeds", icon: "🌻", basePrice: 80 },

    // Vegetable Seeds
    { name: "Tomato", category: "Vegetable Seeds", icon: "🍅", basePrice: 200 },
    { name: "Onion", category: "Vegetable Seeds", icon: "🧅", basePrice: 150 },
    { name: "Brinjal (Eggplant)", category: "Vegetable Seeds", icon: "🍆", basePrice: 180 },
    { name: "Cabbage", category: "Vegetable Seeds", icon: "🥬", basePrice: 160 },
    { name: "Cauliflower", category: "Vegetable Seeds", icon: "🧄", basePrice: 170 },
    { name: "Chilli", category: "Vegetable Seeds", icon: "🌶️", basePrice: 250 },
    { name: "Okra (Bhindi)", category: "Vegetable Seeds", icon: "🌱", basePrice: 140 },
    { name: "Spinach", category: "Vegetable Seeds", icon: "🥬", basePrice: 120 },
    { name: "Bottle Gourd", category: "Vegetable Seeds", icon: "🥒", basePrice: 130 },
    { name: "Bitter Gourd", category: "Vegetable Seeds", icon: "🥒", basePrice: 150 },
    { name: "Pumpkin", category: "Vegetable Seeds", icon: "🎃", basePrice: 100 },
    { name: "Radish", category: "Vegetable Seeds", icon: "🥕", basePrice: 110 },
    { name: "Carrot", category: "Vegetable Seeds", icon: "🥕", basePrice: 140 },
    { name: "Peas", category: "Vegetable Seeds", icon: "🟢", basePrice: 160 },
    { name: "Cucumber", category: "Vegetable Seeds", icon: "🥒", basePrice: 140 },

    // Fruit Seeds / Planting Material
    { name: "Mango", category: "Fruit Seeds", icon: "🥭", basePrice: 50 },
    { name: "Papaya", category: "Fruit Seeds", icon: "🍈", basePrice: 80 },
    { name: "Banana (suckers/tissue culture)", category: "Fruit Seeds", icon: "🍌", basePrice: 40 },
    { name: "Guava", category: "Fruit Seeds", icon: "🍏", basePrice: 60 },
    { name: "Watermelon", category: "Fruit Seeds", icon: "🍉", basePrice: 120 },
    { name: "Muskmelon", category: "Fruit Seeds", icon: "🍈", basePrice: 130 },
    { name: "Pomegranate", category: "Fruit Seeds", icon: "🍎", basePrice: 90 },
    { name: "Citrus", category: "Fruit Seeds", icon: "🍋", basePrice: 70 },

    // Fodder Seeds
    { name: "Berseem", category: "Fodder Seeds", icon: "🌿", basePrice: 150 },
    { name: "Lucerne (Alfalfa)", category: "Fodder Seeds", icon: "🌿", basePrice: 180 },
    { name: "Napier Grass", category: "Fodder Seeds", icon: "🌿", basePrice: 50 },
    { name: "Fodder Sorghum", category: "Fodder Seeds", icon: "🌿", basePrice: 40 },
    { name: "Fodder Maize", category: "Fodder Seeds", icon: "🌽", basePrice: 35 },
    { name: "Cowpea (fodder type)", category: "Fodder Seeds", icon: "🌿", basePrice: 80 },

    // Fiber Crop Seeds
    { name: "Cotton", category: "Fiber Crop Seeds", icon: "🧶", basePrice: 300 },
    { name: "Jute", category: "Fiber Crop Seeds", icon: "🧶", basePrice: 80 },
    { name: "Sunhemp", category: "Fiber Crop Seeds", icon: "🧶", basePrice: 60 },
    { name: "Hemp", category: "Fiber Crop Seeds", icon: "🧶", basePrice: 100 },
    { name: "Ramie", category: "Fiber Crop Seeds", icon: "🧶", basePrice: 120 },

    // Nitrogen Fertilizers (N)
    { name: "Urea (46% N)", category: "Nitrogen Fertilizer", icon: "🧪", basePrice: 6 },
    { name: "Neem Coated Urea", category: "Nitrogen Fertilizer", icon: "🧪", basePrice: 7 },
    { name: "Ammonium Sulphate", category: "Nitrogen Fertilizer", icon: "🧪", basePrice: 15 },
    { name: "Calcium Ammonium Nitrate (CAN)", category: "Nitrogen Fertilizer", icon: "🧪", basePrice: 18 },
    { name: "Ammonium Chloride", category: "Nitrogen Fertilizer", icon: "🧪", basePrice: 12 },

    // Phosphatic Fertilizers (P)
    { name: "DAP", category: "Phosphatic Fertilizer", icon: "🧫", basePrice: 24 },
    { name: "SSP", category: "Phosphatic Fertilizer", icon: "🧫", basePrice: 9 },
    { name: "TSP", category: "Phosphatic Fertilizer", icon: "🧫", basePrice: 20 },
    { name: "Rock Phosphate", category: "Phosphatic Fertilizer", icon: "🧫", basePrice: 7 },

    // Potassic Fertilizers (K)
    { name: "MOP (Muriate of Potash)", category: "Potassic Fertilizer", icon: "⚗️", basePrice: 17 },
    { name: "SOP (Sulphate of Potash)", category: "Potassic Fertilizer", icon: "⚗️", basePrice: 25 },
    { name: "Potassium Chloride", category: "Potassic Fertilizer", icon: "⚗️", basePrice: 18 },

    // Complex / NPK Fertilizers
    { name: "NPK 10:26:26", category: "Complex Fertilizer", icon: "🔬", basePrice: 29 },
    { name: "NPK 20:20:0", category: "Complex Fertilizer", icon: "🔬", basePrice: 20 },
    { name: "NPK 12:32:16", category: "Complex Fertilizer", icon: "🔬", basePrice: 29 },
    { name: "NPK 19:19:19", category: "Complex Fertilizer", icon: "🔬", basePrice: 100 },

    // Organic Fertilizers
    { name: "Farmyard Manure (FYM)", category: "Organic Fertilizer", icon: "🍂", basePrice: 2 },
    { name: "Compost", category: "Organic Fertilizer", icon: "🍂", basePrice: 3 },
    { name: "Vermicompost", category: "Organic Fertilizer", icon: "🍂", basePrice: 6 },
    { name: "Green Manure", category: "Organic Fertilizer", icon: "🍂", basePrice: 4 },
    { name: "Oil Cakes", category: "Organic Fertilizer", icon: "🍂", basePrice: 12 },

    // Bio-Fertilizers
    { name: "Rhizobium", category: "Bio-Fertilizer", icon: "🦠", basePrice: 40 },
    { name: "Azotobacter", category: "Bio-Fertilizer", icon: "🦠", basePrice: 35 },
    { name: "Azospirillum", category: "Bio-Fertilizer", icon: "🦠", basePrice: 45 },
    { name: "PSB", category: "Bio-Fertilizer", icon: "🦠", basePrice: 50 },
    { name: "Blue Green Algae (BGA)", category: "Bio-Fertilizer", icon: "🦠", basePrice: 60 },

    // Micronutrient Fertilizers
    { name: "Zinc Sulphate", category: "Micronutrient", icon: "💊", basePrice: 40 },
    { name: "Ferrous Sulphate (Iron)", category: "Micronutrient", icon: "💊", basePrice: 25 },
    { name: "Boron", category: "Micronutrient", icon: "💊", basePrice: 120 },
    { name: "Copper Sulphate", category: "Micronutrient", icon: "💊", basePrice: 150 },
    { name: "Magnesium Sulphate", category: "Micronutrient", icon: "💊", basePrice: 30 },
    { name: "Micronutrient Mixture", category: "Micronutrient", icon: "💊", basePrice: 60 },

    // Special Fertilizers
    { name: "Water Soluble Fertilizers", category: "Special Fertilizer", icon: "💧", basePrice: 100 },
    { name: "Liquid Fertilizers", category: "Special Fertilizer", icon: "💧", basePrice: 150 },
    { name: "Nano Urea", category: "Special Fertilizer", icon: "💧", basePrice: 240 },
    { name: "Controlled Release Fertilizers", category: "Special Fertilizer", icon: "💧", basePrice: 200 },
    { name: "Foliar Spray Fertilizers", category: "Special Fertilizer", icon: "💧", basePrice: 180 }
];

const seedCategories = ["All Seeds", "Cereal Seeds", "Pulse Seeds", "Oilseed Seeds", "Vegetable Seeds", "Fruit Seeds", "Fodder Seeds", "Fiber Crop Seeds"];
const fertCategories = ["All Fertilizers", "Nitrogen Fertilizer", "Phosphatic Fertilizer", "Potassic Fertilizer", "Complex Fertilizer", "Organic Fertilizer", "Bio-Fertilizer", "Micronutrient", "Special Fertilizer"];

function filterCategory(category, btn) {
    document.querySelectorAll('#categoryFilters .filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const subContainer = document.getElementById("subCategoryFilters");
    subContainer.innerHTML = "";

    if (category === 'Seeds') {
        subContainer.classList.add('active');
        seedCategories.forEach(sub => {
            const b = document.createElement('button');
            b.className = 'filter-btn sub ' + (sub === 'All Seeds' ? 'active' : '');
            b.innerText = sub.replace(' Seeds', '');
            b.onclick = (e) => filterSubCategory(sub, 'Seeds', e.target);
            subContainer.appendChild(b);
        });
        renderProducts('Seeds', 'All Seeds');
    } else if (category === 'Fertilizers') {
        subContainer.classList.add('active');
        fertCategories.forEach(sub => {
            const b = document.createElement('button');
            b.className = 'filter-btn sub ' + (sub === 'All Fertilizers' ? 'active' : '');
            b.innerText = sub.replace(' Fertilizer', '').replace(' Fertilizers', '');
            b.onclick = (e) => filterSubCategory(sub, 'Fertilizers', e.target);
            subContainer.appendChild(b);
        });
        renderProducts('Fertilizers', 'All Fertilizers');
    } else {
        subContainer.classList.remove('active');
        renderProducts('All');
    }
}

function filterSubCategory(subCategory, parentCategory, btn) {
    document.querySelectorAll('#subCategoryFilters .filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderProducts(parentCategory, subCategory);
}

function renderProducts(mainFilter = 'All', subFilter = 'All') {
    const list = document.getElementById("productList");
    if (!list) return;
    list.innerHTML = "";

    let filteredData = productData;

    // First apply main filter
    if (mainFilter === 'Seeds') {
        filteredData = productData.filter(prod => prod.category.includes('Seeds') || prod.category.includes('Planting'));
    } else if (mainFilter === 'Fertilizers') {
        filteredData = productData.filter(prod => prod.category.includes('Fertilizer') || prod.category.includes('Micronutrient'));
    }

    // Then apply sub filter
    if (subFilter !== 'All' && subFilter !== 'All Seeds' && subFilter !== 'All Fertilizers') {
        filteredData = filteredData.filter(prod => prod.category === subFilter);
    }

    filteredData.forEach((prod) => {
        const globalIndex = productData.indexOf(prod);
        const card = document.createElement("div");
        card.className = "card";
        card.setAttribute("data-name", (prod.name + " " + prod.category).toLowerCase());

        let initialPrice = prod.basePrice * 10 * 1;

        card.innerHTML = `
            <div class="card-icon">${prod.icon}</div>
            <h3>${prod.name}</h3>
            <p>${prod.category}</p>
            
            <div class="card-options">
                <div class="option-group">
                    <label>Weight / Packaging:</label>
                    <select class="weight-select" data-base="${prod.basePrice}" onchange="updatePrice(${index}, this)">
                        <option value="10">10 kg</option>
                        <option value="50">50 kg</option>
                        <option value="100">100 kg</option>
                    </select>
                </div>
                
                <div class="option-group">
                    <label>Quantity:</label>
                    <select class="qty-select" onchange="updatePrice(${index}, this)">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                    </select>
                </div>
            </div>
            
            <div class="price-display">
                <span class="live-indicator" title="Live Market Price"></span>
                <span id="price-${index}">₹${initialPrice.toLocaleString("en-IN")}</span>
            </div>
            
            <button onclick="openPDP(${globalIndex}, ${index})">Buy / Details</button>
        `;
        list.appendChild(card);
    });
}

function updatePrice(index, el) {
    const card = el.closest('.card');
    const weight = parseInt(card.querySelector('.weight-select').value);
    const qty = parseInt(card.querySelector('.qty-select').value);
    const base = parseFloat(card.querySelector('.weight-select').getAttribute("data-base"));

    let finalPrice = base * weight * qty;

    // Simulate slight real-time variation
    let randomFluctuation = Math.floor(Math.random() * 5) - 2;
    finalPrice += randomFluctuation;
    if (finalPrice < 1) finalPrice = 1;

    document.getElementById(`price-${index}`).innerText = "₹" + finalPrice.toLocaleString("en-IN");
}

let cart = [];

function openPDP(globalIndex, cardIndex) {
    const prod = productData[globalIndex];
    const card = document.getElementById(`price-${cardIndex}`).closest('.card');
    const weight = card.querySelector('.weight-select').value;
    const qty = card.querySelector('.qty-select').value;
    const priceText = document.getElementById(`price-${cardIndex}`).innerText;

    // Auto-generate some highlights based on category
    let highlights = [];
    if (prod.category.includes('Seeds') || prod.category.includes('Planting')) {
        highlights = [
            "100% Genuine Quality Seeds",
            "High Germination Rate (above 90%)",
            "Treated to prevent early diseases",
            "Sourced directly from certified breeders"
        ];
    } else {
        highlights = [
            "Authentic & Certified Product",
            "Optimized for maximum yield",
            "Quality tested in agricultural labs",
            "Recommended by leading agricultural experts"
        ];
    }

    const pdpBody = document.getElementById("pdpBody");
    pdpBody.innerHTML = `
        <div class="pdp-grid">
            <div class="pdp-image-section">
                <div class="pdp-icon-large">${prod.icon}</div>
                <div class="pdp-action-btns">
                    <button class="btn-add-cart" onclick="addToCartPDP(${globalIndex}, ${weight}, ${qty}, '${priceText}'); showToast('Added to Cart!');">Add to Cart</button>
                    <button class="btn-buy-now" onclick="addToCartPDP(${globalIndex}, ${weight}, ${qty}, '${priceText}'); openCartView(event);">Buy Now</button>
                </div>
            </div>
            <div class="pdp-details-section">
                <h3>${prod.name} (${weight}kg x ${qty})</h3>
                <p style="color:#878787; font-weight:600;">${prod.category}</p>
                <div class="pdp-price">${priceText}</div>
                
                <div class="pdp-delivery">
                    <h4>Delivery</h4>
                    <div class="pincode-box">
                        <input type="text" id="pincodeVal" placeholder="Enter Delivery Pincode" maxlength="6">
                        <button onclick="checkPincode()">Check</button>
                    </div>
                    <div id="deliveryMsg" class="delivery-estimate"></div>
                </div>

                <div class="pdp-highlights">
                    <h4 style="color:#878787;">Highlights</h4>
                    <ul>
                        ${highlights.map(h => `<li>${h}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;

    document.getElementById("pdpOverlay").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closePDP() {
    document.getElementById("pdpOverlay").classList.add("hidden");
    document.body.style.overflow = "auto";
}

function checkPincode() {
    const pin = document.getElementById("pincodeVal").value;
    if (pin.length === 6 && !isNaN(pin)) {
        const delDays = Math.floor(Math.random() * 4) + 2; // 2-5 days
        const d = new Date();
        d.setDate(d.getDate() + delDays);
        const dateStr = d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
        document.getElementById("deliveryMsg").innerHTML = `<span style="color:#26a541;">Delivery by ${dateStr}</span> | ₹40 Delivery charge`;
    } else {
        document.getElementById("deliveryMsg").innerHTML = `<span style="color:#ff6161;">Please enter a valid 6-digit Pincode</span>`;
    }
}

function addToCartPDP(globalIndex, weight, qty, priceText) {
    const prod = productData[globalIndex];
    // Remove formatting from price to store raw integer value
    const rawPrice = parseInt(priceText.replace(/[^0-9]/g, ''), 10);

    // Check if item exists in cart
    const existing = cart.find(item => item.globalIndex === globalIndex && item.weight === weight);
    if (existing) {
        existing.qty += qty;
        existing.totalPrice += rawPrice;
    } else {
        cart.push({
            globalIndex,
            name: prod.name,
            icon: prod.icon,
            category: prod.category,
            weight,
            qty,
            totalPrice: rawPrice
        });
    }

    updateCartCount();
    closePDP();
}

function updateCartCount() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    document.getElementById("cartCountBadge").innerText = count;
    const pdpBadge = document.getElementById("pdpCartBadge");
    if (pdpBadge) pdpBadge.innerText = count;
}

function openCartView(e) {
    if (e) e.preventDefault();
    renderCart();
    document.getElementById("cartOverlay").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    document.getElementById("cartOverlay").classList.add("hidden");
    document.body.style.overflow = "auto";
}

function renderCart() {
    const cartBody = document.getElementById("cartBody");
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div style="background:var(--white); padding:3rem; text-align:center; border-radius:4px;">
                <h2>Your Cart is empty!</h2>
                <p>Add items to it now.</p>
                <button onclick="closeCart()" style="margin-top:2rem; padding:1rem 2rem; background:#2874f0; color:var(--white); border:none; border-radius:2px; font-weight:bold; cursor:pointer;">Shop Now</button>
            </div>
        `;
        return;
    }

    let itemsHtml = '';
    let totalAmount = 0;

    cart.forEach((item, i) => {
        totalAmount += item.totalPrice;
        itemsHtml += `
            <div class="cart-item">
                <div class="cart-item-icon">${item.icon}</div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.category} | ${item.weight} kg x ${item.qty}</p>
                    <div class="cart-price-detail">₹${item.totalPrice.toLocaleString("en-IN")}</div>
                    <button style="margin-top:1rem; background:transparent; border:none; color:#2874f0; font-weight:600; cursor:pointer;" onclick="removeFromCart(${i})">REMOVE</button>
                </div>
            </div>
        `;
    });

    const displayAddress = userAddress.address ? userAddress.address + (userAddress.locality ? ", " + userAddress.locality : "") + ", " + userAddress.city + ", " + userAddress.state : "No address added yet. Please add a delivery address.";
    const displayPincode = userAddress.pincode ? " - " + userAddress.pincode : "";
    const displayName = userAddress.name;

    cartBody.innerHTML = `
        <div class="cart-left">
            <div class="deliver-to-box" style="padding:16px; background:var(--white); margin-bottom:12px; border-radius:2px; display:flex; justify-content:space-between; align-items:flex-start; box-shadow:0 1px 2px rgba(0,0,0,0.1);">
                <div>
                    <span style="color:#878787; font-size:14px;">Deliver to: <strong style="color:#212121;">${displayName}</strong><strong style="color:#212121;">${displayPincode}</strong></span>
                    <div style="font-size:14px; margin-top:8px; color:#212121; line-height:1.4;">${displayAddress}</div>
                </div>
                <button style="border:1px solid #e0e0e0; background:var(--white); color:#2874f0; padding:8px 16px; border-radius:4px; font-weight:600; cursor:pointer; transition:0.3s;" onmouseover="this.style.background='#f5faff'" onmouseout="this.style.background='var(--white)'" onclick="openAddressModal()">Change</button>
            </div>
            <div class="cart-header-title">My Cart (${cart.length} items)</div>
            ${itemsHtml}
        </div>
        <div class="cart-right">
            <div class="price-details-header">Price Details</div>
            <div class="price-row">
                <span>Price (${cart.reduce((a, b) => a + b.qty, 0)} items)</span>
                <span>₹${totalAmount.toLocaleString("en-IN")}</span>
            </div>
            <div class="price-row">
                <span>Delivery Charges</span>
                <span style="color:#26a541;">₹40</span>
            </div>
            <div class="price-total price-row">
                <span>Total Amount</span>
                <span>₹${(totalAmount + 40).toLocaleString("en-IN")}</span>
            </div>
            <button class="btn-place-order" onclick="showToast('Order Placed Successfully! ✅'); cart=[]; updateCartCount(); closeCart();">PLACE ORDER</button>
        </div>
    `;
}

function removeFromCart(cartIndex) {
    cart.splice(cartIndex, 1);
    updateCartCount();
    renderCart();
}

// Contact Form Submission
function submitForm(e) {
    e.preventDefault();
    let form = e.target;
    showToast("Message Sent Successfully! ✅");
    form.reset();
}

// Address & Geolocation Logic
let userAddress = {
    name: "User",
    phone: "",
    pincode: "",
    locality: "",
    address: "",
    city: "",
    state: ""
};

function openAddressModal() {
    document.getElementById("addressOverlay").classList.remove("hidden");
    document.getElementById("addName").value = userAddress.name !== "User" ? userAddress.name : "";
    document.getElementById("addPhone").value = userAddress.phone;
    document.getElementById("addPincode").value = userAddress.pincode;
    document.getElementById("addLocality").value = userAddress.locality;
    document.getElementById("addFullAddress").value = userAddress.address;
    document.getElementById("addCity").value = userAddress.city;
    document.getElementById("addState").value = userAddress.state;
}

function closeAddressModal() {
    document.getElementById("addressOverlay").classList.add("hidden");
}

function saveAddress(e) {
    if (e) e.preventDefault();
    userAddress.name = document.getElementById("addName").value || "User";
    userAddress.phone = document.getElementById("addPhone").value;
    userAddress.pincode = document.getElementById("addPincode").value;
    userAddress.locality = document.getElementById("addLocality").value;
    userAddress.address = document.getElementById("addFullAddress").value;
    userAddress.city = document.getElementById("addCity").value;
    userAddress.state = document.getElementById("addState").value;

    showToast("Address Saved Successfully! ✅");
    closeAddressModal();
    updateHeaderLocation();

    // Refresh Cart if it's open
    const cartOverlay = document.getElementById("cartOverlay");
    if (cartOverlay && !cartOverlay.classList.contains("hidden")) {
        renderCart();
    }
}

function updateHeaderLocation() {
    const headerLoc = document.getElementById("headerDeliveryLoc");
    if (headerLoc) {
        if (userAddress.city && userAddress.pincode) {
            headerLoc.innerHTML = `${userAddress.city}, ${userAddress.pincode} <span style="font-size: 10px;">▼</span>`;
        } else if (userAddress.city || userAddress.pincode) {
            headerLoc.innerHTML = `${userAddress.city || userAddress.pincode} <span style="font-size: 10px;">▼</span>`;
        } else {
            headerLoc.innerHTML = `Select Location <span style="font-size: 10px;">▼</span>`;
        }
    }
}

function getCurrentLocation() {
    const status = document.getElementById('locationStatus');
    status.textContent = "Fetching location in real-time...";
    status.style.color = "#fb641b";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            try {
                // Determine address from coordinates using Nominatim API
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                const data = await res.json();

                if (data && data.address) {
                    document.getElementById("addPincode").value = data.address.postcode || "";
                    document.getElementById("addCity").value = data.address.city || data.address.state_district || data.address.county || "";
                    document.getElementById("addState").value = data.address.state || "";
                    document.getElementById("addLocality").value = data.address.suburb || data.address.village || data.address.neighbourhood || "";

                    let parts = [];
                    if (data.address.road) parts.push(data.address.road);
                    if (data.address.suburb) parts.push(data.address.suburb);
                    document.getElementById("addFullAddress").value = parts.join(", ") || data.display_name;

                    status.textContent = "Location tracked and added successfully! ✅";
                    status.style.color = "#26a541";
                    showToast("Location Detected!");

                    // Automatically update address object and header if we just fetch
                    userAddress.pincode = document.getElementById("addPincode").value;
                    userAddress.city = document.getElementById("addCity").value;
                    updateHeaderLocation();
                } else {
                    status.textContent = "Could not identify accurate address from coordinates.";
                    status.style.color = "#ff6161";
                }
            } catch (err) {
                status.textContent = "Error communicating with mapping service. Please try again or enter manually.";
                status.style.color = "#ff6161";
            }
        }, (error) => {
            if (error.code === error.PERMISSION_DENIED) {
                status.textContent = "Location permission denied. Please allow location access or try manually.";
            } else {
                status.textContent = "Failed to fetch real-time location. Please enter manually.";
            }
            status.style.color = "#ff6161";
        });
    } else {
        status.textContent = "Geolocation tracking is not supported by your browser.";
        status.style.color = "#ff6161";
    }
}

// ==========================================
// CHATBOT AI LOGIC
// ==========================================

function toggleChatbot() {
    const chatWindow = document.getElementById('chatbot-window');
    chatWindow.classList.toggle('hidden');
    if (!chatWindow.classList.contains('hidden')) {
        document.getElementById('chatInput').focus();
    }
}

function handleQuickReply(text) {
    document.getElementById('chatInput').value = text;
    sendChatMessage();
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    appendMessage(msg, 'user-msg');
    input.value = '';

    // Scroll to bottom
    const chatBody = document.getElementById('chatBody');
    chatBody.scrollTop = chatBody.scrollHeight;

    // Show typing indicator
    showTypingIndicator();

    // Process AI response
    try {
        const response = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: msg })
        });

        const data = await response.json();

        removeTypingIndicator();
        appendHtmlMessage(data.reply || 'Sorry, I couldn\'t understand that.', 'bot-msg');
    } catch (error) {
        removeTypingIndicator();
        console.error('Chatbot API Error:', error);
        appendHtmlMessage('<p>Sorry, there was an error connecting to the AI server. Is the backend running?</p>', 'bot-msg');
    }
}

function appendMessage(text, className) {
    const chatBody = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${className}`;
    msgDiv.innerText = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function appendHtmlMessage(htmlContent, className) {
    const chatBody = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${className}`;
    msgDiv.innerHTML = htmlContent;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function showTypingIndicator() {
    const chatBody = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.className = `typing-indicator`;
    msgDiv.id = `typingIndicator`;
    msgDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

