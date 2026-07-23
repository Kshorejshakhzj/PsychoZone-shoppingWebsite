/* ==========================================================================
   PsychoZone Application Logic & Store Controller
   ========================================================================== */

// Store Products Database
const products = [
    {
        id: 1,
        name: "PsychoBook Pro M2 Laptop",
        category: "Laptops",
        price: 89999,
        originalPrice: 109999,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "PsychoPhone 15 Ultra (5G)",
        category: "Mobiles",
        price: 74999,
        originalPrice: 84999,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "PsychoPods ANC Wireless Earbuds",
        category: "Audio",
        price: 4999,
        originalPrice: 9999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "PsychoWatch X Fitness Tracker",
        category: "Wearables",
        price: 2999,
        originalPrice: 5999,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "PsychoBass Studio Headphones",
        category: "Audio",
        price: 8999,
        originalPrice: 14999,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "PsychoTab Air 11-inch",
        category: "Mobiles",
        price: 32999,
        originalPrice: 39999,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=80"
    }
];

// Shopping Cart State
let cart = [];

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products, "mainProductGrid");
    renderProducts(products.slice(0, 4), "homeTrendingGrid");
    updateCartUI();
});

// Switch Between Pages Single Page Application (SPA Style)
function switchPage(pageId) {
    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.remove("active");
    });
    
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(`page-${pageId}`);
    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Highlight menu link
    const activeNav = Array.from(document.querySelectorAll(".nav-link"))
        .find(a => a.getAttribute("onclick").includes(pageId));
    if (activeNav) {
        activeNav.classList.add("active");
    }

    window.scrollTo(0, 0);
}

// Render Product Cards
function renderProducts(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No matching products found.</p>`;
        return;
    }

    container.innerHTML = items.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <small>${product.category}</small>
                <h4>${product.name}</h4>
                <div class="price">
                    ₹${product.price.toLocaleString('en-IN')}
                    <span>₹${product.originalPrice.toLocaleString('en-IN')}</span>
                </div>
                <button class="btn-primary" style="width: 100%; margin-top: 10px;" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-plus"></i> Add To Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Filter Categories
function filterCategory(category, buttonElement = null) {
    if (buttonElement) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        buttonElement.classList.add('active');
    }

    switchPage('products');

    if (category === 'All') {
        renderProducts(products, 'mainProductGrid');
    } else {
        const filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
        renderProducts(filtered, 'mainProductGrid');
    }
}

// Live Search
function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    switchPage('products');
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
    );
    
    renderProducts(filtered, 'mainProductGrid');
}

// Shopping Cart Functions
function addToCart(productId) {
    const item = products.find(p => p.id === productId);
    const existing = cart.find(c => c.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartUI();
    toggleCart(true);
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartTotal');

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.innerText = totalCount;
    cartTotal.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `<p style="text-align:center; padding: 20px;">Your cart is empty.</p>`;
        return;
    }

    cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price.toLocaleString('en-IN')} x ${item.quantity}</p>
            </div>
            <div>
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span style="margin: 0 5px;">${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

function changeQuantity(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    updateCartUI();
}

function toggleCart(forceOpen = false) {
    const cartModal = document.getElementById('cartModal');
    if (forceOpen) {
        cartModal.classList.add('open');
    } else {
        cartModal.classList.toggle('open');
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Order Placed Successfully! Thank you for shopping with PsychoZone.");
    cart = [];
    updateCartUI();
    toggleCart();
}

// Contact Form Handler
function handleContactSubmit(event) {
    event.preventDefault();
    alert("Thank you for reaching out! The PsychoZone team will contact you within 24 hours.");
    document.getElementById('contactForm').reset();
}