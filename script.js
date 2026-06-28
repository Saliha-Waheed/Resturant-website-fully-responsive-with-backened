// --- NAVBAR OPEN/CLOSE LOGIC ---
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close nav on click (Mobile View)
const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if(mobileMenu && navMenu) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// --- ADVANCED CONTACT US SUBMISSION ---
const advancedContactForm = document.querySelector('.contact-box-advanced');
if (advancedContactForm) {
    advancedContactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("✉️ Thank you! Your professional message has been forwarded to management.");
        advancedContactForm.reset();
    });
}

// --- LIVE REVIEW SYSTEM (For all-reviews.html) ---
const reviewForm = document.getElementById('reviewForm');
const reviewsGrid = document.getElementById('reviewsGrid');

if (reviewForm && reviewsGrid) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('reviewerName').value;
        const stars = document.getElementById('reviewStars').value;
        const text = document.getElementById('reviewerText').value;

        // Dynamic HTML card banana naye high-contrast card style ke liye
        const newCard = document.createElement('div');
        newCard.classList.add('premium-review-card'); 
        newCard.innerHTML = `
            <div class="stars">${stars}</div>
            <p class="review-text">"${text}"</p>
            <h4 class="user-tag">- ${name}</h4>
        `;

        // Grid ke start mein review add karna
        reviewsGrid.insertBefore(newCard, reviewsGrid.firstChild);
        
        alert("Thank you for your feedback!");
        reviewForm.reset();
    });
}

// --- REAL E-COMMERCE FOOD ORDER & REDIRECTION SYSTEM ---

// 1. Food Base Prices Database
const foodPrices = {
    "Cheese Pizza": 800,
    "Zinger Burger": 450,
    "Alfredo Pasta": 650,
    "Choco Delight": 350,
    "Custom Food Package": 500
};

// 2. Redirect function (Index page se item data ko order page bhejne ke liye)
function goToOrderPage(itemName) {
    window.location.href = "order.html?item=" + encodeURIComponent(itemName);
}

// 3. Real-Time Live Calculation Engine
function calculateTotalPrice() {
    const foodItemTitle = document.getElementById('orderPageFoodItem');
    const sizeElement = document.getElementById('foodSize');
    const qtyElement = document.getElementById('foodQty');
    const totalPriceDisplay = document.getElementById('liveTotalPrice');

    if (!foodItemTitle || !sizeElement || !qtyElement || !totalPriceDisplay) return;

    const itemName = foodItemTitle.innerText;
    
    // Base price set karna database se
    let basePrice = foodPrices[itemName] || 500;

    // Size pricing extension
    let sizeExtra = 0;
    if (sizeElement.value === "Medium") sizeExtra = 200;
    if (sizeElement.value === "Large") sizeExtra = 400;

    // Quantity validation
    let quantity = parseInt(qtyElement.value) || 1;
    if (quantity < 1) quantity = 1;

    // Final Live Total Formula
    let finalTotal = (basePrice + sizeExtra) * quantity;

    // Display values dynamically
    totalPriceDisplay.innerText = "Rs. " + finalTotal;
}

// 4. Dom Content Loaded Loader (Order page setup trigger)
window.addEventListener('DOMContentLoaded', () => {
    const orderPageFoodItem = document.getElementById('orderPageFoodItem');
    
    if (orderPageFoodItem) {
        const urlParams = new URLSearchParams(window.location.search);
        const selectedItem = urlParams.get('item');
        
        if (selectedItem) {
            orderPageFoodItem.innerText = selectedItem;
        } else {
            orderPageFoodItem.innerText = "Custom Food Package";
        }
        
        // Pehli baar load hone par default pricing show karne ke liye logic trigger
        calculateTotalPrice();
    }
});

// 5. Checkout Invoice Form Handler
const realOrderForm = document.getElementById('realOrderForm');
if (realOrderForm) {
    realOrderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('custName').value;
        const phone = document.getElementById('custPhone').value;
        const address = document.getElementById('custAddress').value;
        const food = document.getElementById('orderPageFoodItem').innerText;
        const size = document.getElementById('foodSize').value;
        const qty = document.getElementById('foodQty').value;
        const totalPayable = document.getElementById('liveTotalPrice').innerText;
        
        // PROFESSIONAL REALISTIC RECEIPT INVOICE
        alert(`🎉 ORDER PLACED SUCCESSFULLY!\n\n` +
              `------------------------------------\n` +
              `👤 Customer: ${name}\n` +
              `📦 Item: ${food} (${size} Size)\n` +
              `🔢 Quantity: ${qty}x\n` +
              `💰 Total Payable: ${totalPayable}\n` +
              `📍 Delivery To: ${address}\n` +
              `------------------------------------\n` +
              `We will call you on ${phone} before dispatching!`);
        
        realOrderForm.reset();
        window.location.href = "index.html"; // Redirect back to homepage
    });
}
// ... (Upar aapka baki saara code chal raha hoga) ...

// Automatically load item data on page ready
window.addEventListener('DOMContentLoaded', () => {
    const orderPageFoodItem = document.getElementById('orderPageFoodItem');
    if (orderPageFoodItem) {
        const urlParams = new URLSearchParams(window.location.search);
        const selectedItem = urlParams.get('item');
        if (selectedItem) {
            orderPageFoodItem.innerText = decodeURIComponent(selectedItem);
        } else {
            orderPageFoodItem.innerText = "Custom Food Package";
        }
        setTimeout(calculateTotalPrice, 100);
    }
});


// >>> APNA NAYA CODE BILKUL YAHAN FILE KE END MEIN PASTE KAREIN <<<
const realOrderForm = document.getElementById('realOrderForm');
if (realOrderForm) {
    realOrderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('custName').value;
        const phone = document.getElementById('custPhone').value;
        const address = document.getElementById('custAddress').value;
        const food = document.getElementById('orderPageFoodItem').innerText;
        const size = document.getElementById('foodSize').value;
        const qty = document.getElementById('foodQty').value;
        const totalPayable = document.getElementById('liveTotalPrice').innerText;
        
        alert(`🎉 ORDER PLACED SUCCESSFULLY!\n\n` +
              `------------------------------------\n` +
              `👤 Customer: ${name}\n` +
              `📦 Item: ${food} (${size} Size)\n` +
              `🔢 Quantity: ${qty}x\n` +
              `💰 Total Payable: ${totalPayable}\n` +
              `📍 Delivery To: ${address}\n` +
              `------------------------------------\n` +
              `We will call you on ${phone} before dispatching!`);
        
        realOrderForm.reset();
        window.location.href = "index.html"; 
    });
}
// --- LIVE LOGIN FORM HANDLER ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value.trim();
        
        // Show realistic greeting
        alert(`👋 Welcome Back!\n\nLogged in successfully as: ${email}\nRedirecting you to the home page...`);
        
        loginForm.reset();
        window.location.href = "index.html"; // Go back to homepage
    });
}
// --- LIVE REGISTER FORM HANDLER ---
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        
        // Show professional success alert
        alert(`🎉 ACCOUNT CREATED SUCCESSFULLY!\n\n` +
              `------------------------------------\n` +
              `👤 Name: ${name}\n` +
              `📧 Email: ${email}\n` +
              `------------------------------------\n` +
              `Your account is ready! Redirecting to login page...`);
        
        registerForm.reset();
        window.location.href = "login.html"; // Redirect straight to login page
    });
}
// --- SECURITY UPDATED LOGIN HANDLER WITH FIXED ALERT TIMER ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value.trim();
        
        // 1. Browser ki memory mein login status save karna
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);
        
        // 2. Pehle message har haal mein screen par show hoga
        alert(`🎉 LOGIN SUCCESSFUL!\n\n👋 Welcome Back: ${email}\nClick OK to open Foodie website.`);
        
        // 3. Form ko reset karna
        loginForm.reset();
        
        // 4. Chota sa delay (timer) taake message ke baad redirect ho safely
        setTimeout(() => {
            window.location.href = "index.html";
        }, 500); // half second ka delay
    });
}
// ==========================================================================
// --- REGISTER & LOGIN AUTHENTICATION SYSTEM (COMBINED & FIXED) ---
// ==========================================================================

// 1. LIVE REGISTER FORM HANDLER
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        
        // Show professional success alert
        alert(`🎉 ACCOUNT CREATED SUCCESSFULLY!\n\n` +
              `------------------------------------\n` +
              `👤 Name: ${name}\n` +
              `📧 Email: ${email}\n` +
              `------------------------------------\n` +
              `Your account is ready! Redirecting to login page...`);
        
        registerForm.reset();
        window.location.replace("./login.html"); // Safe absolute redirect to login page
    });
}

// 2. REDIRECT FIXED LOGIN HANDLER (Ab 100% Index Page Open Hoga)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Page ko automatic refresh hone se rokna
        
        try {
            const email = document.getElementById('loginEmail').value.trim();
            
            // 🔐 Browser memory mein login save karna (Taki security check pass ho sake)
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userEmail", email);
            
            // Clear successful message box
            alert(`🎉 LOGIN SUCCESSFUL!\n\n👋 Welcome Back: ${email}\nClick OK to open Foodie website.`);
            
            loginForm.reset();
            
            // 🚀 Sab se secure tareeqa index page ko zabardasti open karne ka
            window.location.replace("./index.html");
            
        } catch (error) {
            console.error("Redirect Error:", error);
            // Backup redirect agar browser replace accept na kare
            window.location.href = "index.html";
        }
    });
}
// ==========================================================================
// --- ULTIMATE REGISTER & LOGIN AUTH SYSTEM (100% FIXED) ---
// ==========================================================================

// 1. LIVE REGISTER FORM HANDLER
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        
        alert(`🎉 ACCOUNT CREATED SUCCESSFULLY!\n\nWelcome to Foodie, ${name}!\nClick OK to log into your account.`);
        
        registerForm.reset();
        
        // Account bante hi seedha login page par bhejna bina kisi rukawat ke
        window.location.href = "login.html"; 
    });
}

